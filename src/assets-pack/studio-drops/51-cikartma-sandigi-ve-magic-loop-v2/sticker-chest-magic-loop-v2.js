/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 51: ÇIKARTMA SANDIĞI & MAGIC LOOP UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 yeni el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Albüm & Hazine Sahnesi (1280×720):
 *       scene_velvet_sticker_album, scene_glowing_treasure_chest
 *   - 6 Ödül Çıkartması — Die-Cut Sticker (220×220):
 *       sticker_golden_brush, sticker_story_star, sticker_town_explorer,
 *       sticker_forest_musician, sticker_sleepy_cloud, sticker_master_baker
 *   - 2 Magic Loop ("Canlandır!") Çerçevesi (420×300):
 *       frame_magic_sparkle_portal, frame_living_meadow_badge
 * + Yumuşak WebAudio çıkartma fanfarı (playStickerFanfareCue).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const ALBUM_SCENES_2 = [
  {
    id: 'scene_velvet_sticker_album',
    title: 'Kadife Çıkartma Albümü',
    subtitle: 'Açık hikâye defteri sayfaları, keten kurdele ve yıldızlı yer tutucular',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_glowing_treasure_chest',
    title: 'Işıltılı Hazine Sandığı',
    subtitle: 'Ahşap masal sandığından yükselen ılık yıldız tozu ve kurdeleler',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const MILESTONE_STICKERS_6 = [
  {
    id: 'sticker_golden_brush',
    title: 'Altın Fırça',
    roomLabel: 'Boyama Atölyesi',
    unlockHint: 'Bir resmi boyayıp canlandır!',
    accent: '#E8A85C',
    bg: '#FFF4DF',
    width: 220,
    height: 220,
    category: 'sticker',
  },
  {
    id: 'sticker_story_star',
    title: 'Masal Yıldızı',
    roomLabel: 'Masal Kitaplığı',
    unlockHint: 'Bir masalın son sayfasını oku!',
    accent: '#C86D4A',
    bg: '#FCEEE6',
    width: 220,
    height: 220,
    category: 'sticker',
  },
  {
    id: 'sticker_town_explorer',
    title: 'Kasaba Kâşifi',
    roomLabel: 'Yaşayan Kasaba',
    unlockHint: 'Kasabada gizli bir sürpriz bul!',
    accent: '#7CA686',
    bg: '#EAF5EC',
    width: 220,
    height: 220,
    category: 'sticker',
  },
  {
    id: 'sticker_forest_musician',
    title: 'Orman Müzisyeni',
    roomLabel: 'Müzik & Ritim',
    unlockHint: 'Müzik sahnesinde 3 nota çal!',
    accent: '#9A84C2',
    bg: '#F2ECFA',
    width: 220,
    height: 220,
    category: 'sticker',
  },
  {
    id: 'sticker_sleepy_cloud',
    title: 'Uykulu Bulut',
    roomLabel: 'Uyku & Sakinlik',
    unlockHint: 'Uyku ritüelinde 1 adım tamamla!',
    accent: '#7A9CB8',
    bg: '#EAF2F9',
    width: 220,
    height: 220,
    category: 'sticker',
  },
  {
    id: 'sticker_master_baker',
    title: 'Usta Zanaatkâr',
    roomLabel: 'Atölyeler',
    unlockHint: 'Garaj, Terzi veya Fırın etkinliğini tamamla!',
    accent: '#D97B86',
    bg: '#FDEEEF',
    width: 220,
    height: 220,
    category: 'sticker',
  },
];

export const MAGIC_LOOP_FRAMES_2 = [
  {
    id: 'frame_magic_sparkle_portal',
    title: 'Canlandır! Işıltı Geçidi',
    subtitle: 'Boyanan eseri Yaşayan Kasaba’ya ışınlayan sihirli çerçeve',
    width: 420,
    height: 300,
    category: 'frame',
  },
  {
    id: 'frame_living_meadow_badge',
    title: 'Yaşayan Kasaba Rozeti',
    subtitle: 'Gökyüzünde süzülen çocuk eseri için bulutlu tabela',
    width: 420,
    height: 300,
    category: 'frame',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="29" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderAlbumSceneSvg(sceneId, uid = 'p51_sc') {
  if (sceneId === 'scene_glowing_treasure_chest') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Işıltılı Hazine Sandığı">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF7EB"/>
      <stop offset="100%" stop-color="#F2E2CC"/>
    </linearGradient>
    <radialGradient id="${uid}_glow" cx="0.5" cy="0.52" r="0.45">
      <stop offset="0%" stop-color="#FFF4B8" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#F6CE82" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#F6CE82" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <circle cx="640" cy="360" r="340" fill="url(#${uid}_glow)"/>
    <!-- Gentle hill floor -->
    <path d="M 0 540 Q 640 480 1280 540 L 1280 720 L 0 720 Z" fill="#E3CEB4" stroke="${INK}" stroke-width="5"/>
    <!-- Open chest lid -->
    <path d="M 412 315 Q 640 182 868 315 L 850 385 L 430 385 Z" fill="#C88755" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
    <path d="M 455 348 Q 640 245 825 348" fill="none" stroke="#F0C26B" stroke-width="10" stroke-linecap="round"/>
    <!-- Chest base -->
    <rect x="424" y="382" width="432" height="196" rx="24" fill="#B97646" stroke="${INK}" stroke-width="5.5"/>
    <rect x="424" y="420" width="432" height="24" fill="#F0C26B" stroke="${INK}" stroke-width="4"/>
    <!-- Brass lock plate -->
    <rect x="606" y="396" width="68" height="72" rx="16" fill="#F5CF7E" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="640" cy="426" r="10" fill="${INK}"/>
    <path d="M 636 434 L 644 434 L 646 452 L 634 452 Z" fill="${INK}"/>
    <!-- Floating warm stars rising from chest -->
    <path d="M 640 144 L 652 174 L 684 176 L 658 196 L 666 226 L 640 208 L 614 226 L 622 196 L 596 176 L 628 174 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M 516 208 L 524 226 L 544 228 L 528 240 L 533 258 L 516 247 L 499 258 L 504 240 L 488 228 L 508 226 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 764 198 L 772 216 L 792 218 L 776 230 L 781 248 L 764 237 L 747 248 L 752 230 L 736 218 L 756 216 Z" fill="#B9DFC4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="566" cy="296" r="10" fill="#FFF7D4"/>
    <circle cx="716" cy="288" r="12" fill="#FFF7D4"/>
    <circle cx="640" cy="272" r="9" fill="#FFF7D4"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kadife Çıkartma Albümü">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F8F1E4"/>
      <stop offset="100%" stop-color="#EDE0CC"/>
    </linearGradient>
    <linearGradient id="${uid}_cover" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#D68767"/>
      <stop offset="100%" stop-color="#B96545"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_desk)"/>
    <!-- Soft outer book cover -->
    <rect x="92" y="68" width="1096" height="584" rx="40" fill="url(#${uid}_cover)" stroke="${INK}" stroke-width="5.5"/>
    <!-- Left open cream page -->
    <path d="M 124 98 L 628 98 Q 640 98 640 116 L 640 618 Q 640 604 612 604 L 124 604 Z" fill="#FCF9F2" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Right open cream page -->
    <path d="M 1156 98 L 652 98 Q 640 98 640 116 L 640 618 Q 640 604 668 604 L 1156 604 Z" fill="#FAF6EC" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Center velvet bookmark ribbon -->
    <path d="M 622 98 L 658 98 L 658 666 L 640 644 L 622 666 Z" fill="#E8B86B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <!-- Decorative stitch lines on pages -->
    <rect x="160" y="136" width="440" height="432" rx="24" fill="none" stroke="#DCCAB2" stroke-width="3.5" stroke-dasharray="10 10"/>
    <rect x="680" y="136" width="440" height="432" rx="24" fill="none" stroke="#DCCAB2" stroke-width="3.5" stroke-dasharray="10 10"/>
    <!-- Corner sparkle accents -->
    <circle cx="192" cy="168" r="8" fill="#F2BE6B"/>
    <circle cx="1088" cy="168" r="8" fill="#F2BE6B"/>
    <circle cx="192" cy="536" r="8" fill="#B9DFC4"/>
    <circle cx="1088" cy="536" r="8" fill="#E9B2B8"/>
  </g>
</svg>`;
}

export function renderMilestoneStickerSvg(stickerId, uid = 'p51_st') {
  const item = MILESTONE_STICKERS_6.find((s) => s.id === stickerId) || MILESTONE_STICKERS_6[0];
  let emblem = '';

  if (stickerId === 'sticker_story_star') {
    emblem = `<path d="M 52 138 Q 110 118 168 138 L 160 88 Q 110 74 60 88 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <line x1="110" y1="81" x2="110" y2="128" stroke="${INK}" stroke-width="4"/>
      <path d="M 110 42 L 120 64 L 144 66 L 126 82 L 131 104 L 110 92 L 89 104 L 94 82 L 76 66 L 100 64 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>`;
  } else if (stickerId === 'sticker_town_explorer') {
    emblem = `<path d="M 52 146 L 52 104 L 110 62 L 168 104 L 168 146 Z" fill="#F7D59C" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <path d="M 42 108 L 110 56 L 178 108" fill="none" stroke="#C86D4A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="94" y="110" width="32" height="36" rx="14" fill="#8FB597" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="152" cy="64" r="14" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>`;
  } else if (stickerId === 'sticker_forest_musician') {
    emblem = `<path d="M 88 148 L 88 70 L 154 56 L 154 134" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 88 86 L 154 72" stroke="#9A84C2" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="74" cy="148" rx="18" ry="13" fill="#B59EDB" stroke="${INK}" stroke-width="4.5"/>
      <ellipse cx="140" cy="134" rx="18" ry="13" fill="#F2B8B5" stroke="${INK}" stroke-width="4.5"/>`;
  } else if (stickerId === 'sticker_sleepy_cloud') {
    emblem = `<path d="M 58 140 C 44 140 38 122 50 112 C 48 92 70 78 90 86 C 102 68 134 70 142 90 C 166 90 176 116 164 134 C 158 142 74 142 58 140 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <path d="M 146 56 A 20 20 0 1 0 170 84 A 15 15 0 1 1 146 56 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M 88 114 Q 95 120 102 114 M 118 114 Q 125 120 132 114" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (stickerId === 'sticker_master_baker') {
    emblem = `<path d="M 64 106 C 54 84 74 62 94 70 C 104 50 138 54 142 74 C 164 72 174 96 158 112 L 150 144 L 70 144 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.8" stroke-linejoin="round"/>
      <rect x="68" y="132" width="84" height="18" rx="8" fill="#E89A8E" stroke="${INK}" stroke-width="4.2"/>
      <circle cx="110" cy="100" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>`;
  } else {
    emblem = `<g transform="rotate(-28 110 110)">
        <rect x="98" y="54" width="24" height="92" rx="12" fill="#E8A85C" stroke="${INK}" stroke-width="4.8"/>
        <rect x="96" y="128" width="28" height="18" rx="6" fill="#D5C8B8" stroke="${INK}" stroke-width="4"/>
        <path d="M 96 146 Q 110 184 124 146 Z" fill="#D96B72" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      </g>
      <circle cx="152" cy="70" r="10" fill="#FCE08B" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="64" cy="148" r="8" fill="#88B68C" stroke="${INK}" stroke-width="3.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <!-- White die-cut scalloped sticker backing -->
    <circle cx="110" cy="110" r="96" fill="#FFFFFF" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="110" cy="110" r="84" fill="${item.bg}" stroke="${item.accent}" stroke-width="5" stroke-dasharray="10 7"/>
    ${emblem}
  </g>
</svg>`;
}

export function renderMagicLoopFrameSvg(frameId, uid = 'p51_fr') {
  if (frameId === 'frame_living_meadow_badge') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="Yaşayan Kasaba Rozeti">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <path d="M 56 220 C 26 220 18 184 44 166 C 42 126 84 96 124 110 C 148 64 234 58 268 102 C 318 88 378 122 372 172 C 398 188 386 226 352 226 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M 74 206 L 346 206" stroke="#8FB597" stroke-width="8" stroke-linecap="round"/>
    <circle cx="96" cy="96" r="14" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <circle cx="332" cy="86" r="10" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="Canlandır Işıltı Geçidi">
  <defs>
    ${paperFilter(uid)}
    <radialGradient id="${uid}_portal" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#FFF9DF"/>
      <stop offset="70%" stop-color="#FCE8B2" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#F6D59A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <ellipse cx="210" cy="150" rx="188" ry="126" fill="url(#${uid}_portal)"/>
    <rect x="44" y="34" width="332" height="232" rx="44" fill="none" stroke="${INK}" stroke-width="5.5" stroke-dasharray="16 11"/>
    <rect x="62" y="52" width="296" height="196" rx="34" fill="none" stroke="#E8A85C" stroke-width="4.5"/>
    <!-- 4 corner magic stars -->
    <path d="M 48 48 L 56 64 L 72 68 L 56 74 L 48 90 L 40 74 L 24 68 L 40 64 Z" fill="#FCE08B" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 372 48 L 380 64 L 396 68 L 380 74 L 372 90 L 364 74 L 348 68 L 364 64 Z" fill="#F2B8B5" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 48 214 L 56 230 L 72 234 L 56 240 L 48 256 L 40 240 L 24 234 L 40 230 Z" fill="#B9DFC4" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M 372 214 L 380 230 L 396 234 L 380 240 L 372 256 L 364 240 L 348 234 L 364 230 Z" fill="#D5C8EC" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  </g>
</svg>`;
}

export function playStickerFanfareCue() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      gain.gain.setValueAtTime(0.001, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * 0.09 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.09 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.45);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK51_STICKER_MAGIC = {
  id: '51-cikartma-sandigi-ve-magic-loop-v2',
  title: 'Çıkartma Sandığı & Magic Loop UI Kiti v2',
  count: 10,
  scenes: ALBUM_SCENES_2,
  stickers: MILESTONE_STICKERS_6,
  frames: MAGIC_LOOP_FRAMES_2,
  renderAlbumSceneSvg,
  renderMilestoneStickerSvg,
  renderMagicLoopFrameSvg,
  playStickerFanfareCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_STICKER_MAGIC_PACK51 = PACK51_STICKER_MAGIC;
}
