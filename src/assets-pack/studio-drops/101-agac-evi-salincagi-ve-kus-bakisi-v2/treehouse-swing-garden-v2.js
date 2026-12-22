// Paket 101 — Ağaç Evi Salıncağı & Kuş Bakışı Bahçe UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 treehouse scenes,
// 4 swing styles, 4 treetop nature sights, 3 swing heights, WebAudio breeze chimes & TR/EN speech.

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

export const SWING_SCENES_2 = [
  {
    id: 'sunny_oak_treehouse',
    titleTr: 'Güneşli Meşe Ağaç Evi Salıncağı',
    titleEn: 'Sunny Oak Treehouse Swing',
    subtitleTr: 'Salıncağını seç, rüzgârla yüksel ve yüksek dallardaki dostlara el salla!',
  },
  {
    id: 'golden_leaf_afternoon',
    titleTr: 'Altın Yapraklı İkindi Salıncağı',
    titleEn: 'Golden Leaf Afternoon Swing',
    subtitleTr: 'Sıcak ikindi güneşinde yaprakların arasından bahçeye kuş bakışı bak!',
  },
];

export const SWING_STYLES_4 = [
  {
    id: 'wood_rope',
    nameTr: 'Ahşap İp Salıncak',
    nameEn: 'Wooden Rope Swing',
    color: '#C98A5B',
    accent: '#E6B64E',
    lineTr: 'Ahşap salıncakla meşe dallarının altında süzülmek ne kadar keyifli!',
    lineEn: 'Gliding under the oak branches on the wooden rope swing feels wonderful!',
  },
  {
    id: 'daisy_wicker',
    nameTr: 'Papatyalı Hasır Koltuk',
    nameEn: 'Daisy Wicker Seat',
    color: '#E9CFA0',
    accent: '#5E9A74',
    lineTr: 'Papatyalı hasır koltuk yumuşacık esintiyle kuşlara kadar çıkıyor!',
    lineEn: 'The daisy wicker seat rises on a gentle breeze right up to the birds!',
  },
  {
    id: 'rainbow_hammock',
    nameTr: 'Gökkuşağı Hamak',
    nameEn: 'Rainbow Hammock',
    color: '#D96B52',
    accent: '#6FA6CE',
    lineTr: 'Renkli gökkuşağı hamak yaprakların arasında usulca sallanıyor!',
    lineEn: 'The pastel rainbow hammock sways gently among the green leaves!',
  },
  {
    id: 'star_tire',
    nameTr: 'Yıldızlı Tekerlek',
    nameEn: 'Starry Garden Swing',
    color: '#6B86B8',
    accent: '#F2C85B',
    lineTr: 'Yıldızlı bahçe salıncağıyla bulutlara doğru neşeyle yükseliyoruz!',
    lineEn: 'Up toward the cotton clouds we soar on the starry garden swing!',
  },
];

export const TREE_SIGHTS_4 = [
  {
    id: 'squirrel_nest',
    nameTr: 'Sincap Yuvası',
    nameEn: 'Squirrel Nest',
    color: '#C87E4F',
    noteTr: 'Pofuduk kuyruklu sincap sana fındık sallıyor!',
    noteEn: 'A fluffy little squirrel waves a hazelnut at you!',
  },
  {
    id: 'kite_cloud',
    nameTr: 'Uçurtma Bulutu',
    nameEn: 'Kite Cloud',
    color: '#73AECF',
    noteTr: 'Pamuk bulutların yanında rengârenk bir uçurtma süzülüyor!',
    noteEn: 'A colorful kite drifts right beside the fluffy clouds!',
  },
  {
    id: 'robin_branch',
    nameTr: 'Kızılgerdan Dalı',
    nameEn: 'Robin Branch',
    color: '#D96B52',
    noteTr: 'Minik kızılgerdan yüksek daldan neşeli bir şarkı söylüyor!',
    noteEn: 'A tiny robin sings a cheerful melody from the high branch!',
  },
  {
    id: 'apple_basket',
    nameTr: 'Elma Sepeti',
    nameEn: 'Apple Basket',
    color: '#5E9A74',
    noteTr: 'Ağaç evinin sepetinde mis kokulu kırmızı elmalar var!',
    noteEn: 'Sweet red apples wait inside the cozy treehouse basket!',
  },
];

