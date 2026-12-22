// Paket 88 — Minik Çiftçi Pazarı & Mevsim Meyveleri Sepeti UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 1-4 balance scale counting & polite TR/EN shopping dialogues.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const MARKET_SCENES_2 = [
  {
    id: 'sunny_market_stand',
    titleTr: 'Güneşli Ahşap Pazar Tezgâhı',
    titleEn: 'Sunny Wooden Farmers Stand',
    subtitleTr: 'Mevsim meyvelerini teraziye koy, 1’den 4’e kadar say ve sepeti doldur!',
  },
  {
    id: 'woven_basket_counter',
    titleTr: 'Hasır Sepet & Nezaket Köşesi',
    titleEn: 'Woven Basket & Kindness Counter',
    subtitleTr: 'Her alışveriş güler yüz ve teşekkürle biter.',
  },
];

export const MARKET_PRODUCE_4 = [
  {
    id: 'red_apple',
    nameTr: 'Kırmızı Elma',
    nameEn: 'Crisp Red Apple',
    seasonTr: 'Sonbahar',
    seasonEn: 'Autumn',
    fill: '#D96B52',
    accent: '#76AC82',
    politeTr: 'Günaydın! Taze kırmızı elmalardan sepetime koyabilir miyim? Teşekkürler!',
    politeEn: 'Good morning! May I put fresh red apples in my basket? Thank you!',
  },
  {
    id: 'sunny_strawberry',
    nameTr: 'Güneşli Çilek',
    nameEn: 'Sunny Strawberry',
    seasonTr: 'İlkbahar',
    seasonEn: 'Spring',
    fill: '#E57A73',
    accent: '#6FA374',
    politeTr: 'Merhaba! Mis kokulu çileklerden seçtim, ellerinize sağlık!',
    politeEn: 'Hello! I picked sweet strawberries, thank you so much!',
  },
  {
    id: 'golden_pumpkin',
    nameTr: 'Altın Bal Kabağı',
    nameEn: 'Golden Pumpkin',
    seasonTr: 'Sonbahar',
    seasonEn: 'Autumn',
    fill: '#E39A46',
    accent: '#7D9E63',
    politeTr: 'Ne güzel altın bal kabakları! Ailemle çorba yapacağım, teşekkür ederim!',
    politeEn: 'What lovely golden pumpkins! I will cook soup with my family, thank you!',
  },
  {
    id: 'sweet_carrot',
    nameTr: 'Tatlı Havuç',
    nameEn: 'Sweet Carrot',
    seasonTr: 'Yaz',
    seasonEn: 'Summer',
    fill: '#E88A48',
    accent: '#6AA26C',
    politeTr: 'Çıtır çıtır taze havuçlar için çok teşekkür ederim, iyi günler!',
    politeEn: 'Thank you very much for the crunchy fresh carrots, have a lovely day!',
  },
];

export const MARKET_TOOLS_4 = [
  { id: 'brass_scale', nameTr: 'Pirinç Terazi', nameEn: 'Brass Balance Scale', fill: '#E2B459' },
  { id: 'woven_basket', nameTr: 'Hasır Pazar Sepeti', nameEn: 'Woven Market Basket', fill: '#C99661' },
  { id: 'wood_crate', nameTr: 'Ahşap Meyve Kasası', nameEn: 'Wooden Produce Crate', fill: '#B98454' },
  { id: 'thank_you_ribbon', nameTr: 'Nezaket Kurdelesi', nameEn: 'Kindness Ribbon', fill: '#76AC82' },
];

