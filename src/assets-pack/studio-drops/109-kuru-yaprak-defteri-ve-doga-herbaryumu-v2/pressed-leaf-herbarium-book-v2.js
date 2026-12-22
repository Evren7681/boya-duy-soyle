// Paket 109 — Kuru Yaprak Defteri & Doğa Herbaryumu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 open herbarium notebook scenes,
// 4 pressed botanical leaves, 4 botanical wax/washi stamps, live pressed notebook stage,
// WebAudio page chime, TR/EN botany speech & downloadable 1200x800 Doğa Herbaryumu Hatıra Sayfası (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const HERBARIUM_SCENES_2 = [
  {
    id: 'sunny_botany_desk',
    titleTr: 'Güneşli Doğa Herbaryumu Masası',
    titleEn: 'Sunny Nature Herbarium Desk',
    subtitleTr: 'Yapraklarını seçip açık defterine presle, damganı bas ve 1200×800 herbaryum sayfanı indir!',
  },
  {
    id: 'autumn_leaf_press_corner',
    titleTr: 'Sonbahar Yaprak Presi Köşesi',
    titleEn: 'Autumn Leaf Press Corner',
    subtitleTr: 'Her kurutulmuş yaprak ormandaki bir mevsimin sıcacık hatırasını saklar.',
  },
];

export const BOTANICAL_LEAVES_4 = [
  {
    id: 'maple_leaf',
    nameTr: 'Akçaağaç Yaprağı',
    nameEn: 'Maple Leaf',
    fill: '#E58E65',
    vein: '#A55132',
    noteTr: 'Tarçın rengi akçaağaç yaprağı defterine yıldız gibi yerleşti!',
    noteEn: 'The cinnamon maple leaf pressed onto your page like an autumn star!',
  },
  {
    id: 'oak_leaf',
    nameTr: 'Meşe Yaprağı',
    nameEn: 'Oak Leaf',
    fill: '#D8A85B',
    vein: '#94682A',
    noteTr: 'Dalgalı kenarlı altın meşe yaprağı güçlü ormanların sembolüdür.',
    noteEn: 'The wavy golden oak leaf is a gentle symbol of strong forests.',
  },
  {
    id: 'ginkgo_leaf',
    nameTr: 'Ginkgo Yelpaze Yaprağı',
    nameEn: 'Ginkgo Fan Leaf',
    fill: '#F2D16B',
    vein: '#AE8B2D',
    noteTr: 'Altın yelpaze biçimli ginkgo yaprağı güneş ışığı gibi parlıyor!',
    noteEn: 'The golden fan-shaped ginkgo leaf glows like warm afternoon sun!',
  },
  {
    id: 'fern_leaf',
    nameTr: 'Yeşil Eğrelti Otu',
    nameEn: 'Forest Fern Frond',
    fill: '#89B882',
    vein: '#4A7545',
    noteTr: 'Dantel gibi yeşil eğrelti otu yaprağı herbaryumuna bahar getirdi!',
    noteEn: 'The lacy green fern frond brought fresh spring calm to your book!',
  },
];

export const BOTANICAL_STAMPS_4 = [
  { id: 'autumn_seal', nameTr: 'Sonbahar Mührü', nameEn: 'Autumn Seal', color: '#D97B59' },
  { id: 'daisy_tape', nameTr: 'Papatya Bandı', nameEn: 'Daisy Washi Tape', color: '#F3D37A' },
  { id: 'gold_pinecone', nameTr: 'Altın Kozalak', nameEn: 'Golden Pinecone', color: '#C48F59' },
  { id: 'butterfly_tag', nameTr: 'Kelebek Etiketi', nameEn: 'Butterfly Tag', color: '#9AC5DF' },
];