export const SWING_HEIGHTS_3 = [
  { level: 1, nameTr: 'Yumuşak Esinti', nameEn: 'Gentle Breeze', angle: -8, liftY: 0 },
  { level: 2, nameTr: 'Yapraklara Kadar', nameEn: 'Up to the Leaves', angle: -20, liftY: -26 },
  { level: 3, nameTr: 'Bulutlara Doğru', nameEn: 'Toward the Clouds', angle: -32, liftY: -54 },
];

function drawSwingSeat(styleId, cx, cy, scale = 1) {
  const st = SWING_STYLES_4.find((x) => x.id === styleId) || SWING_STYLES_4[0];
  if (styleId === 'daisy_wicker') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-46,-26 C-46,32 46,32 46,-26 Z" fill="${st.color}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="-26" y1="-24" x2="-18" y2="16" stroke="${INK}" stroke-width="2.2"/>
      <line x1="0" y1="-24" x2="0" y2="20" stroke="${INK}" stroke-width="2.2"/>
      <line x1="26" y1="-24" x2="18" y2="16" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="-32" cy="-22" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="-32" cy="-22" r="4" fill="#F2C85B"/>
      <circle cx="32" cy="-22" r="9" fill="#FFFDF7" stroke="${INK}" stroke-width="2"/>
      <circle cx="32" cy="-22" r="4" fill="#F2C85B"/>
    </g>`;
  }
  if (styleId === 'rainbow_hammock') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-58,-18 Q0,44 58,-18 L48,8 Q0,48 -48,8 Z" fill="#D96B52" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M-48,-8 Q0,34 48,-8" fill="none" stroke="#F2C85B" stroke-width="9" stroke-linecap="round"/>
      <path d="M-40,2 Q0,36 40,2" fill="none" stroke="#6FA6CE" stroke-width="8" stroke-linecap="round"/>
    </g>`;
  }
  if (styleId === 'star_tire') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="0" cy="0" r="38" fill="${st.color}" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="0" cy="0" r="18" fill="#FAF4E8" stroke="${INK}" stroke-width="3"/>
      <polygon points="0,-32 4,-24 12,-24 6,-19 8,-11 0,-16 -8,-11 -6,-19 -12,-24 -4,-24" fill="${st.accent}" stroke="${INK}" stroke-width="1.6"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-52" y="-12" width="104" height="24" rx="10" fill="${st.color}" stroke="${INK}" stroke-width="3.6"/>
    <circle cx="-36" cy="0" r="5" fill="${st.accent}" stroke="${INK}" stroke-width="2"/>
    <circle cx="36" cy="0" r="5" fill="${st.accent}" stroke="${INK}" stroke-width="2"/>
  </g>`;
}

function drawTreeSight(sightId, cx, cy, scale = 1) {
  if (sightId === 'kite_cloud') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-26" cy="14" r="24" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <circle cx="8" cy="4" r="30" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <circle cx="36" cy="16" r="22" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
      <polygon points="10,-52 34,-26 10,0 -14,-26" fill="#E07A5F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M10,0 Q26,24 44,32" fill="none" stroke="${INK}" stroke-width="2.6"/>
    </g>`;
  }
  if (sightId === 'robin_branch') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-56,28 Q0,18 58,24" fill="none" stroke="#8C5D3C" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="28" ry="22" fill="#7D6252" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="8" cy="6" rx="16" ry="14" fill="#D96B52"/>
      <circle cx="14" cy="-6" r="3.4" fill="${INK}"/>
      <polygon points="26,-4 38,0 26,4" fill="#E6B64E" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (sightId === 'apple_basket') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <circle cx="-18" cy="-14" r="16" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="16" cy="-14" r="16" fill="#E07A5F" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-24" r="16" fill="#D96B52" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-40,-8 L40,-8 L30,36 L-30,36 Z" fill="#D9A76A" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M-32,-8 A32,32 0 0,1 32,-8" fill="none" stroke="${INK}" stroke-width="3.4"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <ellipse cx="0" cy="24" rx="44" ry="18" fill="#B68352" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="-6" cy="-4" r="20" fill="#C87E4F" stroke="${INK}" stroke-width="3.2"/>
    <path d="M-24,14 C-48,-8 -40,-38 -18,-26" fill="#C87E4F" stroke="${INK}" stroke-width="3.2"/>
    <circle cx="2" cy="-8" r="3.2" fill="${INK}"/>
    <circle cx="18" cy="6" r="9" fill="#9E6A45" stroke="${INK}" stroke-width="2.4"/>
  </g>`;
}

/**
 * @param {{ styleId?: string, heightLevel?: number, sightId?: string, pushedCount?: number, afternoon?: boolean }} [opts]
 */
export function renderTreehouseSwingStageSvg(opts = {}) {
  const style = SWING_STYLES_4.find((s) => s.id === opts.styleId) || SWING_STYLES_4[0];
  const height = SWING_HEIGHTS_3.find((h) => h.level === opts.heightLevel) || SWING_HEIGHTS_3[0];
  const sight = TREE_SIGHTS_4.find((s) => s.id === opts.sightId) || TREE_SIGHTS_4[0];
  const pushedCount = typeof opts.pushedCount === 'number' ? opts.pushedCount : 0;
  const afternoon = Boolean(opts.afternoon);

  const skyFill = afternoon ? '#FBEAD1' : '#DDF0FA';
  const sunColor = afternoon ? '#F2B85B' : '#F8DA70';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Ağaç Evi Salıncağı Sahnesi">
    <defs>${paperFilterDef('p101_stage_paper')}</defs>
    <g filter="url(#p101_stage_paper)">
      <rect width="1280" height="720" fill="${skyFill}"/>
      <circle cx="1070" cy="126" r="64" fill="${sunColor}" stroke="${INK}" stroke-width="3.6"/>

      <!-- Soft Rolling Garden Hills -->
      <path d="M0,560 Q320,490 640,545 T1280,520 L1280,720 L0,720 Z" fill="#A9CB9E" stroke="${INK}" stroke-width="3.8"/>
      <path d="M0,620 Q420,575 840,620 T1280,600 L1280,720 L0,720 Z" fill="#8BB883" stroke="${INK}" stroke-width="3.4"/>

      <!-- Great Oak Trunk & High Branch -->
      <path d="M125,720 L155,210 L275,210 L310,720 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2"/>
      <path d="M235,235 Q540,170 860,215 L855,255 Q540,215 245,280 Z" fill="#9E6A45" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"/>

      <!-- Cozy Wooden Treehouse -->
      <g transform="translate(215,180)">
        <rect x="-86" y="-42" width="172" height="114" rx="14" fill="#C98A5B" stroke="${INK}" stroke-width="4"/>
        <polygon points="-108,-38 0,-116 108,-38" fill="#D96B52" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="12" r="28" fill="#FCE283" stroke="${INK}" stroke-width="3.4"/>
        <line x1="-28" y1="12" x2="28" y2="12" stroke="${INK}" stroke-width="2.6"/>
        <line x1="0" y1="-16" x2="0" y2="40" stroke="${INK}" stroke-width="2.6"/>
      </g>

      <!-- Leafy Oak Canopy -->
      <circle cx="155" cy="95" r="88" fill="#6D9F71" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="325" cy="84" r="96" fill="#5E9A74" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="495" cy="98" r="84" fill="#7AB083" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="670" cy="112" r="78" fill="#6D9F71" stroke="${INK}" stroke-width="3.8"/>

      <!-- Pivoting Swing Assembly with Bobo -->
      <g transform="rotate(${height.angle} 615 228)">
        <line x1="572" y1="228" x2="572" y2="${478 + height.liftY}" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>
        <line x1="658" y1="228" x2="658" y2="${478 + height.liftY}" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>

        <!-- Smiling Bobo Riding the Swing -->
        <g transform="translate(615,${425 + height.liftY})">
          <circle cx="-22" cy="-32" r="12" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
          <circle cx="22" cy="-32" r="12" fill="#C98A5B" stroke="${INK}" stroke-width="3"/>
          <ellipse cx="0" cy="24" rx="28" ry="30" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="0" cy="-12" r="28" fill="#C98A5B" stroke="${INK}" stroke-width="3.2"/>
          <ellipse cx="0" cy="-5" rx="13" ry="10" fill="#F6E5CB"/>
          <circle cx="-9" cy="-16" r="3.4" fill="${INK}"/>
          <circle cx="9" cy="-16" r="3.4" fill="${INK}"/>
          <circle cx="0" cy="-8" r="3.8" fill="${INK}"/>
          <path d="M-7,0 Q0,7 7,0" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M-24,14 L-42,6" stroke="#C98A5B" stroke-width="11" stroke-linecap="round"/>
          <path d="M24,14 L42,6" stroke="#C98A5B" stroke-width="11" stroke-linecap="round"/>
        </g>

        ${drawSwingSeat(style.id, 615, 480 + height.liftY, 1.08)}
      </g>

      <!-- Treetop Nature Sight Card Floating on Right -->
      <g transform="translate(960,315)">
        <circle cx="0" cy="0" r="112" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        ${drawTreeSight(sight.id, 0, -6, 1.15)}
        <rect x="-108" y="88" width="216" height="44" rx="14" fill="#FAF2E0" stroke="${INK}" stroke-width="3"/>
        <text x="0" y="116" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">${escapeXml(sight.nameTr)}</text>
      </g>

      <!-- Info Plaque -->
      <g transform="translate(46,590)">
        <rect x="0" y="0" width="380" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(style.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(height.nameTr)} · Sallama ${pushedCount}</text>
      </g>
    </g>
  </svg>`;
}

