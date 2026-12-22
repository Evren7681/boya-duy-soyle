/**
 * Boya · Duy · Söyle — Paket 74
 * Ağaç Ev Kütüphanesi & 3 Seçimli Kendi Masalını Kur Atölyesi UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Sıcak Ağaç Ev Kütüphanesi, Masal Yazarı Masa Lambası)
 * - 4 adet 320x320 masal kahramanı kartı (Bobo, Kirpi Pipo, Baykuş Lulu, Kaplumbağa Toto)
 * - 4 adet 320x320 sihirli masal eşyası (Altın Fırça, Uçan Şemsiye, Köpük Feneri, Renkli Pusula)
 * + 4 Mekân × 4 Kahraman × 4 Eşya = 64 kombinasyonlu çift dilli TR/EN masal kurucu (buildCustomStory)
 * + WebAudio kitap sayfası tınısı (playStoryBuilderCue)
 */

const C = {
  ink: '#3D322C',
  paper: '#FFFDF8',
  wood: '#B9855C',
  woodDeep: '#8D5E3C',
  leaf: '#6CA26E',
  leafDeep: '#4B7D54',
  gold: '#F2CC6B',
  coral: '#D96B52',
  sky: '#7AB0D8',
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

export const STORYBUILDER_SCENES_2 = [
  {
    id: 'scene_treehouse_library',
    title: 'Sıcak Ağaç Ev Kütüphanesi',
    subtitle: 'Kahraman, mekân ve sihirli eşya seç — kendi 3 sayfalık masalını hemen kur!',
  },
  {
    id: 'scene_author_lamp_desk',
    title: 'Minik Yazar Masa Lambası',
    subtitle: 'Yazdığın masalı Türkçe veya İngilizce sesli dinle ve kitap rafına kaydet!',
  },
];

export const STORY_HEROES_4 = [
  { id: 'hero_bobo', tr: 'Ressam Bobo', en: 'Bobo the Painter', bg: '#FCEEE9', color: '#D96B52' },
  { id: 'hero_pipo', tr: 'Kirpi Pipo', en: 'Pipo the Hedgehog', bg: '#FAF2E6', color: '#B4825A' },
  { id: 'hero_lulu', tr: 'Baykuş Lulu', en: 'Lulu the Owl', bg: '#F2EEFA', color: '#8E78B8' },
  { id: 'hero_toto', tr: 'Kaplumbağa Toto', en: 'Toto the Turtle', bg: '#EDF7EE', color: '#5A9666' },
];

export const STORY_PLACES_4 = [
  { id: 'place_cloud_castle', tr: 'Bulutlu Şato', en: 'Cloud Castle' },
  { id: 'place_coral_cove', tr: 'Mercan Koyu', en: 'Coral Cove' },
  { id: 'place_star_forest', tr: 'Yıldız Ormanı', en: 'Star Forest' },
  { id: 'place_dino_valley', tr: 'Dinozor Vadisi', en: 'Dino Valley' },
];

export const STORY_OBJECTS_4 = [
  { id: 'obj_golden_brush', tr: 'Altın Fırça', en: 'Golden Brush', bg: '#FDF5E2', color: '#E8A842' },
  { id: 'obj_flying_umbrella', tr: 'Uçan Şemsiye', en: 'Flying Umbrella', bg: '#EAF4FB', color: '#5C98C8' },
  { id: 'obj_bubble_lantern', tr: 'Köpük Feneri', en: 'Bubble Lantern', bg: '#F4EFFA', color: '#9B86C4' },
  { id: 'obj_rainbow_compass', tr: 'Renkli Pusula', en: 'Rainbow Compass', bg: '#EDF7EE', color: '#568E5B' },
];

export function buildCustomStory(heroId, placeId, objectId) {
  const hero = STORY_HEROES_4.find((h) => h.id === heroId) || STORY_HEROES_4[0];
  const place = STORY_PLACES_4.find((p) => p.id === placeId) || STORY_PLACES_4[0];
  const obj = STORY_OBJECTS_4.find((o) => o.id === objectId) || STORY_OBJECTS_4[0];

  return {
    titleTr: `${hero.tr} ve ${obj.tr}`,
    titleEn: `${hero.en} and the ${obj.en}`,
    pages: [
      {
        labelTr: '1. Başlangıç',
        tr: `Güneşli bir sabah ${hero.tr}, çantasına ${obj.tr} koyup neşeyle ${place.tr} yoluna çıktı.`,
        en: `One sunny morning, ${hero.en} packed the ${obj.en} and set off toward ${place.en}.`,
      },
      {
        labelTr: '2. Sürpriz Macera',
        tr: `${place.tr} girişinde minik bir bulut gülümsedi; ${hero.tr} hemen ${obj.tr} ile rengârenk bir ışık çizdi!`,
        en: `At the gate of ${place.en}, a friendly cloud smiled, and ${hero.en} waved the ${obj.en} to paint a bright rainbow!`,
      },
      {
        labelTr: '3. Mutlu Son',
        tr: `Bütün dostlar alkışladı; ${hero.tr} paylaşmanın mutluluğuyla ${place.tr} hatırasını kalbine sakladı.`,
        en: `All the friends cheered together, and ${hero.en} carried the joyful memory of ${place.en} home.`,
      },
    ],
  };
}

export function renderStoryBuilderSceneSvg(sceneId, uid = 'p74') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_author_lamp_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Minik Yazar Masa Lambası">
  <defs>
    ${f}
    <linearGradient id="${uid}_dwall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2D3554"/>
      <stop offset="100%" stop-color="#4A4E74"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_dwall)"/>
    <!-- Warm Lamp Glow Cone -->
    <polygon points="1030,235 840,560 1220,560" fill="${C.gold}" opacity="0.22"/>
    <!-- Starry Window Left -->
    <rect x="92" y="98" width="290" height="240" rx="26" fill="#202844" stroke="${C.ink}" stroke-width="6.5"/>
    <circle cx="176" cy="176" r="24" fill="${C.gold}"/>
    <circle cx="298" cy="148" r="6" fill="#FFFDF8"/><circle cx="268" cy="236" r="5" fill="#FFFDF8"/>
    <!-- Cozy Desk Lamp Right -->
    <rect x="975" y="450" width="110" height="30" rx="12" fill="${C.coral}" stroke="${C.ink}" stroke-width="5.5"/>
    <line x1="1030" y1="245" x2="1030" y2="450" stroke="${C.ink}" stroke-width="10"/>
    <path d="M956 248 L1104 248 L1076 176 L984 176 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
    <!-- Writing Desk -->
    <rect x="0" y="475" width="1280" height="245" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcak Ağaç Ev Kütüphanesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_twall" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F7EAD2"/>
      <stop offset="100%" stop-color="#E8CFA8"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_twall)"/>
    <!-- Round Treehouse Window -->
    <circle cx="640" cy="240" r="142" fill="#CFEAF8" stroke="${C.woodDeep}" stroke-width="16"/>
    <circle cx="640" cy="240" r="150" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="565" cy="180" r="46" fill="${C.leaf}" opacity="0.85"/>
    <circle cx="718" cy="196" r="52" fill="${C.leaf}" opacity="0.85"/>
    <!-- Left & Right Bookshelves -->
    <rect x="76" y="132" width="290" height="330" rx="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="104" y="168" width="44" height="106" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="156" y="182" width="42" height="92" rx="8" fill="${C.sky}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="206" y="162" width="46" height="112" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="260" y="178" width="44" height="96" rx="8" fill="${C.leaf}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="914" y="132" width="290" height="330" rx="22" fill="${C.wood}" stroke="${C.ink}" stroke-width="6"/>
    <rect x="944" y="170" width="48" height="104" rx="8" fill="${C.lavender}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1000" y="160" width="44" height="114" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>
    <rect x="1052" y="182" width="46" height="92" rx="8" fill="${C.coral}" stroke="${C.ink}" stroke-width="4.5"/>
    <!-- Reading Cushion Floor -->
    <rect x="0" y="486" width="1280" height="234" fill="#CFA174" stroke="${C.ink}" stroke-width="6"/>
    <ellipse cx="640" cy="596" rx="290" ry="62" fill="${C.lavender}" opacity="0.32" stroke="${C.ink}" stroke-width="4.5"/>
  </g>
