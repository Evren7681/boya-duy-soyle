/**
 * Boya · Duy · Söyle — Paket 71
 * Güneşli Spor & Hareket Olimpiyatları UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Güneşli Çimen Spor Alanı, Dostluk Kürsüsü & Kutlama)
 * - 4 adet 320x320 gerçek beden hareket kartı (Kurbağa Zıplayışı, Ağaç Duruşu Dengesi, Gökkuşağı Esnemesi, Çember Koşusu)
 * - 4 adet 320x320 ödül & spor ekipmanı (Dostluk Kupası, Gökkuşağı Madalyası, Pastel Oyun Çemberi, Su Matarası)
 * + Sıcak marimba & alkış WebAudio ipucu (playSportsCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  skyTop: '#CBE8F8',
  skyBot: '#FFF8EB',
  grass: '#88BC7D',
  grassDeep: '#568E5B',
  track: '#E5A37B',
  gold: '#F2C95D',
  amber: '#E59A3B',
  coral: '#D96B52',
  blue: '#5B98C8',
  lavender: '#9B86C4',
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

export const SPORTS_SCENES_2 = [
  {
    id: 'scene_sunny_sports_field',
    title: 'Güneşli Çimen Spor Alanı',
    subtitle: 'Bir hareket seç, 10 saniyelik sakin sayacı başlat ve bedeninle oyna!',
  },
  {
    id: 'scene_friendship_podium',
    title: 'Dostluk Kürsüsü & Madalya Şenliği',
    subtitle: 'Hareket eden herkes kazanır! Dostluk Kupası ve Gökkuşağı Madalyası senin!',
  },
];

export const SPORTS_MOVES_4 = [
  {
    id: 'move_frog_jump',
    tr: 'Kurbağa Zıplayışı',
    en: 'Frog Jump',
    promptTr: 'Dizlerini bük, ellerini yere yaklaştır ve neşeli bir kurbağa gibi zıpla!',
    cheerTr: 'Harika zıpladın! Bacakların tıpkı göl kenarındaki kurbağa gibi güçlü!',
    bg: '#EDF7EC',
    accent: '#4F8F5B',
  },
  {
    id: 'move_tree_balance',
    tr: 'Ağaç Duruşu Dengesi',
    en: 'Tree Balance',
    promptTr: 'Tek ayağının üstünde dur, kollarını gökyüzüne aç ve sakin bir ağaç ol!',
    cheerTr: 'Müthiş denge! Dalları rüzgârda gülümseyen bir ağaç gibi durdun!',
    bg: '#EEF5FB',
    accent: '#4E89B8',
  },
  {
    id: 'move_rainbow_stretch',
    tr: 'Gökkuşağı Esnemesi',
    en: 'Rainbow Stretch',
    promptTr: 'Kollarını başının üstünden sağa ve sola gökkuşağı gibi uzatıp esne!',
    cheerTr: 'Çok güzel esnedin! Omuzların ve sırtın gökkuşağı gibi ferahladı!',
    bg: '#FDF4E6',
    accent: '#D98A3C',
  },
  {
    id: 'move_circle_jog',
    tr: 'Çember Koşusu',
    en: 'Circle Jog',
    promptTr: 'Olduğun yerde minik adımlarla neşeli bir daire çizerek koş!',
    cheerTr: 'Süper tempo! Kalbin sevinçle attı ve harika ısındın!',
    bg: '#FCEEEB',
    accent: '#CF6852',
  },
];

export const SPORTS_REWARDS_4 = [
  {
    id: 'reward_friendship_cup',
    tr: 'Dostluk Kupası',
    en: 'Friendship Cup',
    factTr: 'Birlikte gülümseyerek hareket eden tüm minik sporcuların ortak kupası!',
    bg: '#FDF6E2',
  },
  {
    id: 'reward_rainbow_medal',
    tr: 'Gökkuşağı Madalyası',
    en: 'Rainbow Medal',
    factTr: 'Her 10 saniyelik hareketi tamamladığında parlayan rengârenk madalya!',
    bg: '#F4EFFA',
  },
  {
    id: 'equip_pastel_hoop',
    tr: 'Pastel Oyun Çemberi',
    en: 'Play Hoop',
    factTr: 'İçine zıplayıp çevresinde dönebileceğin neşeli oyun çemberi!',
    bg: '#FCEEEB',
  },
  {
    id: 'equip_water_bottle',
    tr: 'Su Matarası',
    en: 'Water Bottle',
    factTr: 'Hareketten sonra birkaç yudum temiz su içmek bedenimizi tazeler!',
    bg: '#EAF5FA',
  },
];

export function renderSportsSceneSvg(sceneId, uid = 'p71') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_friendship_podium') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dostluk Kürsüsü ve Madalya Şenliği">
  <defs>
    ${f}
    <linearGradient id="${uid}_podsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D3ECF9"/>
      <stop offset="100%" stop-color="#FFF7E8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_podsky)"/>
    <!-- Pastel Rainbow Arch -->
    <path d="M210 470 A430 340 0 0 1 1070 470" fill="none" stroke="${C.coral}" stroke-width="26" opacity="0.72"/>
    <path d="M240 470 A400 310 0 0 1 1040 470" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.78"/>
    <path d="M270 470 A370 280 0 0 1 1010 470" fill="none" stroke="${C.grass}" stroke-width="26" opacity="0.75"/>
    <path d="M300 470 A340 250 0 0 1 980 470" fill="none" stroke="${C.blue}" stroke-width="26" opacity="0.72"/>
    <!-- Lawn -->
    <rect x="0" y="470" width="1280" height="250" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Equal Height Warm Friendship Podium -->
    <rect x="360" y="455" width="180" height="175" rx="18" fill="#F8E7C8" stroke="${C.ink}" stroke-width="6"/>
    <rect x="550" y="425" width="180" height="205" rx="18" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="740" y="455" width="180" height="175" rx="18" fill="#DDEFF8" stroke="${C.ink}" stroke-width="6"/>
    <!-- Stars on Podium -->
    <circle cx="450" cy="535" r="24" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="640" cy="515" r="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
    <circle cx="830" cy="535" r="24" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Pennant Garland -->
    <path d="M60 95 Q640 185 1220 95" fill="none" stroke="${C.ink}" stroke-width="5"/>
    <polygon points="220,122 252,182 284,132" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="480,150 512,210 544,154" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="736,154 768,210 800,150" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="996,132 1028,182 1060,122" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Çimen Spor Alanı">
  <defs>
    ${f}
    <linearGradient id="${uid}_spsky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.skyTop}"/>
      <stop offset="100%" stop-color="${C.skyBot}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_spsky)"/>
    <!-- Cheerful Sun -->
    <circle cx="1090" cy="116" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Festival Bunting -->
    <path d="M40 120 Q420 205 840 115" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,148 182,202 214,160" fill="${C.coral}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="340,174 372,228 404,178" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="540,164 572,218 604,156" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Green Meadow & Running Track -->
    <path d="M0 420 Q360 365 720 415 T1280 400 L1280 720 L0 720 Z" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="520" ry="96" fill="${C.track}" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="595" rx="400" ry="56" fill="${C.grass}" stroke="${C.paper}" stroke-width="5" stroke-dasharray="18 14"/>
    <!-- Soft Cones -->
    <polygon points="165,570 192,510 219,570" fill="${C.amber}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="1060,570 1087,510 1114,570" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

export function renderSportsMoveSvg(moveId, uid = 'p71m') {
  const item = SPORTS_MOVES_4.find((m) => m.id === moveId) || SPORTS_MOVES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'move_frog_jump') {
    art = `
      <!-- Joyful Jumping Frog -->
      <path d="M74 246 Q160 220 246 246" fill="none" stroke="${C.grassDeep}" stroke-width="6" stroke-dasharray="8 8" stroke-linecap="round"/>
      <ellipse cx="160" cy="176" rx="64" ry="48" fill="${C.grass}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="132" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="188" cy="124" r="22" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="132" cy="122" r="8" fill="${C.ink}"/><circle cx="188" cy="122" r="8" fill="${C.ink}"/>
      <path d="M134 166 Q160 184 186 166" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M102 192 Q76 220 96 238 M218 192 Q244 220 224 238" fill="none" stroke="${C.grassDeep}" stroke-width="14" stroke-linecap="round"/>`;
  } else if (item.id === 'move_tree_balance') {
    art = `
      <!-- Calm Tree Pose Silhouette & Canopy -->
      <circle cx="160" cy="98" r="46" fill="${C.grass}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="122" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="198" cy="118" r="30" fill="#9ECA92" stroke="${C.ink}" stroke-width="5.5"/>
      <line x1="160" y1="142" x2="160" y2="256" stroke="#9F6F49" stroke-width="18" stroke-linecap="round"/>
      <path d="M160 176 L116 142 M160 176 L204 142" stroke="#9F6F49" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="260" rx="54" ry="12" fill="${C.grassDeep}" opacity="0.35"/>`;
  } else if (item.id === 'move_rainbow_stretch') {
    art = `
      <!-- Rainbow Stretch Arc -->
      <path d="M74 224 A86 86 0 0 1 246 224" fill="none" stroke="${C.coral}" stroke-width="20" stroke-linecap="round"/>
      <path d="M96 224 A64 64 0 0 1 224 224" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round"/>
      <path d="M118 224 A42 42 0 0 1 202 224" fill="none" stroke="${C.blue}" stroke-width="20" stroke-linecap="round"/>
      <circle cx="80" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="240" cy="230" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>`;
  } else {
    art = `
      <!-- Circle Jogging Shoes & Dotted Loop -->
      <ellipse cx="160" cy="164" rx="84" ry="62" fill="none" stroke="${C.coral}" stroke-width="8" stroke-dasharray="14 12"/>
      <path d="M110 156 L154 156 L166 178 C172 188 164 198 150 198 L104 198 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M174 120 L218 120 L230 142 C236 152 228 162 214 162 L168 162 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="122" cy="176" r="6" fill="${C.paper}"/><circle cx="186" cy="140" r="6" fill="${C.paper}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderSportsRewardSvg(rewardId, uid = 'p71r') {
  const item = SPORTS_REWARDS_4.find((r) => r.id === rewardId) || SPORTS_REWARDS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'reward_friendship_cup') {
    art = `
      <path d="M98 106 C64 106 64 166 106 168 M222 106 C256 106 256 166 214 168" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M102 88 L218 88 L204 182 C198 206 122 206 116 182 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <rect x="146" y="198" width="28" height="36" fill="${C.amber}" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="108" y="232" width="104" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <polygon points="160,114 168,132 188,134 173,147 177,166 160,156 143,166 147,147 132,134 152,132" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>`;
  } else if (item.id === 'reward_rainbow_medal') {
    art = `
      <polygon points="116,66 160,156 132,162 88,72" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="204,66 160,156 188,162 232,72" fill="${C.blue}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="196" r="56" fill="${C.gold}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="196" r="38" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M138 204 A22 22 0 0 1 182 204" fill="none" stroke="${C.coral}" stroke-width="8" stroke-linecap="round"/>
      <path d="M146 204 A14 14 0 0 1 174 204" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>`;
  } else if (item.id === 'equip_pastel_hoop') {
    art = `
      <circle cx="160" cy="160" r="82" fill="none" stroke="${C.coral}" stroke-width="26"/>
      <circle cx="160" cy="160" r="95" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="160" r="69" fill="none" stroke="${C.ink}" stroke-width="6"/>
      <path d="M110 92 L126 108 M210 92 L194 108 M110 228 L126 212 M210 228 L194 212" stroke="${C.gold}" stroke-width="10" stroke-linecap="round"/>`;
  } else {
    art = `
      <rect x="134" y="64" width="52" height="28" rx="10" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="108" y="94" width="104" height="162" rx="30" fill="${C.blue}" stroke="${C.ink}" stroke-width="6.5"/>
      <rect x="116" y="138" width="88" height="44" rx="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 148 C170 162 170 172 160 174 C150 172 150 162 160 148 Z" fill="${C.blue}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playSportsCue(kind = 'start') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'celebrate'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
        : kind === 'tick'
          ? [660.0]
          : [440.0, 587.33];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(kind === 'tick' ? 0.07 : 0.13, now + i * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + (kind === 'tick' ? 0.12 : 0.28));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.3);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK71_SUNNY_SPORTS = {
  id: '71-gunesli-spor-ve-hareket-olimpiyatlari-v2',
  title: 'Güneşli Spor & Hareket Olimpiyatları UI Seti v2',
  scenes: SPORTS_SCENES_2,
  moves: SPORTS_MOVES_4,
  rewards: SPORTS_REWARDS_4,
};