export function renderSwingSceneSvg(sceneId) {
  if (sceneId === 'golden_leaf_afternoon') {
    return renderTreehouseSwingStageSvg({
      styleId: 'rainbow_hammock',
      heightLevel: 3,
      sightId: 'kite_cloud',
      pushedCount: 3,
      afternoon: true,
    });
  }
  return renderTreehouseSwingStageSvg({
    styleId: 'wood_rope',
    heightLevel: 2,
    sightId: 'squirrel_nest',
    pushedCount: 1,
    afternoon: false,
  });
}

export function renderSwingStyleCardSvg(styleId) {
  const st = SWING_STYLES_4.find((x) => x.id === styleId) || SWING_STYLES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(st.nameTr)}">
    <defs>${paperFilterDef(`p101_st_${st.id}_paper`)}</defs>
    <g filter="url(#p101_st_${st.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <line x1="74" y1="22" x2="74" y2="124" stroke="${INK}" stroke-width="3.6"/>
      <line x1="146" y1="22" x2="146" y2="124" stroke="${INK}" stroke-width="3.6"/>
      ${drawSwingSeat(st.id, 110, 132, 1.15)}
    </g>
  </svg>`;
}

export function renderTreeSightCardSvg(sightId) {
  const sg = TREE_SIGHTS_4.find((x) => x.id === sightId) || TREE_SIGHTS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(sg.nameTr)}">
    <defs>${paperFilterDef(`p101_sg_${sg.id}_paper`)}</defs>
    <g filter="url(#p101_sg_${sg.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#E9F3EC" stroke="${INK}" stroke-width="3.6"/>
      ${drawTreeSight(sg.id, 110, 112, 1.2)}
    </g>
  </svg>`;
}

