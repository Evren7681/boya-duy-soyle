// Paket 98 — Kurabiye & Sıcak Çay Saati UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 cookie cutter shapes, 4 pastel icings, cozy tea service & WebAudio teacup chime.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const TEA_SCENES_2 = [
  {
    id: 'gingham_tea_table',
    titleTr: 'Pötikareli Kurabiye & Çay Masası',
    titleEn: 'Gingham Cookie & Tea Party Table',
    subtitleTr: 'Kurabiyeni süsle, sıcak çay dök ve orman dostlarınla paylaş!',
  },
  {
    id: 'sunlit_bakery_porch',
    titleTr: 'Güneşli Veranda Çay Saati',
    titleEn: 'Sunlit Porch Afternoon Tea',
    subtitleTr: 'Paylaşılan kurabiyeler ve sıcacık çay kalpleri ısıtır.',
  },
];

export const COOKIE_SHAPES_4 = [
  {
    id: 'star',
    nameTr: 'Yıldız Kurabiye',
    nameEn: 'Star Cookie',
    lineTr: 'Altın yıldız kurabiyen mis gibi kokuyor! Dostlarınla paylaşmak ne güzel!',
    lineEn: 'Your golden star cookie smells yummy! Sharing with friends is wonderful!',
  },
  {
    id: 'bear',
    nameTr: 'Ayıcık Kurabiye',
    nameEn: 'Teddy Bear Cookie',
    lineTr: 'Gülümseyen ayıcık kurabiye çay fincanının yanında çok sevimli görünüyor!',
    lineEn: 'The smiling bear cookie looks adorable beside the warm teacup!',
  },
  {
    id: 'heart',
    nameTr: 'Kalp Kurabiye',
    nameEn: 'Heart Cookie',
    lineTr: 'Sevgi dolu kalp kurabiye için teşekkür ederiz, afiyet olsun!',
    lineEn: 'Thank you for the loving heart cookie, enjoy your cozy tea!',
  },
  {
    id: 'leaf',
    nameTr: 'Yaprak Kurabiye',
    nameEn: 'Forest Leaf Cookie',
    lineTr: 'Orman yaprağı kurabiyen çıtır çıtır oldu, çay saatimiz şenlendi!',
    lineEn: 'Your forest leaf cookie is crispy and makes tea time extra joyful!',
  },
];

export const COOKIE_ICINGS_4 = [
  { id: 'vanilla', nameTr: 'Vanilya Kreması', nameEn: 'Vanilla Frosting', fill: '#FFF7E4', dot: '#E07A5F' },
  { id: 'strawberry', nameTr: 'Çilek Kreması', nameEn: 'Strawberry Pink', fill: '#F4B4B8', dot: '#FFFDF8' },
  { id: 'pistachio', nameTr: 'Fıstık Yeşili', nameEn: 'Pistachio Mint', fill: '#B5DBB2', dot: '#F2CA5E' },
  { id: 'caramel', nameTr: 'Bal Karamel', nameEn: 'Honey Caramel', fill: '#F2CA68', dot: '#FFFDF8' },
];