</svg>`;
}

export function renderStoryHeroSvg(heroId, uid = 'p74h') {
  const item = STORY_HEROES_4.find((h) => h.id === heroId) || STORY_HEROES_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'hero_bobo') {
    art = `
      <circle cx="116" cy="108" r="24" fill="#F2D0A4" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="204" cy="108" r="24" fill="#F2D0A4" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="156" r="64" fill="#F6D9B2" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M104 114 C118 76 206 76 218 114 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="140" cy="152" r="6" fill="${C.ink}"/><circle cx="180" cy="152" r="6" fill="${C.ink}"/>
      <path d="M144 176 Q160 190 176 176" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (item.id === 'hero_pipo') {
    art = `
      <circle cx="160" cy="166" r="76" fill="${C.woodDeep}" stroke="${C.ink}" stroke-width="6.5"/>
      <ellipse cx="160" cy="186" rx="56" ry="48" fill="#F5DFC2" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="142" cy="176" r="5.5" fill="${C.ink}"/><circle cx="178" cy="176" r="5.5" fill="${C.ink}"/>
      <circle cx="160" cy="192" r="8" fill="${C.ink}"/>`;
  } else if (item.id === 'hero_lulu') {
    art = `
      <ellipse cx="160" cy="172" rx="68" ry="74" fill="${C.lavender}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="136" cy="150" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="184" cy="150" r="24" fill="${C.paper}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="136" cy="150" r="8" fill="${C.ink}"/><circle cx="184" cy="150" r="8" fill="${C.ink}"/>
      <polygon points="150,170 170,170 160,188" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <path d="M84 206 C84 126 236 126 236 206 Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="232" cy="178" r="28" fill="#9ECA92" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="240" cy="172" r="5" fill="${C.ink}"/>
      <rect x="80" y="202" width="160" height="24" rx="12" fill="${C.gold}" stroke="${C.ink}" stroke-width="5.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function renderStoryObjectSvg(objectId, uid = 'p74o') {
  const item = STORY_OBJECTS_4.find((o) => o.id === objectId) || STORY_OBJECTS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'obj_golden_brush') {
    art = `
      <line x1="94" y1="230" x2="196" y2="128" stroke="${C.gold}" stroke-width="24" stroke-linecap="round"/>
      <line x1="94" y1="230" x2="196" y2="128" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M190 120 C212 90 244 88 242 114 C240 134 214 146 196 138 Z" fill="${C.coral}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'obj_flying_umbrella') {
    art = `
      <path d="M74 162 C88 86 232 86 246 162 Z" fill="${C.sky}" stroke="${C.ink}" stroke-width="6.5" stroke-linejoin="round"/>
      <line x1="160" y1="162" x2="160" y2="236" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M160 236 C160 256 188 256 188 238" fill="none" stroke="${C.coral}" stroke-width="9" stroke-linecap="round"/>`;
  } else if (item.id === 'obj_bubble_lantern') {
    art = `
      <path d="M126 96 Q160 64 194 96" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
      <rect x="102" y="102" width="116" height="146" rx="34" fill="#EFEAF9" stroke="${C.ink}" stroke-width="6.5"/>
      <circle cx="160" cy="176" r="32" fill="${C.gold}" opacity="0.65"/>
      <circle cx="160" cy="176" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/>`;
  } else {
    art = `
      <circle cx="160" cy="164" r="82" fill="${C.paper}" stroke="${C.ink}" stroke-width="6.5"/>
      <polygon points="160,104 178,164 160,224 142,164" fill="${C.coral}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="160" cy="164" r="14" fill="${C.gold}" stroke="${C.ink}" stroke-width="4.5"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playStoryBuilderCue(kind = 'pick') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'save'
        ? [523.25, 659.25, 783.99, 1046.5]
        : [440.0, 587.33];
    seq.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.085);
      gain.gain.setValueAtTime(0.001, now + i * 0.085);
      gain.gain.linearRampToValueAtTime(0.11, now + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.085);
      osc.stop(now + i * 0.085 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK74_TREEHOUSE_STORY_BUILDER = {
  id: '74-agac-ev-kutuphanesi-ve-masal-kurucu-v2',
  title: 'Ağaç Ev Kütüphanesi & 3 Seçimli Kendi Masalını Kur Atölyesi UI Seti v2',
  scenes: STORYBUILDER_SCENES_2,
  heroes: STORY_HEROES_4,
  places: STORY_PLACES_4,
  objects: STORY_OBJECTS_4,
};
