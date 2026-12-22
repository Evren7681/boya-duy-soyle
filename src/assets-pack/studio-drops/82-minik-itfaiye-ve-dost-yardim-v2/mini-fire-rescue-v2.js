// Paket 82 — Minik İtfaiye & Dost Yardım Ekibi UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm gouache pastels, zero scary imagery.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const FIRE_STATION_SCENES_2 = [
  {
    id: 'sunny_station',
    titleTr: 'Güneşli Minik İtfaiye İstasyonu',
    titleEn: 'Sunny Little Fire Station',
    subtitleTr: 'Parlak kırmızı itfaiye aracı ve dostça yardım zili hazır!',
  },
  {
    id: 'meadow_rescue',
    titleTr: 'Çayır Dostluk Kurtarma Alanı',
    titleEn: 'Meadow Friendship Rescue Spot',
    subtitleTr: 'Kedi, ördek ve çiçekler dost yardım ekibini bekliyor.',
  },
];

export const RESCUE_MISSIONS_4 = [
  {
    id: 'kitten_tree',
    titleTr: 'Ağaçtaki Minik Kedi',
    titleEn: 'Little Kitten in the Tree',
    requiredTool: 'ladder',
    hintTr: 'Yüksek dala uzanmak için Uzayan Merdiven harika olur!',
    hintEn: 'The Extendable Ladder helps reach the high branch!',
    successTr: 'Miyav! Minik kedi merdivenden güvenle kucağımıza indi!',
    successEn: 'Meow! The little kitten climbed safely down the ladder!',
    badgeColor: '#F5C4A0',
  },
  {
    id: 'thirsty_sunflowers',
    titleTr: 'Susamış Ayçiçekleri',
    titleEn: 'Thirsty Sunflowers',
    requiredTool: 'water_hose',
    hintTr: 'Ayçiçeklerine serin su serpmek için Gökkuşağı Su Hortumunu seç!',
    hintEn: 'Pick the Rainbow Water Hose to shower the thirsty sunflowers!',
    successTr: 'Yaşasın! Gökkuşağı damlalarıyla ayçiçekleri yeniden gülümsedi!',
    successEn: 'Hooray! The sunflowers smiled bright under rainbow water drops!',
    badgeColor: '#F6DB8B',
  },
  {
    id: 'puddle_duckling',
    titleTr: 'Su Birikintisindeki Ördek',
    titleEn: 'Duckling by the Puddle',
    requiredTool: 'bridge_plank',
    hintTr: 'Yavru ördeğin karşıya geçmesi için Dostluk Köprü Tahtasını koy!',
    hintEn: 'Place the Friendship Bridge Plank so the duckling can cross!',
    successTr: 'Vak vak! Minik ördek köprüden neşeyle annesine kavuştu!',
    successEn: 'Quack quack! The little duckling crossed safely to mama duck!',
    badgeColor: '#B5DFEB',
  },
  {
    id: 'kite_squirrel',
    titleTr: 'Uçurtması Takılan Sincap',
    titleEn: 'Squirrel’s Stuck Kite',
    requiredTool: 'soft_cushion',
    hintTr: 'Sincabın güvenle atlayıp uçurtmasını alması için Yumuşak Minderi aç!',
    hintEn: 'Open the Soft Rescue Cushion so the squirrel lands safely!',
    successTr: 'Harika! Sincap pofuduk mindere zıplayıp uçurtmasını kaptı!',
    successEn: 'Awesome! The squirrel bounced on the puffy cushion with its kite!',
    badgeColor: '#F1C6C2',
  },
];

export const RESCUE_TOOLS_4 = [
  {
    id: 'ladder',
    titleTr: 'Uzayan Merdiven',
    titleEn: 'Extendable Ladder',
    accent: '#E5A94C',
  },
  {
    id: 'water_hose',
    titleTr: 'Gökkuşağı Su Hortumu',
    titleEn: 'Rainbow Water Hose',
    accent: '#5DA9D6',
  },
  {
    id: 'bridge_plank',
    titleTr: 'Dostluk Köprü Tahtası',
    titleEn: 'Friendship Bridge Plank',
    accent: '#9E7855',
  },
  {
    id: 'soft_cushion',
    titleTr: 'Yumuşak Kurtarma Minderi',
    titleEn: 'Soft Rescue Cushion',
    accent: '#E07460',
  },
];

