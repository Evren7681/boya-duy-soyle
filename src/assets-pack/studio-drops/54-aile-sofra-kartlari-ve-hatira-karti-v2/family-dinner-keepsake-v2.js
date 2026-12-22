/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 54: AİLE SOFRA KARTLARI & HATIRA KARTPOSTALI v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Aile & Hatıra Sahnesi (1280×720):
 *       scene_evening_dinner_table, scene_keepsake_postcard_studio
 *   - 4 Akşam Sofrası Sohbet Kartı (360×260):
 *       card_dinner_gratitude, card_dinner_imagination, card_dinner_kindness, card_dinner_dream
 *   - 4 Hatıra Kartpostalı Damgası (220×220):
 *       stamp_golden_artist, stamp_story_listener, stamp_kind_heart, stamp_weekly_star
 * + Yumuşak kart çevirme sesi (playCardFlipCue) ve canlı SVG kartpostal üreticisi (buildKeepsakePostcardSvg).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const FAMILY_SCENES_2 = [
  {
    id: 'scene_evening_dinner_table',
    title: 'Sıcak Akşam Sofrası',
    subtitle: 'Mum ışıklı masa, sohbet kartları ve paylaşım köşesi',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_keepsake_postcard_studio',
    title: 'Hatıra Kartpostalı Stüdyosu',
    subtitle: 'Sulu boya çerçeveli haftalık çocuk hatıra masası',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const DINNER_CARDS_4 = [
  {
    id: 'card_dinner_gratitude',
    themeTr: 'Şükran & Neşe',
    questionTr: 'Bugün seni en çok gülümseten minik an hangisiydi?',
    followUpTr: 'Ebeveyn İpucu: Önce kendi gülümsediğiniz bir anı anlatarak başlayın.',
    bg: '#FFF6E4',
    accent: '#E29E52',
    width: 360,
    height: 260,
    category: 'card',
  },
  {
    id: 'card_dinner_imagination',
    themeTr: 'Hayal Gücü',
    questionTr: 'Bir bulutun üstünde yaşasan evini hangi renge boyardın?',
    followUpTr: 'Ebeveyn İpucu: Evin penceresinden ne göründüğünü sorun.',
    bg: '#EDF5FA',
    accent: '#6F9FBE',
    width: 360,
    height: 260,
    category: 'card',
  },
  {
    id: 'card_dinner_kindness',
    themeTr: 'İyilik & Empati',
    questionTr: 'Bugün bir arkadaşına veya ailenden birine nasıl yardım ettin?',
    followUpTr: 'Ebeveyn İpucu: Küçük bir paylaşımı birlikte İyilik Ağacı’na ekleyin.',
    bg: '#EDF6EF',
    accent: '#76A480',
    width: 360,
    height: 260,
    category: 'card',
  },
  {
    id: 'card_dinner_dream',
    themeTr: 'Yarınki Macera',
    questionTr: 'Yarın Bobo ile Masal Kasabası’nda en çok hangi odaya gidelim?',
    followUpTr: 'Ebeveyn İpucu: Yarınki 15 dakikalık ekran planını birlikte seçin.',
    bg: '#F7EEF9',
    accent: '#9E82BF',
    width: 360,
    height: 260,
    category: 'card',
  },
];

export const KEEPSAKE_STAMPS_4 = [
  {
    id: 'stamp_golden_artist',
    title: 'Altın Ressam',
    bg: '#FFF4DE',
    accent: '#E5A254',
    width: 220,
    height: 220,
    category: 'stamp',
  },
  {
    id: 'stamp_story_listener',
    title: 'Masal Dostu',
    bg: '#FCEEE6',
    accent: '#C86D4A',
    width: 220,
    height: 220,
    category: 'stamp',
  },
  {
    id: 'stamp_kind_heart',
    title: 'İyilik Kalbi',
    bg: '#EAF5EC',
    accent: '#78A682',
    width: 220,
    height: 220,
    category: 'stamp',
  },
  {
    id: 'stamp_weekly_star',
    title: 'Haftanın Yıldızı',
    bg: '#F2ECFA',
    accent: '#9780BE',
    width: 220,
    height: 220,
    category: 'stamp',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="54" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderFamilySceneSvg(sceneId, uid = 'p54_sc') {
  if (sceneId === 'scene_keepsake_postcard_studio') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Hatıra Kartpostalı Stüdyosu">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF3E7"/>
      <stop offset="100%" stop-color="#EFE1CC"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <!-- Framed keepsake postcard base -->
    <rect x="132" y="84" width="1016" height="552" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <rect x="166" y="118" width="948" height="484" rx="22" fill="none" stroke="#DCC8AF" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Postage stamp corner -->
    <rect x="962" y="148" width="116" height="134" rx="14" fill="#FDF1E4" stroke="${INK}" stroke-width="4" stroke-dasharray="6 5"/>
    <circle cx="1020" cy="215" r="32" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <!-- Decorative postcard divider & lines -->
    <line x1="650" y1="158" x2="650" y2="562" stroke="#E0D2BF" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="364" x2="1064" y2="364" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="434" x2="1064" y2="434" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
    <line x1="704" y1="504" x2="980" y2="504" stroke="#DFD1BE" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Sıcak Akşam Sofrası">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBF2E4"/>
      <stop offset="100%" stop-color="#F0DEC5"/>
    </linearGradient>
    <radialGradient id="${uid}_lamp" cx="0.5" cy="0.22" r="0.52">
      <stop offset="0%" stop-color="#FFF5C8" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#FFF5C8" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_room)"/>
    <circle cx="640" cy="180" r="380" fill="url(#${uid}_lamp)"/>
    <!-- Hanging warm pendant lamp -->
    <line x1="640" y1="0" x2="640" y2="128" stroke="${INK}" stroke-width="5"/>
    <path d="M 552 178 Q 640 98 728 178 Z" fill="#D98A68" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="640" cy="184" r="20" fill="#FFF2B8" stroke="${INK}" stroke-width="3.8"/>
    <!-- Cozy round dining table -->
    <ellipse cx="640" cy="548" rx="520" ry="156" fill="#E3BC93" stroke="${INK}" stroke-width="5.5"/>
    <ellipse cx="640" cy="540" rx="466" ry="126" fill="#FAF4E9" stroke="#D9C6AF" stroke-width="4" stroke-dasharray="14 10"/>
    <!-- Teapot & mugs -->
    <circle cx="310" cy="512" r="46" fill="#9BC2A2" stroke="${INK}" stroke-width="4.5"/>
    <path d="M 264 510 L 236 492" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <rect x="920" y="492" width="54" height="58" rx="14" fill="#F2B8B5" stroke="${INK}" stroke-width="4.2"/>
    <rect x="992" y="510" width="52" height="54" rx="14" fill="#FCE08B" stroke="${INK}" stroke-width="4.2"/>
  </g>
</svg>`;
}

export function renderDinnerCardSvg(cardId, uid = 'p54_cd') {
  const item = DINNER_CARDS_4.find((c) => c.id === cardId) || DINNER_CARDS_4[0];
  let icon = '';
  if (cardId === 'card_dinner_imagination') {
    icon = `<path d="M 134 156 C 118 156 114 134 128 126 C 130 104 156 94 174 104 C 190 90 222 98 224 122 C 242 126 244 156 222 156 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else if (cardId === 'card_dinner_kindness') {
    icon = `<path d="M 180 166 C 142 140 128 114 134 94 C 140 76 164 74 180 94 C 196 74 220 76 226 94 C 232 114 218 140 180 166 Z" fill="#E89A94" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else if (cardId === 'card_dinner_dream') {
    icon = `<path d="M 180 78 L 191 108 L 224 110 L 198 130 L 206 162 L 180 144 L 154 162 L 162 130 L 136 110 L 169 108 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    icon = `<circle cx="180" cy="122" r="34" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="168" cy="118" r="4" fill="${INK}"/>
      <circle cx="192" cy="118" r="4" fill="${INK}"/>
      <path d="M 171 130 Q 180 138 189 130" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 260" width="360" height="260" role="img" aria-label="${item.themeTr}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="14" y="14" width="332" height="232" rx="30" fill="${item.bg}" stroke="${INK}" stroke-width="5"/>
    <rect x="30" y="30" width="300" height="200" rx="20" fill="none" stroke="${item.accent}" stroke-width="3.5" stroke-dasharray="10 8"/>
    ${icon}
    <line x1="100" y1="196" x2="260" y2="196" stroke="${item.accent}" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
  </g>
</svg>`;
}

export function renderKeepsakeStampSvg(stampId, uid = 'p54_st') {
  const item = KEEPSAKE_STAMPS_4.find((s) => s.id === stampId) || KEEPSAKE_STAMPS_4[0];
  let glyph = '';
  if (stampId === 'stamp_story_listener') {
    glyph = `<path d="M 60 134 Q 110 116 160 134 L 154 84 Q 110 72 66 84 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="110" y1="78" x2="110" y2="124" stroke="${INK}" stroke-width="4"/>`;
  } else if (stampId === 'stamp_kind_heart') {
    glyph = `<path d="M 110 156 C 72 132 58 106 64 86 C 70 68 94 66 110 86 C 126 66 150 68 156 86 C 162 106 148 132 110 156 Z" fill="#9BC99F" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else if (stampId === 'stamp_weekly_star') {
    glyph = `<path d="M 110 56 L 124 90 L 160 94 L 132 118 L 140 154 L 110 135 L 80 154 L 88 118 L 60 94 L 96 90 Z" fill="#FCE08B" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    glyph = `<circle cx="110" cy="110" r="38" fill="#FCE08B" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="94" cy="98" r="7" fill="#DE6D75"/>
      <circle cx="126" cy="98" r="7" fill="#73AECF"/>
      <circle cx="110" cy="126" r="7" fill="#82B389"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${item.title}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="22" y="22" width="176" height="176" rx="28" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-dasharray="10 7"/>
    <rect x="38" y="38" width="144" height="144" rx="20" fill="${item.bg}" stroke="${item.accent}" stroke-width="4"/>
    ${glyph}
  </g>
</svg>`;
}

export function buildKeepsakePostcardSvg({
  childName = 'Defne',
  ageBand = '3-4',
  artworkTitle = 'Yıldız Roketi',
  stickersCount = 0,
  bloomsCount = 0,
  storiesCount = 1,
}) {
  const safeName = String(childName).replace(/[<>&"]/g, '');
  const safeArt = String(artworkTitle).replace(/[<>&"]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" width="1080" height="720">
  <rect width="1080" height="720" fill="#FAF3E7"/>
  <rect x="36" y="36" width="1008" height="648" rx="36" fill="#FFFDF8" stroke="${INK}" stroke-width="6"/>
  <rect x="64" y="64" width="952" height="592" rx="24" fill="none" stroke="#DCC8AF" stroke-width="4" stroke-dasharray="14 10"/>
  <text x="104" y="138" font-family="Georgia, serif" font-size="24" fill="#8B6A4F" font-weight="bold">BOYA · DUY · SÖYLE · HAFTALIK HATIRA KARTPOSTALI</text>
  <text x="104" y="218" font-family="Georgia, serif" font-size="54" fill="${INK}" font-weight="bold">${safeName}’nin Masal Günü</text>
  <text x="104" y="270" font-family="system-ui, sans-serif" font-size="24" fill="#6B5B51">${ageBand} Yaş Dünyası · Öne Çıkan Eser: ${safeArt}</text>
  <rect x="104" y="324" width="260" height="156" rx="24" fill="#FFF6E4" stroke="${INK}" stroke-width="4"/>
  <text x="234" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#C86D4A" font-weight="bold">${stickersCount}/6</text>
  <text x="234" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">Çıkartma</text>
  <rect x="410" y="324" width="260" height="156" rx="24" fill="#EDF6EF" stroke="${INK}" stroke-width="4"/>
  <text x="540" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#5D8F69" font-weight="bold">${bloomsCount}/4</text>
  <text x="540" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">İyilik Çiçeği</text>
  <rect x="716" y="324" width="260" height="156" rx="24" fill="#F7EEF9" stroke="${INK}" stroke-width="4"/>
  <text x="846" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="48" fill="#846BB0" font-weight="bold">${storiesCount}</text>
  <text x="846" y="438" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" fill="${INK}" font-weight="bold">Masal Okundu</text>
  <text x="104" y="576" font-family="Georgia, serif" font-size="24" fill="#6B5B51">“Her renk bir hayal, her masal bir gülümseme…”</text>
</svg>`;
}

export function playCardFlipCue() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // Graceful no-op
  }
}

export const PACK54_FAMILY_KEEPSAKE = {
  id: '54-aile-sofra-kartlari-ve-hatira-karti-v2',
  title: 'Aile Sofra Kartları & Hatıra Kartpostalı UI Kiti v2',
  count: 10,
  scenes: FAMILY_SCENES_2,
  cards: DINNER_CARDS_4,
  stamps: KEEPSAKE_STAMPS_4,
  renderFamilySceneSvg,
  renderDinnerCardSvg,
  renderKeepsakeStampSvg,
  buildKeepsakePostcardSvg,
  playCardFlipCue,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_FAMILY_KEEPSAKE_PACK54 = PACK54_FAMILY_KEEPSAKE;
}