function drawCookieGlyph(shapeId, icingId, cx, cy, scale = 1) {
  const ic = COOKIE_ICINGS_4.find((i) => i.id === icingId) || COOKIE_ICINGS_4[0];
  let dough = '';
  let frosting = '';
  if (shapeId === 'bear') {
    dough = `<circle cx="-30" cy="-30" r="18" fill="#D59A62" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="30" cy="-30" r="18" fill="#D59A62" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="0" cy="4" r="46" fill="#D59A62" stroke="${INK}" stroke-width="3.8"/>`;
    frosting = `<circle cx="0" cy="4" r="34" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-11" cy="-3" r="3.2" fill="${INK}"/>
      <circle cx="11" cy="-3" r="3.2" fill="${INK}"/>
      <path d="M-7,10 Q0,16 7,10" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (shapeId === 'heart') {
    dough = `<path d="M0,48 C-62,12 -64,-44 -26,-44 C-8,-44 0,-28 0,-22 C0,-28 8,-44 26,-44 C64,-44 62,12 0,48 Z" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<path d="M0,34 C-44,6 -46,-32 -20,-32 C-6,-32 0,-20 0,-15 C0,-20 6,-32 20,-32 C46,-32 44,6 0,34 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-14" cy="-12" r="4" fill="${ic.dot}"/>
      <circle cx="14" cy="-12" r="4" fill="${ic.dot}"/>
      <circle cx="0" cy="6" r="4" fill="${ic.dot}"/>`;
  } else if (shapeId === 'leaf') {
    dough = `<path d="M0,-54 C46,-32 54,20 0,52 C-54,20 -46,-32 0,-54 Z" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<path d="M0,-40 C32,-22 38,14 0,38 C-38,14 -32,-22 0,-40 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4"/>
      <line x1="0" y1="-26" x2="0" y2="26" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="-12" cy="0" r="3.6" fill="${ic.dot}"/>
      <circle cx="12" cy="0" r="3.6" fill="${ic.dot}"/>`;
  } else {
    dough = `<polygon points="0,-58 17,-18 58,-14 26,12 36,54 0,30 -36,54 -26,12 -58,-14 -17,-18" fill="#D59A62" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>`;
    frosting = `<polygon points="0,-42 12,-14 42,-10 18,8 26,38 0,20 -26,38 -18,8 -42,-10 -12,-14" fill="${ic.fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="5" fill="${ic.dot}"/>
      <circle cx="-16" cy="-4" r="3.5" fill="${ic.dot}"/>
      <circle cx="16" cy="-4" r="3.5" fill="${ic.dot}"/>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${dough}${frosting}</g>`;
}

/**
 * @param {{ shapeId?: string, icingId?: string, teaPoured?: boolean, servedCount?: number }} [opts]
 */
export function renderCookieTeaStageSvg(opts = {}) {
  const shape = COOKIE_SHAPES_4.find((s) => s.id === opts.shapeId) || COOKIE_SHAPES_4[0];
  const icing = COOKIE_ICINGS_4.find((i) => i.id === opts.icingId) || COOKIE_ICINGS_4[0];
  const teaPoured = opts.teaPoured !== false;
  const servedCount = typeof opts.servedCount === 'number' ? opts.servedCount : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Kurabiye ve Sıcak Çay Saati Sahnesi">
    <defs>
      ${paperFilterDef('p98_stage_paper')}
    </defs>
    <g filter="url(#p98_stage_paper)">
      <rect width="1280" height="720" fill="#FAF2E4"/>

      <!-- Sunny Window Behind Tea Table -->
      <rect x="460" y="55" width="360" height="230" rx="22" fill="#E4F2FA" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="545" cy="122" r="28" fill="#F6CF65" stroke="${INK}" stroke-width="2.8"/>
      <line x1="640" y1="55" x2="640" y2="285" stroke="${INK}" stroke-width="3.2"/>
      <line x1="460" y1="170" x2="820" y2="170" stroke="${INK}" stroke-width="3.2"/>

      <!-- Bobo Waiting Happily Behind Table -->
      <g transform="translate(260,315)">
        <ellipse cx="0" cy="70" rx="68" ry="60" fill="#D38C5A" stroke="${INK}" stroke-width="3.8"/>
        <circle cx="-40" cy="-34" r="18" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="40" cy="-34" r="18" fill="#D38C5A" stroke="${INK}" stroke-width="3.6"/>
        <circle cx="0" cy="-6" r="50" fill="#D38C5A" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="0" cy="8" rx="22" ry="16" fill="#F8E7CF"/>
        <circle cx="-16" cy="-14" r="4.5" fill="${INK}"/>
        <circle cx="16" cy="-14" r="4.5" fill="${INK}"/>
        <circle cx="0" cy="2" r="5" fill="${INK}"/>
        <path d="M-9,13 Q0,21 9,13" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Warm Gingham Tea Table -->
      <rect x="0" y="385" width="1280" height="335" fill="#F5DFC6" stroke="${INK}" stroke-width="4"/>
      <g opacity="0.22" fill="#D97B66">
        <rect x="0" y="425" width="1280" height="36"/>
        <rect x="0" y="515" width="1280" height="36"/>
        <rect x="0" y="605" width="1280" height="36"/>
        <rect x="110" y="385" width="44" height="335"/>
        <rect x="330" y="385" width="44" height="335"/>
        <rect x="550" y="385" width="44" height="335"/>
        <rect x="770" y="385" width="44" height="335"/>
        <rect x="990" y="385" width="44" height="335"/>
      </g>

      <!-- Ceramic Teapot -->
      <g transform="translate(275,525)">
        <path d="M-80,10 C-115,0 -115,-45 -72,-35" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
        <path d="M-80,10 C-115,0 -115,-45 -72,-35" fill="none" stroke="#85B6D4" stroke-width="4" stroke-linecap="round"/>
        <path d="M68,-12 Q115,-34 118,-56" fill="none" stroke="#85B6D4" stroke-width="18" stroke-linecap="round"/>
        <path d="M68,-12 Q115,-34 118,-56" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="0" cy="14" rx="76" ry="64" fill="#85B6D4" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="0" cy="-46" rx="44" ry="14" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="-64" r="11" fill="#F2CA5E" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="14" r="22" fill="#FFFDF8" stroke="${INK}" stroke-width="2.6"/>
        <path d="M-9,14 Q0,24 9,14" fill="none" stroke="#E07A5F" stroke-width="3.2" stroke-linecap="round"/>
      </g>

      <!-- Center Cookie Plate -->
      <g transform="translate(650,555)">
        <ellipse cx="0" cy="24" rx="185" ry="68" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="0" cy="20" rx="146" ry="48" fill="none" stroke="#E6D8C5" stroke-width="3" stroke-dasharray="8 6"/>
        ${drawCookieGlyph(shape.id, icing.id, -58, 6, 0.92)}
        ${drawCookieGlyph(shape.id, icing.id, 62, 12, 0.98)}
      </g>

      <!-- Warm Teacup & Gentle Steam -->
      <g transform="translate(1015,545)">
        <ellipse cx="0" cy="54" rx="88" ry="26" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
        <path d="M52,-14 C88,-14 88,30 48,30" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <path d="M52,-14 C88,-14 88,30 48,30" fill="none" stroke="#F4B4B8" stroke-width="4" stroke-linecap="round"/>
        <path d="M-56,-26 L56,-26 L44,44 C38,56 -38,56 -44,44 Z" fill="#F4B4B8" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-26" rx="56" ry="14" fill="${teaPoured ? '#D49A54' : '#FFFDF8'}" stroke="${INK}" stroke-width="3.4"/>
        ${teaPoured ? `<path d="M-18,-56 Q-26,-78 -12,-96 M14,-54 Q24,-78 10,-98" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` : ''}
      </g>

      <!-- Cozy Menu Plaque -->
      <g transform="translate(925,44)">
        <rect x="0" y="0" width="315" height="86" rx="20" fill="#FFFDF7" stroke="${INK}" stroke-width="3.4"/>
        <text x="158" y="36" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${shape.nameTr}</text>
        <text x="158" y="64" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${icing.nameTr} · İkram ${servedCount}</text>
      </g>
    </g>
  </svg>`;
}

export function renderCookieTeaSceneSvg(sceneId) {
  if (sceneId === 'sunlit_bakery_porch') {
    return renderCookieTeaStageSvg({
      shapeId: 'heart',
      icingId: 'strawberry',
      teaPoured: true,
      servedCount: 4,
    });
  }
  return renderCookieTeaStageSvg({
    shapeId: 'star',
    icingId: 'vanilla',
    teaPoured: true,
    servedCount: 1,
  });
}

export function renderCookieShapeSvg(shapeId, icingId = 'vanilla') {
  const s = COOKIE_SHAPES_4.find((x) => x.id === shapeId) || COOKIE_SHAPES_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${s.nameTr}">
    <defs>${paperFilterDef(`p98_c_${s.id}_paper`)}</defs>
    <g filter="url(#p98_c_${s.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FDF3E5" stroke="${INK}" stroke-width="3.6"/>
      ${drawCookieGlyph(s.id, icingId, 110, 112, 1.18)}
    </g>
  </svg>`;
}

export function renderIcingSwirlSvg(icingId) {
  const ic = COOKIE_ICINGS_4.find((i) => i.id === icingId) || COOKIE_ICINGS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${ic.nameTr}">
    <defs>${paperFilterDef(`p98_ic_${ic.id}_paper`)}</defs>
    <g filter="url(#p98_ic_${ic.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#FAF4E8" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="110" cy="140" rx="64" ry="28" fill="${ic.fill}" stroke="${INK}" stroke-width="3.6"/>
      <ellipse cx="110" cy="112" rx="48" ry="22" fill="${ic.fill}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M84,96 Q110,44 136,96 Z" fill="${ic.fill}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <circle cx="90" cy="134" r="5" fill="${ic.dot}"/>
      <circle cx="132" cy="130" r="5" fill="${ic.dot}"/>
      <circle cx="110" cy="108" r="5" fill="${ic.dot}"/>
    </g>
  </svg>`;
}

export function playTeacupChimeCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = ctx.currentTime + i * 0.11;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.095, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // WebAudio unavailable
  }
}

export function speakCookieTeaLine(shapeId, icingId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const s = COOKIE_SHAPES_4.find((x) => x.id === shapeId) || COOKIE_SHAPES_4[0];
  const ic = COOKIE_ICINGS_4.find((x) => x.id === icingId) || COOKIE_ICINGS_4[0];
  const text = lang === 'en' ? `${ic.nameEn}! ${s.lineEn}` : `${ic.nameTr}! ${s.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.92;
    utter.pitch = 1.08;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllCookieTeaSvgs() {
  const items = [];
  for (const s of TEA_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderCookieTeaSceneSvg(s.id),
    });
  }
  for (const c of COOKIE_SHAPES_4) {
    items.push({
      filename: `cookie_${c.id}.svg`,
      category: 'cookie_shape',
      label: c.nameTr,
      svg: renderCookieShapeSvg(c.id, 'vanilla'),
    });
  }
  for (const ic of COOKIE_ICINGS_4) {
    items.push({
      filename: `icing_${ic.id}.svg`,
      category: 'icing',
      label: ic.nameTr,
      svg: renderIcingSwirlSvg(ic.id),
    });
  }
  return items;
}
