// Paket 95 — Gökkuşağı Uçurtma Atölyesi & Bulut Tepesi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 kite shapes, 4 tail ribbons, 3 sky altitude tiers & WebAudio wind harp.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const KITE_SCENES_2 = [
  {
    id: 'daisy_kite_hill',
    titleTr: 'Papatyalı Uçurtma Tepesi',
    titleEn: 'Daisy Kite Meadow Hill',
    subtitleTr: 'Uçurtmanı seç, kurdeleleri bağla ve bulutların üstüne yükselt!',
  },
  {
    id: 'cotton_cloud_ridge',
    titleTr: 'Pamuk Bulutlu Gökkuşağı Tepesi',
    titleEn: 'Cotton Cloud Rainbow Ridge',
    subtitleTr: 'Tatlı esintiyle gökyüzünde neşeyle süzülen renkli uçurtmalar.',
  },
];

export const KITE_SHAPES_4 = [
  {
    id: 'diamond',
    nameTr: 'Elmas Uçurtma',
    nameEn: 'Diamond Kite',
    fill: '#E5B44B',
    accent: '#E07A5F',
    lineTr: 'Elmas uçurtma rüzgârı yakaladı, kurdeleleri gökyüzünde dans ediyor!',
    lineEn: 'The diamond kite caught the breeze and its ribbons dance in the sky!',
  },
  {
    id: 'butterfly',
    nameTr: 'Kelebek Uçurtma',
    nameEn: 'Butterfly Kite',
    fill: '#8ABCE0',
    accent: '#F2CA5E',
    lineTr: 'Kelebek uçurtma pembe ve mavi kanatlarıyla pamuk bulutlara selam veriyor!',
    lineEn: 'The butterfly kite waves to the cotton clouds with soft blue wings!',
  },
  {
    id: 'fish',
    nameTr: 'Balık Uçurtma',
    nameEn: 'Sky Fish Kite',
    fill: '#E08253',
    accent: '#79AD83',
    lineTr: 'Gökyüzü balığı bulut denizinde usulca yüzüp kuyruğunu sallıyor!',
    lineEn: 'The sky fish swims gently across the sea of clouds waving its tail!',
  },
  {
    id: 'star',
    nameTr: 'Yıldız Uçurtma',
    nameEn: 'Star Kite',
    fill: '#F2CA5E',
    accent: '#9C88C4',
    lineTr: 'Altın yıldız uçurtma gökkuşağının tam üstünde ışıl ışıl süzülüyor!',
    lineEn: 'The golden star kite glides brightly right above the rainbow!',
  },
];

export const KITE_RIBBONS_4 = [
  { id: 'ribbon_coral', nameTr: 'Mercan Kurdele', nameEn: 'Coral Ribbon', color: '#E07A5F' },
  { id: 'ribbon_gold', nameTr: 'Güneş Kurdele', nameEn: 'Sun Gold Ribbon', color: '#F2CA5E' },
  { id: 'ribbon_mint', nameTr: 'Nane Kurdele', nameEn: 'Mint Ribbon', color: '#79AD83' },
  { id: 'ribbon_sky', nameTr: 'Gökyüzü Kurdele', nameEn: 'Sky Blue Ribbon', color: '#6FA6CE' },
];

export const KITE_ALTITUDES_3 = [
  { level: 1, nameTr: 'Çayır Üstü', nameEn: 'Over the Meadow', kiteX: 540, kiteY: 360, scale: 0.94 },
  { level: 2, nameTr: 'Pamuk Bulutlar', nameEn: 'Cotton Clouds', kiteX: 675, kiteY: 235, scale: 1.0 },
  { level: 3, nameTr: 'Gökkuşağı Tepesi', nameEn: 'Rainbow Crest', kiteX: 810, kiteY: 138, scale: 1.06 },
];