export function playSwingBreezeCue(heightLevel = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const base = heightLevel === 3 ? 587.33 : heightLevel === 2 ? 523.25 : 440;
    [base, base * 1.25, base * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 900);
  } catch {
    // WebAudio unavailable
  }
}

export function speakTreehouseSwingLine(styleId, heightLevel = 1, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const st = SWING_STYLES_4.find((x) => x.id === styleId) || SWING_STYLES_4[0];
  const h = SWING_HEIGHTS_3.find((x) => x.level === heightLevel) || SWING_HEIGHTS_3[0];
  const text = lang === 'en' ? `${h.nameEn}! ${st.lineEn}` : `${h.nameTr}! ${st.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.06;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllTreehouseSwingSvgs() {
  const items = [];
  for (const s of SWING_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderSwingSceneSvg(s.id),
    });
  }
  for (const st of SWING_STYLES_4) {
    items.push({
      filename: `swing_${st.id}.svg`,
      category: 'swing_style',
      label: st.nameTr,
      svg: renderSwingStyleCardSvg(st.id),
    });
  }
  for (const sg of TREE_SIGHTS_4) {
    items.push({
      filename: `sight_${sg.id}.svg`,
      category: 'treetop_sight',
      label: sg.nameTr,
      svg: renderTreeSightCardSvg(sg.id),
    });
  }
  return items;
}