function drawProduceGlyph(produceId, cx, cy, scale = 1) {
  const s = scale;
  if (produceId === 'red_apple') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M-22,-4 C-26,-24 -6,-30 0,-18 C6,-30 26,-24 22,-4 C20,18 8,26 0,22 C-8,26 -20,18 -22,-4 Z" fill="#D96B52" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M0,-18 C2,-29 8,-33 12,-33" fill="none" stroke="#6E4C36" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M2,-25 C12,-34 22,-30 18,-20 C12,-18 5,-20 2,-25 Z" fill="#76AC82" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="-8" cy="-8" rx="4.5" ry="7.5" fill="#F8D9CC" opacity="0.55" transform="rotate(-18 -8 -8)"/>
      <circle cx="-6" cy="2" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="2" r="2.2" fill="${INK}"/>
      <path d="M-4,8 Q0,13 4,8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  if (produceId === 'sunny_strawberry') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <path d="M-20,-12 C-24,4 -10,25 0,26 C10,25 24,4 20,-12 C16,-22 -16,-22 -20,-12 Z" fill="#E57A73" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-16,-16 L-6,-10 L0,-22 L6,-10 L16,-16 L10,-25 L-10,-25 Z" fill="#6FA374" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="-9" cy="-2" r="1.8" fill="#FCE6B4"/>
      <circle cx="9" cy="-2" r="1.8" fill="#FCE6B4"/>
      <circle cx="0" cy="14" r="1.8" fill="#FCE6B4"/>
      <circle cx="-6" cy="4" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="4" r="2.2" fill="${INK}"/>
      <path d="M-4,10 Q0,14 4,10" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  if (produceId === 'golden_pumpkin') {
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <ellipse cx="-12" cy="4" rx="14" ry="19" fill="#DA8938" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="12" cy="4" rx="14" ry="19" fill="#DA8938" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="0" cy="4" rx="15" ry="21" fill="#E8A24D" stroke="${INK}" stroke-width="3.2"/>
      <path d="M-3,-16 C-3,-26 4,-31 10,-28" fill="none" stroke="#6E7C4B" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="-6" cy="2" r="2.2" fill="${INK}"/>
      <circle cx="6" cy="2" r="2.2" fill="${INK}"/>
      <path d="M-4,9 Q0,13 4,9" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-15,-12 C-16,-20 16,-20 15,-12 L4,24 C2,29 -2,29 -4,24 Z" fill="#E88A48" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M-4,-17 C-12,-28 -18,-28 -12,-33 C-6,-32 -2,-25 0,-18 C2,-26 8,-33 14,-31 C16,-25 8,-22 4,-17 Z" fill="#6AA26C" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="-8" y1="-4" x2="-2" y2="-4" stroke="#B55F2A" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="2" y1="8" x2="7" y2="8" stroke="#B55F2A" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="-5" cy="-1" r="2.1" fill="${INK}"/>
    <circle cx="5" cy="-1" r="2.1" fill="${INK}"/>
    <path d="M-3,5 Q0,9 3,5" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  </g>`;
}

export function renderMarketProduceSvg(produceId) {
  const item = MARKET_PRODUCE_4.find((p) => p.id === produceId) || MARKET_PRODUCE_4[0];
  const fid = `p88_prod_${item.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${item.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F2E7D3"/>
      ${drawProduceGlyph(item.id, 110, 114, 1.85)}
    </g>
  </svg>`;
}

export function renderMarketToolSvg(toolId) {
  const tool = MARKET_TOOLS_4.find((t) => t.id === toolId) || MARKET_TOOLS_4[0];
  const fid = `p88_tool_${tool.id}_paper`;
  let body = '';
  if (tool.id === 'brass_scale') {
    body = `
      <rect x="74" y="156" width="72" height="16" rx="8" fill="#C48F47" stroke="${INK}" stroke-width="3.5"/>
      <line x1="110" y1="74" x2="110" y2="156" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <line x1="56" y1="82" x2="164" y2="82" stroke="#D9A84F" stroke-width="7" stroke-linecap="round"/>
      <line x1="56" y1="82" x2="164" y2="82" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110" cy="82" r="9" fill="#EED08B" stroke="${INK}" stroke-width="3"/>
      <line x1="62" y1="82" x2="52" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <line x1="62" y1="82" x2="74" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <path d="M44,122 Q63,138 82,122 Z" fill="#E2B459" stroke="${INK}" stroke-width="3"/>
      <line x1="158" y1="82" x2="146" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <line x1="158" y1="82" x2="170" y2="122" stroke="${INK}" stroke-width="2.6"/>
      <path d="M138,122 Q157,138 176,122 Z" fill="#E2B459" stroke="${INK}" stroke-width="3"/>`;
  } else if (tool.id === 'woven_basket') {
    body = `
      <path d="M68,104 C68,54 152,54 152,104" fill="none" stroke="#9D6B3B" stroke-width="8" stroke-linecap="round"/>
      <path d="M68,104 C68,54 152,54 152,104" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M46,104 L174,104 L158,168 C156,174 64,174 62,168 Z" fill="#D4A16B" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <line x1="54" y1="126" x2="166" y2="126" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="58" y1="148" x2="162" y2="148" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="84" y1="104" x2="90" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="110" y1="104" x2="110" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>
      <line x1="136" y1="104" x2="130" y2="170" stroke="${INK}" stroke-width="2.6" opacity="0.65"/>`;
  } else if (tool.id === 'wood_crate') {
    body = `
      <rect x="48" y="88" width="124" height="84" rx="12" fill="#C99664" stroke="${INK}" stroke-width="3.8"/>
      <line x1="48" y1="116" x2="172" y2="116" stroke="${INK}" stroke-width="3"/>
      <line x1="48" y1="144" x2="172" y2="144" stroke="${INK}" stroke-width="3"/>
      <rect x="64" y="88" width="16" height="84" fill="#B17D4D" stroke="${INK}" stroke-width="3"/>
      <rect x="140" y="88" width="16" height="84" fill="#B17D4D" stroke="${INK}" stroke-width="3"/>`;
  } else {
    body = `
      <circle cx="110" cy="96" r="42" fill="#76AC82" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="110" cy="96" r="30" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6"/>
      <path d="M90,134 L78,178 L104,164 L110,178" fill="#E39A46" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M130,134 L142,178 L116,164 L110,178" fill="#E39A46" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M110,76 L116,89 L130,91 L120,100 L122,114 L110,107 L98,114 L100,100 L90,91 L104,89 Z" fill="#F2C85B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${tool.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="112" r="68" fill="#F2E7D3"/>
      ${body}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Farmers Market stage with working balance scale & basket.
 * @param {{ selectedProduceId?: string, scaleCount?: number, basketItems?: string[], basketPacked?: boolean, sceneId?: string }} [opts]
 */
export function renderFarmersMarketStageSvg(opts = {}) {
  const {
    selectedProduceId = 'red_apple',
    scaleCount = 2,
    basketItems = ['red_apple', 'sunny_strawberry'],
    basketPacked = false,
    sceneId = 'sunny_market_stand',
  } = opts;
  const fid = `p88_stage_${sceneId}_paper`;
  const count = Math.max(0, Math.min(4, Number(scaleCount) || 0));
  const tiltDeg = count === 0 ? 0 : Math.min(12, count * 3);
  const leftDropY = count * 5.5;
  const rightLiftY = -count * 4.5;

  const scaleProduceMarkup = Array.from({ length: count })
    .map((_, idx) => {
      const dx = (idx - (count - 1) / 2) * 32;
      const dy = idx % 2 === 0 ? -4 : -14;
      return drawProduceGlyph(selectedProduceId, 312 + dx, 316 + leftDropY + dy, 0.72);
    })
    .join('');

  const basketMarkup = (basketItems || [])
    .slice(0, 6)
    .map((pid, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      return drawProduceGlyph(pid, 718 + (col - 1) * 34, 344 - row * 18, 0.66);
    })
    .join('');

  const warmBg = sceneId === 'woven_basket_counter' ? '#F7EAD7' : '#EAF4F7';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Minik Çiftçi Pazarı Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p88_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${warmBg}"/>
        <stop offset="100%" stop-color="#FDF7EB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p88_sky)"/>
      <!-- Soft Sun & Meadow Hills -->
      <circle cx="840" cy="86" r="46" fill="#F9DB83" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,360 Q240,295 490,348 T960,335 L960,540 L0,540 Z" fill="#C7DFB2" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0,410 Q320,378 640,408 T960,398 L960,540 L0,540 Z" fill="#A9CB93" stroke="${INK}" stroke-width="3.2"/>

      <!-- Wooden Stand Pillars -->
      <rect x="112" y="132" width="24" height="270" rx="6" fill="#B98454" stroke="${INK}" stroke-width="3.5"/>
      <rect x="824" y="132" width="24" height="270" rx="6" fill="#B98454" stroke="${INK}" stroke-width="3.5"/>

      <!-- Striped Market Awning -->
      <g>
        <path d="M78,136 L112,68 L848,68 L882,136 Z" fill="#FAF2E4" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M168,68 L152,136 L232,136 L242,68 Z" fill="#D96B52" opacity="0.88"/>
        <path d="M322,68 L314,136 L394,136 L398,68 Z" fill="#76AC82" opacity="0.88"/>
        <path d="M478,68 L478,136 L558,136 L554,68 Z" fill="#D96B52" opacity="0.88"/>
        <path d="M634,68 L642,136 L722,136 L712,68 Z" fill="#76AC82" opacity="0.88"/>
        <path d="M786,68 L802,136 L882,136 L848,68 Z" fill="#E39A46" opacity="0.85"/>
        <path d="M78,136 Q118,162 158,136 Q198,162 238,136 Q278,162 318,136 Q358,162 398,136 Q438,162 478,136 Q518,162 558,136 Q598,162 638,136 Q678,162 718,136 Q758,162 798,136 Q840,162 882,136" fill="#FAF2E4" stroke="${INK}" stroke-width="3.6"/>
      </g>

      <!-- Wooden Counter Table -->
      <rect x="86" y="388" width="788" height="32" rx="10" fill="#D29E6B" stroke="${INK}" stroke-width="3.8"/>
      <rect x="108" y="420" width="744" height="106" rx="10" fill="#BC8755" stroke="${INK}" stroke-width="3.8"/>
      <line x1="108" y1="456" x2="852" y2="456" stroke="${INK}" stroke-width="2.6" opacity="0.45"/>
      <line x1="108" y1="490" x2="852" y2="490" stroke="${INK}" stroke-width="2.6" opacity="0.45"/>

      <!-- Produce Crates Under Display -->
      <g transform="translate(152, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('red_apple', 36, 36, 0.56)}
        ${drawProduceGlyph('red_apple', 88, 36, 0.56)}
      </g>
      <g transform="translate(302, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('sunny_strawberry', 36, 36, 0.56)}
        ${drawProduceGlyph('sunny_strawberry', 88, 36, 0.56)}
      </g>
      <g transform="translate(452, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('golden_pumpkin', 36, 36, 0.54)}
        ${drawProduceGlyph('golden_pumpkin', 88, 36, 0.54)}
      </g>
      <g transform="translate(602, 434)">
        <rect x="0" y="0" width="124" height="70" rx="12" fill="#EEDCC0" stroke="${INK}" stroke-width="3"/>
        ${drawProduceGlyph('sweet_carrot', 36, 36, 0.56)}
        ${drawProduceGlyph('sweet_carrot', 88, 36, 0.56)}
      </g>

      <!-- Brass Balance Scale on Left Counter -->
      <g>
        <rect x="336" y="366" width="112" height="22" rx="10" fill="#C99242" stroke="${INK}" stroke-width="3.5"/>
        <line x1="392" y1="226" x2="392" y2="366" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="392" cy="224" r="14" fill="#F2CE74" stroke="${INK}" stroke-width="3.4"/>
        <!-- Tilting Beam -->
        <g transform="rotate(${-tiltDeg} 392 240)">
          <line x1="296" y1="240" x2="488" y2="240" stroke="#E2B459" stroke-width="10" stroke-linecap="round"/>
          <line x1="296" y1="240" x2="488" y2="240" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        </g>
        <!-- Left Pan with Produce -->
        <line x1="312" y1="${244 + leftDropY * 0.4}" x2="268" y2="${326 + leftDropY}" stroke="${INK}" stroke-width="2.6"/>
        <line x1="312" y1="${244 + leftDropY * 0.4}" x2="356" y2="${326 + leftDropY}" stroke="${INK}" stroke-width="2.6"/>
        ${scaleProduceMarkup}
        <path d="M254,${324 + leftDropY} Q312,${352 + leftDropY} 370,${324 + leftDropY} Z" fill="#E5B75B" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Right Counterweight Pan -->
        <line x1="472" y1="${238 + rightLiftY * 0.4}" x2="438" y2="${314 + rightLiftY}" stroke="${INK}" stroke-width="2.6"/>
        <line x1="472" y1="${238 + rightLiftY * 0.4}" x2="506" y2="${314 + rightLiftY}" stroke="${INK}" stroke-width="2.6"/>
        <rect x="456" y="${294 + rightLiftY}" width="32" height="22" rx="6" fill="#8C6D4D" stroke="${INK}" stroke-width="2.8"/>
        <path d="M430,${314 + rightLiftY} Q472,${338 + rightLiftY} 514,${314 + rightLiftY} Z" fill="#E5B75B" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Scale Count Chalkboard -->
        <rect x="148" y="210" width="84" height="66" rx="14" fill="#46584D" stroke="${INK}" stroke-width="3.4"/>
        <text x="190" y="253" text-anchor="middle" font-size="34" font-weight="800" fill="#FAF4E8" font-family="ui-rounded, system-ui, sans-serif">${count}/4</text>
      </g>

      <!-- Bobo Friendly Market Keeper Behind Counter -->
      <g transform="translate(572, 266)">
        <ellipse cx="0" cy="72" rx="46" ry="52" fill="#E8C299" stroke="${INK}" stroke-width="3.6"/>
        <path d="M-38,66 L38,66 L44,122 L-44,122 Z" fill="#76AC82" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="-30" cy="-28" r="14" fill="#D5A679" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="30" cy="-28" r="14" fill="#D5A679" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="0" cy="0" r="40" fill="#E8C299" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="0" cy="10" rx="18" ry="13" fill="#FAF1E2"/>
        <circle cx="-13" cy="-5" r="4" fill="${INK}"/>
        <circle cx="13" cy="-5" r="4" fill="${INK}"/>
        <ellipse cx="0" cy="6" rx="5.5" ry="4" fill="${INK}"/>
        <path d="M-8,15 Q0,22 8,15" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- Straw Market Hat -->
        <ellipse cx="0" cy="-32" rx="46" ry="11" fill="#F2CE74" stroke="${INK}" stroke-width="3.2"/>
        <path d="M-24,-34 C-24,-58 24,-58 24,-34 Z" fill="#E6B956" stroke="${INK}" stroke-width="3.2"/>
      </g>

      <!-- Woven Market Basket on Right Counter -->
      <g>
        <path d="M666,336 C666,264 770,264 770,336" fill="none" stroke="#9D6B3B" stroke-width="10" stroke-linecap="round"/>
        <path d="M666,336 C666,264 770,264 770,336" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
        ${basketMarkup}
        <path d="M640,334 L796,334 L778,392 L658,392 Z" fill="#D4A16B" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <line x1="648" y1="354" x2="788" y2="354" stroke="${INK}" stroke-width="2.4" opacity="0.6"/>
        <line x1="654" y1="374" x2="782" y2="374" stroke="${INK}" stroke-width="2.4" opacity="0.6"/>
        ${basketPacked ? `<g transform="translate(718, 250)">
          <circle cx="0" cy="0" r="22" fill="#F9DB83" stroke="${INK}" stroke-width="3"/>
          <path d="M0,-12 L3.8,-3.5 L13,-2.5 L6,3.8 L8,13 L0,8.2 L-8,13 L-6,3.8 L-13,-2.5 L-3.8,-3.5 Z" fill="#D96B52" stroke="${INK}" stroke-width="2"/>
        </g>` : ''}
      </g>
    </g>
  </svg>`;
}

export function renderMarketSceneSvg(sceneId) {
  if (sceneId === 'woven_basket_counter') {
    return renderFarmersMarketStageSvg({
      sceneId: 'woven_basket_counter',
      selectedProduceId: 'sunny_strawberry',
      scaleCount: 4,
      basketItems: ['red_apple', 'sunny_strawberry', 'golden_pumpkin', 'sweet_carrot'],
      basketPacked: true,
    });
  }
  return renderFarmersMarketStageSvg({
    sceneId: 'sunny_market_stand',
    selectedProduceId: 'red_apple',
    scaleCount: 2,
    basketItems: ['red_apple', 'sweet_carrot'],
    basketPacked: false,
  });
}

export function playScaleCountCue(count = 1, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392.0, 440.0, 523.25, 587.33];
    const freq = notes[Math.max(0, Math.min(3, (count || 1) - 1))];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playBasketPackCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + i * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.34);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakMarketDialogue(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function exportAllPack88Svgs() {
  const out = {};
  for (const sc of MARKET_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMarketSceneSvg(sc.id);
  }
  for (const prod of MARKET_PRODUCE_4) {
    out[`produce-${prod.id}.svg`] = renderMarketProduceSvg(prod.id);
  }
  for (const tool of MARKET_TOOLS_4) {
    out[`tool-${tool.id}.svg`] = renderMarketToolSvg(tool.id);
  }
  return out;
}