function drawKiteBody(shapeId, cx, cy, scale = 1) {
  const shape = KITE_SHAPES_4.find((s) => s.id === shapeId) || KITE_SHAPES_4[0];
  if (shape.id === 'butterfly') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <ellipse cx="-32" cy="-16" rx="34" ry="26" fill="${shape.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="32" cy="-16" rx="34" ry="26" fill="${shape.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="-24" cy="20" rx="24" ry="20" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="24" cy="20" rx="24" ry="20" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="-32" cy="-18" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="32" cy="-18" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <rect x="-7" y="-34" width="14" height="68" rx="7" fill="${INK}"/>
    </g>`;
  }
  if (shape.id === 'fish') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-44,4 -74,-22 -64,4 -74,28" fill="${shape.accent}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <ellipse cx="2" cy="4" rx="52" ry="32" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8"/>
      <path d="M-12,-24 Q6,4 -12,32" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      <path d="M12,-24 Q28,4 12,32" fill="none" stroke="${shape.accent}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="30" cy="-4" r="5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="31" cy="-4" r="2.2" fill="${INK}"/>
      <path d="M36,10 Q42,16 48,10" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    </g>`;
  }
  if (shape.id === 'star') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="0,-58 17,-18 60,-14 26,12 37,54 0,30 -37,54 -26,12 -60,-14 -17,-18" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="18" fill="${shape.accent}" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-6" cy="-3" r="2.6" fill="#FFFDF8"/>
      <circle cx="6" cy="-3" r="2.6" fill="#FFFDF8"/>
      <path d="M-5,5 Q0,10 5,5" fill="none" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <polygon points="0,-60 48,-6 0,62 -48,-6" fill="${shape.fill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
    <polygon points="0,-60 48,-6 0,-6" fill="${shape.accent}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="0,62 -48,-6 0,-6" fill="#6FA6CE" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="0" y1="-60" x2="0" y2="62" stroke="${INK}" stroke-width="3.2"/>
    <line x1="-48" y1="-6" x2="48" y2="-6" stroke="${INK}" stroke-width="3.2"/>
  </g>`;
}

/**
 * @param {{ shapeId?: string, ribbonCount?: number, altitudeLevel?: number, breezyMode?: boolean, flightsCount?: number }} [opts]
 */
export function renderKiteHillStageSvg(opts = {}) {
  const shape = KITE_SHAPES_4.find((s) => s.id === opts.shapeId) || KITE_SHAPES_4[0];
  const ribbonCount = Math.max(1, Math.min(4, typeof opts.ribbonCount === 'number' ? opts.ribbonCount : 3));
  const altitudeLevel = Math.max(1, Math.min(3, typeof opts.altitudeLevel === 'number' ? opts.altitudeLevel : 2));
  const alt = KITE_ALTITUDES_3[altitudeLevel - 1] || KITE_ALTITUDES_3[1];
  const breezy = Boolean(opts.breezyMode);

  const tailNodes = KITE_RIBBONS_4.slice(0, ribbonCount)
    .map((rib, idx) => {
      const tx = alt.kiteX - 38 - idx * 34;
      const ty = alt.kiteY + 62 + idx * 24 + (idx % 2 === 0 ? 8 : -8);
      return `<g transform="translate(${tx},${ty}) rotate(${breezy ? -18 : -8})">
        <polygon points="-14,-8 0,0 -14,8" fill="${rib.color}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="14,-8 0,0 14,8" fill="${rib.color}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="4" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Gökkuşağı Uçurtma Tepesi Sahnesi">
    <defs>
      ${paperFilterDef('p95_stage_paper')}
      <linearGradient id="p95_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#9BCBE8"/>
        <stop offset="68%" stop-color="#E7F4FB"/>
        <stop offset="100%" stop-color="#FFF7E6"/>
      </linearGradient>
    </defs>
    <g filter="url(#p95_stage_paper)">
      <rect width="1280" height="720" fill="url(#p95_sky)"/>

      <!-- Soft Rainbow Arc -->
      <g fill="none" stroke-linecap="round" opacity="${altitudeLevel === 3 ? 0.92 : 0.65}">
        <path d="M520,510 A360,360 0 0,1 1240,510" stroke="#E07A5F" stroke-width="18"/>
        <path d="M538,510 A342,342 0 0,1 1222,510" stroke="#F2CA5E" stroke-width="18"/>
        <path d="M556,510 A324,324 0 0,1 1204,510" stroke="#79AD83" stroke-width="18"/>
        <path d="M574,510 A306,306 0 0,1 1186,510" stroke="#6FA6CE" stroke-width="16"/>
      </g>

      <!-- Warm Sun & Fluffy Clouds -->
      <circle cx="148" cy="118" r="54" fill="#F6CF65" stroke="${INK}" stroke-width="3.6"/>
      <g fill="#FFFDF8" stroke="${INK}" stroke-width="3.2">
        <path d="M250,185 C250,158 292,148 314,168 C332,144 380,152 384,182 C406,186 406,216 378,218 L266,218 C242,218 238,194 250,185 Z"/>
        <path d="M895,198 C895,172 934,162 956,180 C974,158 1020,166 1024,194 C1044,198 1044,228 1018,230 L910,230 C888,230 884,206 895,198 Z"/>
      </g>

      <!-- Gentle Breeze Swirls -->
      <path d="M360,315 Q430,295 470,320" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="${breezy ? 0.95 : 0.65}"/>
      <path d="M920,300 Q1000,275 1065,295" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="${breezy ? 0.95 : 0.65}"/>

      <!-- Daisy Meadow Hills -->
      <path d="M0,520 Q340,420 710,515 T1280,490 L1280,720 L0,720 Z" fill="#9BC48D" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,580 Q440,510 880,585 T1280,565 L1280,720 L0,720 Z" fill="#7FB176" stroke="${INK}" stroke-width="3.8"/>

      <!-- Daisies -->
      <g>
        <circle cx="150" cy="618" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="150" cy="618" r="4" fill="#F2CA5E"/>
        <circle cx="485" cy="634" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="485" cy="634" r="4" fill="#F2CA5E"/>
        <circle cx="1015" cy="620" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="1015" cy="620" r="4" fill="#F2CA5E"/>
        <circle cx="1145" cy="648" r="10" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/><circle cx="1145" cy="648" r="4" fill="#F2CA5E"/>
      </g>

      <!-- Kite String from Bobo's Wooden Spool to Kite -->
      <path d="M292,512 Q${(292 + alt.kiteX) / 2 - 40},${(512 + alt.kiteY) / 2 + 55} ${alt.kiteX},${alt.kiteY + 12}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-dasharray="8 6"/>

      <!-- Kite Tail Line & Ribbons -->
      <path d="M${alt.kiteX},${alt.kiteY + 46} Q${alt.kiteX - 85},${alt.kiteY + 95} ${alt.kiteX - 150},${alt.kiteY + 140}" fill="none" stroke="${INK}" stroke-width="3"/>
      ${tailNodes}

      <!-- Active Kite -->
      ${drawKiteBody(shape.id, alt.kiteX, alt.kiteY, alt.scale)}

      <!-- Bobo Holding Wooden Spool -->
      <g transform="translate(245,545)">
        <ellipse cx="0" cy="42" rx="44" ry="40" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="48" rx="26" ry="24" fill="#F8E7CF"/>
        <circle cx="-28" cy="-24" r="13" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="28" cy="-24" r="13" fill="#D38C5A" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-4" r="34" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="-11" cy="-9" r="3.4" fill="${INK}"/>
        <circle cx="11" cy="-9" r="3.4" fill="${INK}"/>
        <path d="M-6,8 Q0,14 6,8" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        <rect x="34" y="-44" width="22" height="34" rx="6" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
      </g>

      <!-- Altitude Tag on Wooden Signpost -->
      <g transform="translate(970,510)">
        <rect x="74" y="64" width="16" height="86" rx="6" fill="#B67D52" stroke="${INK}" stroke-width="3"/>
        <rect x="0" y="0" width="195" height="72" rx="16" fill="#FFFDF6" stroke="${INK}" stroke-width="3.4"/>
        <text x="98" y="30" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${alt.nameTr}</text>
        <text x="98" y="54" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${ribbonCount} Kurdele · İrtifa ${altitudeLevel}/3</text>
      </g>
    </g>
  </svg>`;
}

export function renderKiteSceneSvg(sceneId) {
  if (sceneId === 'cotton_cloud_ridge') {
    return renderKiteHillStageSvg({
      shapeId: 'star',
      ribbonCount: 4,
      altitudeLevel: 3,
      breezyMode: true,
    });
  }
  return renderKiteHillStageSvg({
    shapeId: 'diamond',
    ribbonCount: 3,
    altitudeLevel: 2,
    breezyMode: false,
  });
}

export function renderKiteShapeSvg(shapeId) {
  const shape = KITE_SHAPES_4.find((s) => s.id === shapeId) || KITE_SHAPES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${shape.nameTr}">
    <defs>${paperFilterDef(`p95_k_${shape.id}_paper`)}</defs>
    <g filter="url(#p95_k_${shape.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#EBF5FC" stroke="${INK}" stroke-width="3.6"/>
      ${drawKiteBody(shape.id, 110, 108, 1.08)}
    </g>
  </svg>`;
}