function drawCozyFireTruck(x = 90, y = 265, scale = 1, bellRung = false) {
  return `<g transform="translate(${x},${y}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Shadow -->
    <ellipse cx="145" cy="148" rx="132" ry="16" fill="#C9B79E" opacity="0.45" stroke="none"/>
    <!-- Body -->
    <rect x="20" y="34" width="165" height="96" rx="22" fill="#E36552"/>
    <path d="M180 48 H242 Q262 48 268 70 L276 105 Q278 128 256 130 H180 Z" fill="#EB7764"/>
    <!-- Cream stripe -->
    <rect x="24" y="88" width="246" height="16" rx="8" fill="#FAF2E4" stroke-width="3"/>
    <!-- Cabin window -->
    <path d="M196 60 H238 Q250 60 254 74 L257 84 H196 Z" fill="#C7E6F5"/>
    <!-- Friendly smiling headlight eyes -->
    <circle cx="264" cy="108" r="9" fill="#FBE18B"/>
    <path d="M242 117 Q252 125 262 118" fill="none" stroke-width="3"/>
    <!-- Ladder rack on roof -->
    <rect x="34" y="18" width="136" height="14" rx="7" fill="#F2C86B"/>
    <line x1="56" y1="18" x2="56" y2="32" stroke-width="3"/>
    <line x1="84" y1="18" x2="84" y2="32" stroke-width="3"/>
    <line x1="112" y1="18" x2="112" y2="32" stroke-width="3"/>
    <line x1="140" y1="18" x2="140" y2="32" stroke-width="3"/>
    <!-- Brass friendly bell on roof -->
    <path d="M206 46 Q206 24 220 24 Q234 24 234 46 Z" fill="#F4C75C"/>
    <circle cx="220" cy="48" r="5" fill="#D59A32"/>
    ${bellRung ? `<g stroke="#F2B84B" stroke-width="4">
      <path d="M192 22 L180 14"/>
      <path d="M220 12 L220 2"/>
      <path d="M248 22 L260 14"/>
    </g>` : ''}
    <!-- Cozy star emblem -->
    <path d="M98 54 L103 65 L115 66 L106 74 L109 85 L98 79 L87 85 L90 74 L81 66 L93 65 Z" fill="#F9DB82" stroke-width="3"/>
    <!-- Wheels -->
    <circle cx="78" cy="132" r="24" fill="#50443D"/>
    <circle cx="78" cy="132" r="11" fill="#F7EFE2"/>
    <circle cx="222" cy="132" r="24" fill="#50443D"/>
    <circle cx="222" cy="132" r="11" fill="#F7EFE2"/>
  </g>`;
}

