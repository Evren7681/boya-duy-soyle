/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 53: DUYGU PUSULASI & İYİLİK AĞACI UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Bahçe & Gökkuşağı Sahnesi (1280×720):
 *       scene_growing_kindness_tree, scene_calm_rainbow_bridge
 *   - 4 Duygu Pusulası Madalyonu (220×220):
 *       mood_sunny_happy, mood_curious_butterfly, mood_calm_cloud, mood_shy_raindrop
 *   - 4 Canlı İyilik Ağacı Çiçeği / Feneri (220×220):
 *       bloom_sharing_flower, bloom_helping_leaf, bloom_thankyou_apple, bloom_warm_hug_lantern
 * + Yumuşak WebAudio ağaç çiçeklenme arp tınısı (playTreeBloomCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const KINDNESS_SCENES_2 = [
  {
    id: 'scene_growing_kindness_tree',
    title: 'Büyüyen İyilik Ağacı',
    subtitle: 'Her güzel davranışla çiçekler, yapraklar ve sıcak fenerler açan masal meşesi',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_calm_rainbow_bridge',
    title: 'Sakin Gökkuşağı Köprüsü',
    subtitle: 'Büyük duyguları yumuşatan pastel gökkuşağı ve bulut çayırı',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const MOOD_MEDALLIONS_4 = [
  {
    id: 'mood_sunny_happy',
    moodKey: 'happy',
    title: 'Neşeli',
    replyTr: 'Harika! Boyama Atölyesi’nde parlak renkler seni bekliyor.',
    bg: '#FFF3D1',
    accent: '#E7A94A',
    width: 220,
    height: 220,
    category: 'mood',
  },
  {
    id: 'mood_curious_butterfly',
    moodKey: 'curious',
    title: 'Meraklı',
    replyTr: 'Yaşayan Kasaba’da gizli sürprizleri birlikte keşfedelim!',
    bg: '#EAF5EC',
    accent: '#76A682',
    width: 220,
    height: 220,
    category: 'mood',
  },
  {
    id: 'mood_calm_cloud',
    moodKey: 'musical',
    title: 'Ritimli',
    replyTr: 'Orman Konser Sahnesi’nde ksilofon ve davul çalalım!',
    bg: '#F2ECFA',
    accent: '#9A84C2',
    width: 220,
    height: 220,
    category: 'mood',
  },
  {
    id: 'mood_shy_raindrop',
    moodKey: 'sleepy',
    title: 'Sakin',
    replyTr: 'Uyku Köşesi’nde derin nefes alıp bulut gibi hafifleyebiliriz.',
    bg: '#EAF2F9',
    accent: '#739DBB',
    width: 220,
    height: 220,
    category: 'mood',
  },
];

export const KINDNESS_BLOOMS_4 = [
  {
    id: 'bloom_sharing_flower',
    title: 'Paylaşma Çiçeği',
    deedTr: 'Oyuncağımı veya boyamı paylaştım',
    x: '36%',
    y: '34%',
    accent: '#E5949C',
    width: 220,
    height: 220,
    category: 'bloom',
  },
  {
    id: 'bloom_helping_leaf',
    title: 'Yardım Yaprağı',
    deedTr: 'Odamı veya masamı toplamaya yardım ettim',
    x: '62%',
    y: '30%',
    accent: '#7EA985',
    width: 220,
    height: 220,
    category: 'bloom',
  },
  {
    id: 'bloom_thankyou_apple',
    title: 'Teşekkür Elması',
    deedTr: 'Gülümseyerek “Teşekkür ederim” dedim',
    x: '46%',
    y: '48%',
    accent: '#D96D59',
    width: 220,
    height: 220,
    category: 'bloom',
  },
  {
    id: 'bloom_warm_hug_lantern',
    title: 'Sarılma Feneri',
    deedTr: 'Sevdiklerime sımsıcak sarıldım',
    x: '58%',
    y: '46%',
    accent: '#E8B356',
    width: 220,
    height: 220,
    category: 'bloom',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="53" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderKindnessSceneSvg(sceneId, uid = 'p53_sc') {
  if (sceneId === 'scene_calm_rainbow_bridge') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sakin Gökkuşağı Köprüsü">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7F2FA"/>
      <stop offset="100%" stop-color="#FDF7EB"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <!-- Pastel Rainbow Arc -->
    <path d="M 160 540 A 480 420 0 0 1 1120 540" fill="none" stroke="#F0A89E" stroke-width="34" stroke-linecap="round"/>
    <path d="M 196 540 A 444 384 0 0 1 1084 540" fill="none" stroke="#F8DC94" stroke-width="34" stroke-linecap="round"/>
    <path d="M 232 540 A 408 348 0 0 1 1048 540" fill="none" stroke="#BFE0C4" stroke-width="34" stroke-linecap="round"/>
    <path d="M 268 540 A 372 312 0 0 1 1012 540" fill="none" stroke="#B7D9EC" stroke-width="34" stroke-linecap="round"/>
    <path d="M 142 540 A 498 438 0 0 1 1138 540" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Left & Right soft clouds -->
    <path d="M 96 558 C 66 558 60 518 88 504 C 90 472 132 454 166 468 C 194 446 250 456 260 492 C 296 496 306 546 276 558 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M 992 558 C 962 558 956 518 984 504 C 986 472 1028 454 1062 468 C 1090 446 1146 456 1156 492 C 1192 496 1202 546 1172 558 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Rolling meadow floor -->
    <path d="M 0 564 Q 640 508 1280 564 L 1280 720 L 0 720 Z" fill="#C9E1C2" stroke="${INK}" stroke-width="5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Büyüyen İyilik Ağacı">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#EDF7F2"/>
      <stop offset="100%" stop-color="#FDF7EA"/>
    </linearGradient>
    <radialGradient id="${uid}_sun" cx="0.82" cy="0.18" r="0.35">
      <stop offset="0%" stop-color="#FFF5C4"/>
      <stop offset="100%" stop-color="#FFF5C4" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_sky)"/>
    <circle cx="1050" cy="130" r="240" fill="url(#${uid}_sun)"/>
    <circle cx="1050" cy="130" r="52" fill="#FCE59C" stroke="${INK}" stroke-width="4.5"/>
    <!-- Gentle clouds -->
    <path d="M 110 174 C 86 174 82 146 106 138 C 110 114 146 104 170 116 C 194 102 232 114 234 140 C 260 144 264 174 238 174 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Meadow hill -->
    <path d="M 0 560 Q 640 475 1280 560 L 1280 720 L 0 720 Z" fill="#C7E1BE" stroke="${INK}" stroke-width="5"/>
    <!-- Tree trunk & warm roots -->
    <path d="M 556 598 Q 594 500 594 374 L 686 374 Q 686 500 726 598 Q 640 618 556 598 Z" fill="#BC8960" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Cozy heart hollow in trunk -->
    <path d="M 640 508 C 618 492 612 470 624 460 C 632 452 640 462 640 466 C 640 462 648 452 656 460 C 668 470 662 492 640 508 Z" fill="#7D583E" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <!-- Lush watercolor tree canopy -->
    <path d="M 416 408 C 334 396 322 280 398 242 C 398 144 510 92 598 134 C 646 74 776 86 806 168 C 896 166 942 260 886 328 C 928 386 856 456 778 432 C 718 458 556 458 498 430 C 466 436 434 426 416 408 Z" fill="#9BC89D" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- Soft inner canopy highlight -->
    <ellipse cx="556" cy="240" rx="112" ry="74" fill="#B6DCB4" opacity="0.55"/>
    <ellipse cx="734" cy="264" rx="104" ry="68" fill="#8AB88E" opacity="0.45"/>
    <!-- Little wooden watering can near base -->
    <rect x="852" y="536" width="82" height="62" rx="14" fill="#73AECF" stroke="${INK}" stroke-width="4.2"/>
    <path d="M 852 556 L 814 532" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M 934 548 C 962 548 962 586 934 586" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  </g>
</svg>`;
}

export function renderMoodMedallionSvg(moodId, uid = 'p53_md') {
  const item = MOOD_MEDALLIONS_4.find((m) => m.id === moodId) || MOOD_MEDALLIONS_4[0];
  let face = '';
  if (moodId === 'mood_curious_butterfly') {
    face = `<ellipse cx="82" cy="96" rx="28" ry="22" fill="#B9DFC4" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="138" cy="96" rx="28" ry="22" fill="#B9DFC4" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="88" cy="130" rx="22" ry="18" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="132" cy="130" rx="22" ry="18" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <rect x="103" y="76" width="14" height="72" rx="7" fill="${INK}"/>
      <path d="M 108 76 Q 94 52 84 56 M 112 76 Q 126 52 136 56" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (moodId === 'mood_calm_cloud') {
    face = `<path d="M 60 144 C 42 144 36 118 54 108 C 56 80 86 68 106 80 C 124 62 160 72 162 100 C 184 104 186 144 158 144 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="94" cy="116" r="4.5" fill="${INK}"/>
      <circle cx="126" cy="116" r="4.5" fill="${INK}"/>
      <path d="M 102 128 Q 110 135 118 128" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      <circle cx="152" cy="68" r="10" fill="#B59EDB" stroke="${INK}" stroke-width="3.5"/>`;
  } else if (moodId === 'mood_shy_raindrop') {
    face = `<path d="M 110 50 C 110 50 156 104 156 134 C 156 160 136 176 110 176 C 84 176 64 160 64 134 C 64 104 110 50 110 50 Z" fill="#B4D6EC" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 90 128 Q 96 134 102 128 M 118 128 Q 124 134 130 128" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 102 144 Q 110 150 118 144" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else {
    face = `<circle cx="110" cy="110" r="46" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <line x1="110" y1="42" x2="110" y2="54" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="110" y1="166" x2="110" y2="178" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="42" y1="110" x2="54" y2="110" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="166" y1="110" x2="178" y2="110" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="94" cy="104" r="5" fill="${INK}"/>
      <circle cx="126" cy="104" r="5" fill="${INK}"/>
      <path d="M 96 122 Q 110 134 124 122" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <circle cx="110" cy="110" r="94" fill="${item.bg}" stroke="${INK}" stroke-width="5"/>
    <circle cx="110" cy="110" r="82" fill="none" stroke="${item.accent}" stroke-width="3.5" stroke-dasharray="8 7"/>
    ${face}
  </g>
</svg>`;
}

export function renderKindnessBloomSvg(bloomId, uid = 'p53_bl') {
  const item = KINDNESS_BLOOMS_4.find((b) => b.id === bloomId) || KINDNESS_BLOOMS_4[0];
  let body = '';
  if (bloomId === 'bloom_helping_leaf') {
    body = `<path d="M 52 152 C 52 84 114 48 168 58 C 164 118 124 166 52 152 Z" fill="#9BC99F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 58 148 Q 112 106 154 70" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 94 118 L 88 94 M 118 98 L 138 106" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (bloomId === 'bloom_thankyou_apple') {
    body = `<path d="M 110 74 C 74 62 48 94 56 134 C 64 168 92 178 110 168 C 128 178 156 168 164 134 C 172 94 146 62 110 74 Z" fill="#E07A68" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 110 74 Q 114 48 126 42" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 114 62 Q 138 46 152 60 Q 136 74 114 62 Z" fill="#8AB88E" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="94" cy="116" r="4.5" fill="${INK}"/>
      <circle cx="126" cy="116" r="4.5" fill="${INK}"/>
      <path d="M 101 130 Q 110 138 119 130" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (bloomId === 'bloom_warm_hug_lantern') {
    body = `<path d="M 88 64 Q 110 38 132 64" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <rect x="68" y="66" width="84" height="96" rx="30" fill="#FCE08B" stroke="${INK}" stroke-width="5.5"/>
      <rect x="82" y="58" width="56" height="16" rx="7" fill="#C86D4A" stroke="${INK}" stroke-width="4"/>
      <rect x="84" y="156" width="52" height="16" rx="7" fill="#C86D4A" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="114" r="20" fill="#FFF8DC"/>`;
  } else {
    body = `<circle cx="110" cy="68" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="150" cy="98" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="136" cy="144" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="84" cy="144" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="70" cy="98" r="26" fill="#F4B8BE" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="110" cy="110" r="26" fill="#FCE08B" stroke="${INK}" stroke-width="4.8"/>
      <circle cx="101" cy="107" r="4" fill="${INK}"/>
      <circle cx="119" cy="107" r="4" fill="${INK}"/>
      <path d="M 103 118 Q 110 124 117 118" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    ${body}
  </g>
</svg>`;
}

export function playTreeBloomCue() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 987.77].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.075);
      gain.gain.setValueAtTime(0.001, now + i * 0.075);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.075 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.075 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.48);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK53_KINDNESS_MOOD = {
  id: '53-duygu-pusulasi-ve-iyilik-agaci-v2',
  title: 'Duygu Pusulası & İyilik Ağacı UI Kiti v2',
  count: 10,
  scenes: KINDNESS_SCENES_2,
  moods: MOOD_MEDALLIONS_4,
  blooms: KINDNESS_BLOOMS_4,
  renderKindnessSceneSvg,
  renderMoodMedallionSvg,
  renderKindnessBloomSvg,
  playTreeBloomCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_KINDNESS_MOOD_PACK53 = PACK53_KINDNESS_MOOD;
}