export function renderKiteRibbonSvg(ribbonId) {
  const rib = KITE_RIBBONS_4.find((r) => r.id === ribbonId) || KITE_RIBBONS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${rib.nameTr}">
    <defs>${paperFilterDef(`p95_r_${rib.id}_paper`)}</defs>
    <g filter="url(#p95_r_${rib.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <path d="M40,152 Q105,60 180,92" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="7 5"/>
      <g transform="translate(110,104) rotate(-14)">
        <polygon points="-46,-26 0,0 -46,26" fill="${rib.color}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <polygon points="46,-26 0,0 46,26" fill="${rib.color}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="0" cy="0" r="12" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
      </g>
    </g>
  </svg>`;
}

export function playKiteHarpBreezeCue(altitudeLevel = 2, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const scale =
      altitudeLevel === 3
        ? [523.25, 659.25, 783.99, 1046.5]
        : altitudeLevel === 2
          ? [440, 523.25, 659.25, 783.99]
          : [392, 440, 523.25, 587.33];
    scale.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

export function speakKiteSkyLine(shapeId, altitudeLevel = 2, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const shape = KITE_SHAPES_4.find((s) => s.id === shapeId) || KITE_SHAPES_4[0];
  const alt = KITE_ALTITUDES_3[Math.max(0, Math.min(2, altitudeLevel - 1))];
  const text =
    lang === 'en'
      ? `${alt.nameEn}! ${shape.lineEn}`
      : `${alt.nameTr}! ${shape.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.93;
    utter.pitch = 1.08;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllKiteHillSvgs() {
  const items = [];
  for (const s of KITE_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderKiteSceneSvg(s.id),
    });
  }
  for (const k of KITE_SHAPES_4) {
    items.push({
      filename: `kite_${k.id}.svg`,
      category: 'kite_shape',
      label: k.nameTr,
      svg: renderKiteShapeSvg(k.id),
    });
  }
  for (const r of KITE_RIBBONS_4) {
    items.push({
      filename: `ribbon_${r.id}.svg`,
      category: 'ribbon',
      label: r.nameTr,
      svg: renderKiteRibbonSvg(r.id),
    });
  }
  return items;
}