export function renderFireStationSceneSvg(sceneId = 'sunny_station') {
  const fId = `p82_scene_${sceneId}_paper`;
  if (sceneId === 'meadow_rescue') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Çayır Dostluk Kurtarma Alanı">
      <defs>
        ${paperFilterDef(fId)}
        <linearGradient id="p82_msky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D7EEFA"/>
          <stop offset="100%" stop-color="#FAF6EA"/>
        </linearGradient>
      </defs>
      <g filter="url(#${fId})">
        <rect width="960" height="540" fill="url(#p82_msky)"/>
        <!-- Sun -->
        <circle cx="835" cy="92" r="46" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
        <!-- Clouds -->
        <path d="M120 112 Q140 82 176 92 Q205 72 236 96 Q262 96 260 122 Q260 138 232 138 H134 Q112 138 120 112 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <path d="M510 88 Q528 66 558 74 Q584 58 608 78 Q630 82 624 106 H518 Q502 106 510 88 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
        <!-- Rolling hills -->
        <path d="M0 365 Q240 310 490 355 Q740 398 960 336 V540 H0 Z" fill="#B9D9A4" stroke="${INK}" stroke-width="4"/>
        <path d="M0 420 Q310 385 620 425 Q810 448 960 412 V540 H0 Z" fill="#9BC688" stroke="${INK}" stroke-width="4"/>
        <!-- Cozy rescue tree -->
        <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M712 418 Q724 320 718 232 L762 232 Q756 322 770 418 Z" fill="#A97B55"/>
          <circle cx="742" cy="186" r="78" fill="#82B676"/>
          <circle cx="678" cy="216" r="56" fill="#94C585"/>
          <circle cx="806" cy="218" r="54" fill="#94C585"/>
        </g>
        <!-- Meadow puddle -->
        <ellipse cx="520" cy="466" rx="108" ry="28" fill="#A9DCF2" stroke="${INK}" stroke-width="3.5"/>
        <!-- Sunflowers -->
        <g transform="translate(820,382)" stroke="${INK}" stroke-width="3.5">
          <line x1="0" y1="0" x2="0" y2="62" stroke="#5A8F52" stroke-width="5"/>
          <circle cx="0" cy="-6" r="24" fill="#F8CD5C"/>
          <circle cx="0" cy="-6" r="11" fill="#8B5A3C"/>
        </g>
        ${drawCozyFireTruck(75, 290, 0.96, true)}
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Güneşli Minik İtfaiye İstasyonu">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p82_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCEEFB"/>
        <stop offset="100%" stop-color="#FDF7EB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p82_sky)"/>
      <circle cx="122" cy="92" r="44" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M620 94 Q640 70 676 78 Q704 60 732 82 Q756 84 752 108 H632 Q612 108 620 94 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <!-- Ground -->
      <rect x="0" y="395" width="960" height="145" fill="#E9DEC9" stroke="${INK}" stroke-width="4"/>
      <path d="M0 395 Q240 368 480 395 Q720 420 960 390 V425 H0 Z" fill="#B6D59E" stroke="${INK}" stroke-width="3.5"/>
      <!-- Warm brick fire station house -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="145" y="168" width="380" height="248" rx="18" fill="#F4D7B9"/>
        <path d="M122 180 L335 92 L548 180 Z" fill="#D96B52"/>
        <!-- Bell tower -->
        <rect x="292" y="64" width="86" height="56" rx="12" fill="#F7E5CE"/>
        <path d="M282 68 L335 34 L388 68 Z" fill="#C85D46"/>
        <path d="M322 108 Q322 86 335 86 Q348 86 348 108 Z" fill="#F4C75C"/>
        <!-- Wide arched garage bay -->
        <path d="M210 416 V268 Q210 218 265 218 H405 Q460 218 460 268 V416 Z" fill="#6B584C"/>
        <path d="M225 416 V272 Q225 234 268 234 H402 Q445 234 445 272 V416 Z" fill="#FAF0DE"/>
        <!-- Round station emblem -->
        <circle cx="335" cy="156" r="24" fill="#F9DB82"/>
        <path d="M335 141 L340 151 L351 153 L343 160 L345 171 L335 165 L325 171 L327 160 L319 153 L330 151 Z" fill="#E36552" stroke-width="2.5"/>
      </g>
      <!-- Cozy bush & flowers -->
      <g stroke="${INK}" stroke-width="3.5">
        <circle cx="96" cy="406" r="34" fill="#8CC080"/>
        <circle cx="132" cy="414" r="26" fill="#A1CE93"/>
        <circle cx="566" cy="408" r="30" fill="#8CC080"/>
      </g>
      ${drawCozyFireTruck(548, 286, 1.05, true)}
    </g>
  </svg>`;
}

export function renderRescueMissionSvg(missionId = 'kitten_tree') {
  const fId = `p82_m_${missionId}_paper`;
  const inner = {
    kitten_tree: `
      <rect width="320" height="320" rx="36" fill="#FAF2E4"/>
      <!-- Tree branch -->
      <path d="M30 236 Q140 202 285 216" fill="none" stroke="#9C714D" stroke-width="20" stroke-linecap="round"/>
      <path d="M30 236 Q140 202 285 216" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="78" cy="180" r="42" fill="#9BC88C" stroke="${INK}" stroke-width="4"/>
      <circle cx="246" cy="176" r="38" fill="#8BBF7E" stroke="${INK}" stroke-width="4"/>
      <!-- Friendly peach kitten -->
      <g transform="translate(106,96)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="56" cy="96" rx="38" ry="30" fill="#F5B984"/>
        <circle cx="56" cy="54" r="36" fill="#F7C596"/>
        <path d="M28 32 L22 6 L48 22 Z" fill="#F7C596"/>
        <path d="M84 32 L90 6 L64 22 Z" fill="#F7C596"/>
        <circle cx="42" cy="52" r="4.5" fill="${INK}" stroke="none"/>
        <circle cx="70" cy="52" r="4.5" fill="${INK}" stroke="none"/>
        <path d="M51 62 Q56 68 61 62" fill="none" stroke-width="3.5"/>
        <circle cx="32" cy="62" r="6" fill="#F2938B" opacity="0.55" stroke="none"/>
        <circle cx="80" cy="62" r="6" fill="#F2938B" opacity="0.55" stroke="none"/>
        <path d="M92 98 Q114 82 106 60" fill="none" stroke-width="7"/>
      </g>`,
    thirsty_sunflowers: `
      <rect width="320" height="320" rx="36" fill="#FBF5DF"/>
      <path d="M24 268 Q160 242 296 268 V320 H24 Z" fill="#B8D89E" stroke="${INK}" stroke-width="4"/>
      <!-- Two cute sunflowers -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M116 264 Q112 204 126 154" fill="none" stroke="#629B59" stroke-width="8"/>
        <path d="M204 264 Q212 198 196 138" fill="none" stroke="#629B59" stroke-width="8"/>
        <!-- Flower 1 -->
        <g transform="translate(126,138)">
          <circle cx="0" cy="-28" r="14" fill="#F9CE5C"/>
          <circle cx="26" cy="-10" r="14" fill="#F9CE5C"/>
          <circle cx="18" cy="22" r="14" fill="#F9CE5C"/>
          <circle cx="-18" cy="22" r="14" fill="#F9CE5C"/>
          <circle cx="-26" cy="-10" r="14" fill="#F9CE5C"/>
          <circle cx="0" cy="0" r="24" fill="#9E6A46"/>
          <circle cx="-8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <circle cx="8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <path d="M-7 8 Q0 14 7 8" fill="none" stroke="#FFFDF9" stroke-width="3"/>
        </g>
        <!-- Flower 2 -->
        <g transform="translate(198,118)">
          <circle cx="0" cy="-28" r="14" fill="#FAD771"/>
          <circle cx="26" cy="-10" r="14" fill="#FAD771"/>
          <circle cx="18" cy="22" r="14" fill="#FAD771"/>
          <circle cx="-18" cy="22" r="14" fill="#FAD771"/>
          <circle cx="-26" cy="-10" r="14" fill="#FAD771"/>
          <circle cx="0" cy="0" r="24" fill="#9E6A46"/>
          <circle cx="-8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <circle cx="8" cy="-3" r="3.5" fill="#FFFDF9" stroke="none"/>
          <path d="M-7 8 Q0 14 7 8" fill="none" stroke="#FFFDF9" stroke-width="3"/>
        </g>
        <!-- Little blue droplet wish -->
        <path d="M160 44 Q176 66 160 76 Q144 66 160 44 Z" fill="#8CD0F0"/>
      </g>`,
    puddle_duckling: `
      <rect width="320" height="320" rx="36" fill="#EBF6FC"/>
      <ellipse cx="160" cy="248" rx="116" ry="32" fill="#9FD6EF" stroke="${INK}" stroke-width="4"/>
      <!-- Cute yellow duckling -->
      <g transform="translate(92,98)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="70" cy="108" rx="52" ry="36" fill="#FAD968"/>
        <circle cx="52" cy="56" r="34" fill="#FBE182"/>
        <path d="M18 58 Q4 62 18 70 Z" fill="#EE8D4E"/>
        <circle cx="42" cy="50" r="4.5" fill="${INK}" stroke="none"/>
        <path d="M62 102 Q86 92 102 108 Q82 122 62 102 Z" fill="#F4C74B"/>
        <circle cx="52" cy="64" r="6" fill="#F49A8E" opacity="0.5" stroke="none"/>
      </g>`,
    kite_squirrel: `
      <rect width="320" height="320" rx="36" fill="#FBF0EC"/>
      <!-- Pastel kite -->
      <g transform="translate(184,48)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <polygon points="44,0 82,42 44,88 6,42" fill="#F29B7E"/>
        <line x1="44" y1="0" x2="44" y2="88" stroke-width="3"/>
        <line x1="6" y1="42" x2="82" y2="42" stroke-width="3"/>
        <path d="M44 88 Q28 122 52 146" fill="none" stroke-width="3"/>
      </g>
      <!-- Cozy squirrel -->
      <g transform="translate(56,126)" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M98 118 Q154 96 144 46 Q134 12 102 32 Q84 44 92 84 Z" fill="#D08C5C"/>
        <ellipse cx="64" cy="108" rx="36" ry="38" fill="#DC9A6B"/>
        <circle cx="64" cy="58" r="32" fill="#E3A77C"/>
        <ellipse cx="44" cy="30" rx="9" ry="15" fill="#E3A77C"/>
        <ellipse cx="82" cy="30" rx="9" ry="15" fill="#E3A77C"/>
        <circle cx="54" cy="56" r="4.2" fill="${INK}" stroke="none"/>
        <circle cx="74" cy="56" r="4.2" fill="${INK}" stroke="none"/>
        <path d="M58 68 Q64 74 70 68" fill="none" stroke-width="3"/>
      </g>`,
  }[missionId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${missionId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">${inner}</g>
  </svg>`;
}