function drawBotanicalLeaf(leafId, cx, cy, scale = 1, rot = 0) {
  const lf = BOTANICAL_LEAVES_4.find((l) => l.id === leafId) || BOTANICAL_LEAVES_4[0];
  let shape = '';
  if (leafId === 'ginkgo_leaf') {
    shape = `
      <path d="M0,48 L0,16 C-48,4 -56,-34 -34,-50 C-18,-58 -6,-42 0,-30 C6,-42 18,-58 34,-50 C56,-34 48,4 0,16 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="16" x2="-22" y2="-36" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="16" x2="22" y2="-36" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="16" x2="0" y2="-28" stroke="${lf.vein}" stroke-width="2"/>
    `;
  } else if (leafId === 'oak_leaf') {
    shape = `
      <path d="M0,54 L0,36 C-26,34 -36,16 -22,6 C-38,-2 -34,-24 -16,-24 C-22,-42 -8,-58 0,-58 C8,-58 22,-42 16,-24 C34,-24 38,-2 22,6 C36,16 26,34 0,36 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="52" x2="0" y2="-46" stroke="${lf.vein}" stroke-width="2.4"/>
      <line x1="0" y1="12" x2="-18" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="12" x2="18" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
    `;
  } else if (leafId === 'fern_leaf') {
    shape = `
      <line x1="0" y1="54" x2="0" y2="-54" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      ${[-38, -20, -2, 16, 32]
        .map((y, idx) => {
          const w = 14 + (4 - Math.abs(idx - 2)) * 8;
          return `<ellipse cx="-${w * 0.72}" cy="${y}" rx="${w * 0.72}" ry="7.5" fill="${lf.fill}" stroke="${INK}" stroke-width="2.2" transform="rotate(-16 -${w * 0.72} ${y})"/>
            <ellipse cx="${w * 0.72}" cy="${y}" rx="${w * 0.72}" ry="7.5" fill="${lf.fill}" stroke="${INK}" stroke-width="2.2" transform="rotate(16 ${w * 0.72} ${y})"/>`;
        })
        .join('')}
    `;
  } else {
    // maple_leaf
    shape = `
      <path d="M0,56 L0,28 L-34,34 L-24,14 L-50,0 L-22,-10 L-32,-34 L-10,-24 L0,-56 L10,-24 L32,-34 L22,-10 L50,0 L24,14 L34,34 L0,28 Z" fill="${lf.fill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="0" y1="52" x2="0" y2="-42" stroke="${lf.vein}" stroke-width="2.4"/>
      <line x1="0" y1="8" x2="-34" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
      <line x1="0" y1="8" x2="34" y2="-4" stroke="${lf.vein}" stroke-width="2"/>
    `;
  }
  return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})">${shape}</g>`;
}