export function renderRescueToolSvg(toolId = 'ladder') {
  const fId = `p82_t_${toolId}_paper`;
  const inner = {
    ladder: `
      <rect width="320" height="320" rx="36" fill="#FDF6E7"/>
      <g transform="translate(106,36) rotate(8 54 124)" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="12" y="10" width="18" height="228" rx="9" fill="#F2C663"/>
        <rect x="78" y="10" width="18" height="228" rx="9" fill="#F2C663"/>
        <rect x="26" y="42" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="88" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="134" width="56" height="14" rx="6" fill="#F9DF9B"/>
        <rect x="26" y="180" width="56" height="14" rx="6" fill="#F9DF9B"/>
      </g>`,
    water_hose: `
      <rect width="320" height="320" rx="36" fill="#EDF7FC"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M56 248 Q64 152 152 154 Q212 156 226 112" fill="none" stroke="#E06D58" stroke-width="22"/>
        <path d="M56 248 Q64 152 152 154 Q212 156 226 112" fill="none" stroke="${INK}" stroke-width="4"/>
        <rect x="212" y="86" width="44" height="26" rx="8" transform="rotate(-24 234 99)" fill="#F3C962"/>
        <!-- Rainbow water droplets -->
        <path d="M268 72 Q284 86 270 96 Q256 86 268 72 Z" fill="#77C3EC"/>
        <path d="M286 108 Q302 122 288 132 Q274 122 286 108 Z" fill="#9BD79B"/>
        <path d="M250 48 Q264 60 252 70 Q238 60 250 48 Z" fill="#F8CE6E"/>
      </g>`,
    bridge_plank: `
      <rect width="320" height="320" rx="36" fill="#F8F1E7"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 196 Q160 128 284 196 L274 232 Q160 170 46 232 Z" fill="#C9986B"/>
        <line x1="88" y1="168" x2="96" y2="208"/>
        <line x1="160" y1="154" x2="160" y2="196"/>
        <line x1="232" y1="168" x2="224" y2="208"/>
        <path d="M56 154 Q160 98 264 154" fill="none" stroke="#E36552" stroke-width="6"/>
      </g>`,
    soft_cushion: `
      <rect width="320" height="320" rx="36" fill="#FCF0ED"/>
      <g stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="44" y="132" width="232" height="106" rx="44" fill="#EB7B68"/>
        <ellipse cx="160" cy="148" rx="92" ry="26" fill="#F9DF92"/>
        <path d="M160 126 L166 140 L182 142 L170 152 L173 166 L160 158 L147 166 L150 152 L138 142 L154 140 Z" fill="#FFFDF8" stroke-width="3"/>
      </g>`,
  }[toolId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${toolId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">${inner}</g>
  </svg>`;
}

/**
 * @param {{ missionId?: string, selectedToolId?: string | null, bellRung?: boolean, completed?: boolean }} [opts]
 */
export function renderFireRescueStageSvg({
  missionId = 'kitten_tree',
  selectedToolId = null,
  bellRung = false,
  completed = false,
} = {}) {
  const fId = `p82_stage_${missionId}_paper`;
  const toolVisual = !selectedToolId
    ? ''
    : selectedToolId === 'ladder'
      ? `<g transform="translate(460,210) rotate(26)" stroke="${INK}" stroke-width="4" stroke-linecap="round">
          <rect x="0" y="0" width="14" height="190" rx="7" fill="#F2C663"/>
          <rect x="42" y="0" width="14" height="190" rx="7" fill="#F2C663"/>
          <line x1="14" y1="30" x2="42" y2="30" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="68" x2="42" y2="68" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="106" x2="42" y2="106" stroke-width="6" stroke="#F8DD95"/>
          <line x1="14" y1="144" x2="42" y2="144" stroke-width="6" stroke="#F8DD95"/>
        </g>`
      : selectedToolId === 'water_hose'
        ? `<g stroke-linecap="round">
            <path d="M368 356 Q490 240 690 330" fill="none" stroke="#7AC6ED" stroke-width="16" opacity="0.85"/>
            <path d="M368 356 Q500 264 695 348" fill="none" stroke="#F9D56E" stroke-width="8" opacity="0.8"/>
            <circle cx="675" cy="316" r="9" fill="#8CD4F4" stroke="${INK}" stroke-width="3"/>
            <circle cx="715" cy="330" r="8" fill="#8CD4F4" stroke="${INK}" stroke-width="3"/>
          </g>`
        : selectedToolId === 'bridge_plank'
          ? `<g transform="translate(485,392)" stroke="${INK}" stroke-width="4" stroke-linejoin="round">
              <path d="M0 34 Q95 -12 190 34 L182 54 Q95 14 8 54 Z" fill="#C9986B"/>
              <line x1="56" y1="14" x2="60" y2="38"/>
              <line x1="130" y1="14" x2="126" y2="38"/>
            </g>`
          : `<g transform="translate(555,368)" stroke="${INK}" stroke-width="4">
              <rect x="0" y="0" width="164" height="66" rx="30" fill="#EB7B68"/>
              <ellipse cx="82" cy="14" rx="58" ry="14" fill="#F9DF92"/>
            </g>`;

  const targetVisual =
    missionId === 'kitten_tree'
      ? `<g transform="translate(${completed ? 520 : 665},${completed ? 350 : 178})" stroke="${INK}" stroke-width="3.5" stroke-linecap="round">
          <ellipse cx="28" cy="48" rx="22" ry="18" fill="#F5B984"/>
          <circle cx="28" cy="24" r="20" fill="#F7C596"/>
          <path d="M12 12 L10 -2 L24 8 Z" fill="#F7C596"/>
          <path d="M44 12 L46 -2 L32 8 Z" fill="#F7C596"/>
          <circle cx="21" cy="23" r="3" fill="${INK}" stroke="none"/>
          <circle cx="35" cy="23" r="3" fill="${INK}" stroke="none"/>
          <path d="M23 30 Q28 35 33 30" fill="none"/>
        </g>`
      : missionId === 'thirsty_sunflowers'
        ? `<g transform="translate(705,342)" stroke="${INK}" stroke-width="3.5">
            <line x1="0" y1="22" x2="0" y2="96" stroke="#5A8F52" stroke-width="7"/>
            <line x1="64" y1="16" x2="64" y2="96" stroke="#5A8F52" stroke-width="7"/>
            <circle cx="0" cy="${completed ? 8 : 26}" r="26" fill="#F8CD5C"/>
            <circle cx="0" cy="${completed ? 8 : 26}" r="12" fill="#8B5A3C"/>
            <circle cx="64" cy="${completed ? 0 : 20}" r="28" fill="#FAD771"/>
            <circle cx="64" cy="${completed ? 0 : 20}" r="13" fill="#8B5A3C"/>
          </g>`
        : missionId === 'puddle_duckling'
          ? `<g>
              <ellipse cx="585" cy="444" rx="108" ry="26" fill="#A6DCF4" stroke="${INK}" stroke-width="3.5"/>
              <g transform="translate(${completed ? 690 : 482},${completed ? 372 : 386})" stroke="${INK}" stroke-width="3.5">
                <ellipse cx="32" cy="42" rx="24" ry="17" fill="#FAD968"/>
                <circle cx="44" cy="20" r="16" fill="#FBE182"/>
                <polygon points="58,18 70,22 58,26" fill="#EE8D4E"/>
                <circle cx="48" cy="17" r="2.8" fill="${INK}" stroke="none"/>
              </g>
            </g>`
          : `<g>
              <g transform="translate(740,124)" stroke="${INK}" stroke-width="3.5">
                <polygon points="24,0 46,24 24,52 2,24" fill="#F29B7E"/>
              </g>
              <g transform="translate(${completed ? 610 : 684},${completed ? 330 : 210})" stroke="${INK}" stroke-width="3.5">
                <ellipse cx="26" cy="44" rx="18" ry="20" fill="#DC9A6B"/>
                <circle cx="26" cy="20" r="16" fill="#E3A77C"/>
                <circle cx="21" cy="18" r="2.8" fill="${INK}" stroke="none"/>
                <circle cx="31" cy="18" r="2.8" fill="${INK}" stroke="none"/>
              </g>
            </g>`;

  const celebration = completed
    ? `<g stroke="${INK}" stroke-width="3" fill="#F9DA72">
        <path d="M476 116 L484 134 L504 136 L489 148 L493 168 L476 157 L459 168 L463 148 L448 136 L468 134 Z"/>
        <path d="M560 92 L566 104 L579 106 L569 115 L572 128 L560 121 L548 128 L551 115 L541 106 L554 104 Z"/>
        <path d="M402 142 Q402 126 416 126 Q426 126 426 138 Q426 126 436 126 Q450 126 450 142 Q450 158 426 172 Q402 158 402 142 Z" fill="#F2938B"/>
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Minik İtfaiye Canlı Görev Sahnesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p82_st_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D9EFFC"/>
        <stop offset="100%" stop-color="#FBF6EA"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p82_st_sky)"/>
      <circle cx="848" cy="86" r="42" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>
      <path d="M108 98 Q128 72 162 80 Q188 64 214 84 Q238 86 234 110 H116 Q98 110 108 98 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <path d="M0 375 Q260 330 520 368 Q750 402 960 352 V540 H0 Z" fill="#BBDAA4" stroke="${INK}" stroke-width="4"/>
      <path d="M0 432 Q310 402 640 434 Q820 452 960 422 V540 H0 Z" fill="#9EC78A" stroke="${INK}" stroke-width="4"/>
      <!-- Friendly Meadow Tree -->
      <g stroke="${INK}" stroke-width="4" stroke-linecap="round">
        <path d="M726 420 Q736 320 732 238 H774 Q768 320 780 420 Z" fill="#A97B55"/>
        <circle cx="754" cy="192" r="76" fill="#82B676"/>
        <circle cx="690" cy="222" r="52" fill="#94C585"/>
        <circle cx="814" cy="222" r="50" fill="#94C585"/>
      </g>
      ${drawCozyFireTruck(78, 286, 1.0, bellRung)}
      ${toolVisual}
      ${targetVisual}
      ${celebration}
    </g>
  </svg>`;
}

export function playFireBellCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [880, 1174.66, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + i * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.26);
    });
  } catch {
    // ignore audio block
  }
}

export function playRescueSuccessCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.11;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    });
  } catch {
    // ignore audio block
  }
}

export function speakRescueLine(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.94;
    u.pitch = 1.08;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech error
  }
}

export function getMiniFireRescueAssets() {
  return [
    ...FIRE_STATION_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderFireStationSceneSvg(s.id),
    })),
    ...RESCUE_MISSIONS_4.map((m) => ({
      id: `mission_${m.id}`,
      filename: `mission-${m.id.replace(/_/g, '-')}.svg`,
      title: m.titleTr,
      category: 'mission-card',
      viewBox: '0 0 320 320',
      svg: renderRescueMissionSvg(m.id),
    })),
    ...RESCUE_TOOLS_4.map((t) => ({
      id: `tool_${t.id}`,
      filename: `tool-${t.id.replace(/_/g, '-')}.svg`,
      title: t.titleTr,
      category: 'rescue-tool',
      viewBox: '0 0 320 320',
      svg: renderRescueToolSvg(t.id),
    })),
  ];
}