function drawBotanicalStamp(stampId, cx, cy, scale = 1) {
  const st = BOTANICAL_STAMPS_4.find((s) => s.id === stampId) || BOTANICAL_STAMPS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="0" r="38" fill="${st.color}" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="0" cy="0" r="28" fill="#FFFDF7" stroke="${INK}" stroke-width="2.2" stroke-dasharray="5 4"/>
    <polygon points="0,-16 5,-5 17,-5 7,3 11,15 0,8 -11,15 -7,3 -17,-5 -5,-5" fill="${st.color}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

/**
 * Live 16:9 Pressed Leaf Herbarium Notebook Stage SVG
 * @param {{ pressedLeaves?: string[], stampId?: string, autumnDesk?: boolean, pagesDownloaded?: number }} [opts]
 */
export function renderHerbariumDeskStageSvg(opts = {}) {
  const pressedLeaves =
    Array.isArray(opts.pressedLeaves) && opts.pressedLeaves.length > 0
      ? opts.pressedLeaves.slice(0, 4)
      : ['maple_leaf', 'ginkgo_leaf'];
  const stampId = opts.stampId || 'autumn_seal';
  const autumnDesk = Boolean(opts.autumnDesk);
  const pagesDownloaded = Number(opts.pagesDownloaded || 0);

  const slots = [
    { x: 300, y: 210, rot: -10 },
    { x: 430, y: 344, rot: 8 },
    { x: 602, y: 214, rot: 12 },
    { x: 710, y: 348, rot: -8 },
  ];

  const leafMarkup = pressedLeaves
    .map((lid, idx) => {
      const sl = slots[idx % slots.length];
      return `<g>
        <rect x="${sl.x - 42}" y="${sl.y + 30}" width="84" height="16" rx="5" fill="#F3D999" opacity="0.88" stroke="${INK}" stroke-width="2" transform="rotate(${sl.rot * 0.4} ${sl.x} ${sl.y + 38})"/>
        ${drawBotanicalLeaf(lid, sl.x, sl.y, 1.05, sl.rot)}
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 562" width="1000" height="562" role="img" aria-label="Kuru Yaprak Defteri ve Doğa Herbaryumu">
    <defs>
      ${paperFilterDef('p109_paper')}
      <linearGradient id="p109_desk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${autumnDesk ? '#E9D4B5' : '#EFE3CE'}"/>
        <stop offset="100%" stop-color="${autumnDesk ? '#D9BA92' : '#E2D0B4'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#p109_paper)">
      <rect width="1000" height="562" fill="url(#p109_desk)"/>
      <!-- Open Herbarium Book Cover & Cream Pages -->
      <rect x="134" y="54" width="732" height="444" rx="28" fill="#8C6245" stroke="${INK}" stroke-width="4.2"/>
      <rect x="156" y="72" width="340" height="408" rx="14" fill="#FFFDF6" stroke="${INK}" stroke-width="3.2"/>
      <rect x="504" y="72" width="340" height="408" rx="14" fill="#FFFDF6" stroke="${INK}" stroke-width="3.2"/>
      <line x1="500" y1="72" x2="500" y2="480" stroke="${INK}" stroke-width="3.4"/>
      <!-- Soft Notebook Lines -->
      <line x1="184" y1="430" x2="464" y2="430" stroke="#DDD2C0" stroke-width="2.4"/>
      <line x1="534" y1="430" x2="814" y2="430" stroke="#DDD2C0" stroke-width="2.4"/>
      <!-- Pressed Leaves on Open Pages -->
      ${leafMarkup}
      <!-- Chosen Botanical Stamp -->
      ${drawBotanicalStamp(stampId, 774, 146, 0.96)}
      <!-- Bottom Notebook Label -->
      <rect x="336" y="498" width="328" height="44" rx="14" fill="#FFF9EE" stroke="${INK}" stroke-width="3"/>
      <text x="500" y="526" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="800" fill="${INK}">${pressedLeaves.length}/4 YAPRAK · ${pagesDownloaded} HERBARYUM SAYFASI</text>
    </g>
  </svg>`;
}

/**
 * @param {string} leafId
 */
export function renderBotanicalLeafCardSvg(leafId) {
  const lf = BOTANICAL_LEAVES_4.find((l) => l.id === leafId) || BOTANICAL_LEAVES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${lf.nameTr}">
    <defs>${paperFilterDef(`p109_lf_${lf.id}_paper`)}</defs>
    <g filter="url(#p109_lf_${lf.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      <circle cx="120" cy="120" r="76" fill="${lf.fill}" opacity="0.22"/>
      ${drawBotanicalLeaf(lf.id, 120, 122, 1.32, 0)}
    </g>
  </svg>`;
}

/**
 * @param {string} stampId
 */
export function renderBotanicalStampCardSvg(stampId) {
  const st = BOTANICAL_STAMPS_4.find((s) => s.id === stampId) || BOTANICAL_STAMPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(`p109_st_${st.id}_paper`)}</defs>
    <g filter="url(#p109_st_${st.id}_paper)">
      <rect x="10" y="10" width="220" height="220" rx="34" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
      ${drawBotanicalStamp(st.id, 120, 120, 1.65)}
    </g>
  </svg>`;
}

/**
 * Personalized 1200x800 Doğa Herbaryumu Hatıra Sayfası (.svg)
 * @param {{ childName?: string, pressedLeaves?: string[], stampId?: string, totalStars?: number, dateLabel?: string }} [opts]
 */
export function buildHerbariumPageSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Doğa Kâşifi').trim());
  const leaves =
    Array.isArray(opts.pressedLeaves) && opts.pressedLeaves.length > 0
      ? opts.pressedLeaves.slice(0, 4)
      : ['maple_leaf', 'oak_leaf', 'ginkgo_leaf', 'fern_leaf'];
  const stamp = BOTANICAL_STAMPS_4.find((s) => s.id === opts.stampId) || BOTANICAL_STAMPS_4[0];
  const totalStars = Number(opts.totalStars || 10);
  const dateLabel = escapeXml(opts.dateLabel || new Date().toLocaleDateString('tr-TR'));

  const leafSlots = [240, 480, 720, 960];
  const leafCards = leaves
    .map((lid, idx) => {
      const lf = BOTANICAL_LEAVES_4.find((l) => l.id === lid) || BOTANICAL_LEAVES_4[0];
      const cx = leafSlots[idx % leafSlots.length];
      return `<g>
        <rect x="${cx - 94}" y="308" width="188" height="244" rx="24" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2"/>
        ${drawBotanicalLeaf(lf.id, cx, 412, 1.15, idx % 2 === 0 ? -6 : 6)}
        <text x="${cx}" y="528" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="16" font-weight="800" fill="${INK}">${escapeXml(lf.nameTr)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Doğa Herbaryumu Hatıra Sayfası">
    <defs>
      ${paperFilterDef('p109_page_paper')}
      <linearGradient id="p109_page_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F4EAD7"/>
      </linearGradient>
    </defs>
    <g filter="url(#p109_page_paper)">
      <rect width="1200" height="800" fill="url(#p109_page_bg)"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="none" stroke="${INK}" stroke-width="4.8"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="#B68952" stroke-width="2.6" stroke-dasharray="12 8"/>
      <text x="600" y="124" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="21" font-weight="800" fill="#8C6245" letter-spacing="2">BOYA · DUY · SÖYLE · SEZON 2 · ODA 59 · 1.300+ SVG</text>
      <text x="600" y="186" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="46" font-weight="900" fill="${INK}">Doğa Herbaryumu Hatıra Sayfası</text>
      <rect x="320" y="214" width="560" height="62" rx="18" fill="#F6E5C6" stroke="${INK}" stroke-width="3.4"/>
      <text x="600" y="255" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="32" font-weight="900" fill="${INK}">${childName}</text>
      ${leafCards}
      ${drawBotanicalStamp(stamp.id, 1054, 152, 1.18)}
      <text x="600" y="624" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="24" font-weight="800" fill="${INK}">Preslenen Yaprak: ${leaves.length}/4 · Damga: ${escapeXml(stamp.nameTr)}</text>
      <text x="600" y="670" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="20" font-weight="700" fill="#6B584A">Toplam Yıldız: ${totalStars} · Tarih: ${dateLabel}</text>
      <text x="600" y="714" text-anchor="middle" font-family="Nunito, Quicksand, sans-serif" font-size="18" font-weight="700" fill="#8C735F">Doğanın her yaprağı merakla bakan gözlere sakin bir hikâye anlatır.</text>
    </g>
  </svg>`;
}

/**
 * Soft botanical press chime
 * @param {boolean} [soundOn]
 */
export function playHerbariumPressCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || /** @type {any} */ (window).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [493.88, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.1, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    });
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * TR/EN botanical leaf narration
 * @param {string} leafId
 * @param {'tr' | 'en'} [lang]
 * @param {boolean} [soundOn]
 */
export function speakHerbariumLeafLine(leafId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const lf = BOTANICAL_LEAVES_4.find((l) => l.id === leafId) || BOTANICAL_LEAVES_4[0];
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'en' ? lf.noteEn : lf.noteTr);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech errors
  }
}

export function exportPack109Bundle() {
  return {
    packId: 109,
    slug: '109-kuru-yaprak-defteri-ve-doga-herbaryumu-v2',
    titleTr: 'Kuru Yaprak Defteri & Doğa Herbaryumu UI Seti v2',
    assets: [
      { filename: 'scene_01_sunny_botany_desk.svg', svg: renderHerbariumDeskStageSvg({ pressedLeaves: ['maple_leaf', 'oak_leaf', 'ginkgo_leaf'], stampId: 'autumn_seal', autumnDesk: false, pagesDownloaded: 2 }) },
      { filename: 'scene_02_autumn_leaf_press_corner.svg', svg: renderHerbariumDeskStageSvg({ pressedLeaves: ['maple_leaf', 'oak_leaf', 'ginkgo_leaf', 'fern_leaf'], stampId: 'gold_pinecone', autumnDesk: true, pagesDownloaded: 4 }) },
      ...BOTANICAL_LEAVES_4.map((l, i) => ({ filename: `leaf_0${i + 1}_${l.id}.svg`, svg: renderBotanicalLeafCardSvg(l.id) })),
      ...BOTANICAL_STAMPS_4.map((s, i) => ({ filename: `stamp_0${i + 1}_${s.id}.svg`, svg: renderBotanicalStampCardSvg(s.id) })),
    ],
  };
}
