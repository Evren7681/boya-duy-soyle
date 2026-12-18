/**
 * Boya · Duy · Söyle — Studio Drop Paket 38
 * Bobo'nun Güneşli Spor & Hareket Olimpiyatları (16 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="in" result="clippedNoise"/>
    <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply"/>
  </filter>
`;

const WRAP_ICON = (id, inner, bgFill = '#F3FAF4', ringFill = '#CFE6D4') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <radialGradient id="${id}_glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect x="12" y="12" width="216" height="216" rx="46" fill="url(#${id}_glow)" stroke="${ringFill}" stroke-width="4"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_SCENE = (id, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBEBFA"/>
      <stop offset="65%" stop-color="#EDF8FD"/>
      <stop offset="100%" stop-color="#FFF5DF"/>
    </linearGradient>
    <linearGradient id="${id}_grass" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#B9DCA0"/>
      <stop offset="100%" stop-color="#96C47E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

export const SPORTS_GAMES_6 = [
  {
    id: 'soccer_ball',
    tr: 'Dostluk Futbol Topu',
    en: 'Friendship Soccer Ball',
    moveCue: 'Pas ver, takımca gülümse!',
    accent: '#82B98C',
    noteFreq: 523.25,
    svgFile: 'sport-game-soccer-ball.svg',
  },
  {
    id: 'basketball_hoop',
    tr: 'Minik Basket Potası',
    en: 'Mini Basketball Hoop',
    moveCue: 'Zıpla, at, alkışla!',
    accent: '#EE9E6C',
    noteFreq: 587.33,
    svgFile: 'sport-game-basketball-hoop.svg',
  },
  {
    id: 'jump_rope',
    tr: 'Renkli Atlama İpi',
    en: 'Colorful Jump Rope',
    moveCue: 'Bir-iki-üç, ritimle zıpla!',
    accent: '#F09AA8',
    noteFreq: 659.25,
    svgFile: 'sport-game-jump-rope.svg',
  },
  {
    id: 'balance_scooter',
    tr: 'Denge Scooterı',
    en: 'Balance Scooter',
    moveCue: 'Kaskını tak, rüzgârla süzül!',
    accent: '#8BB9D9',
    noteFreq: 698.46,
    svgFile: 'sport-game-balance-scooter.svg',
  },
  {
    id: 'yoga_mat',
    tr: 'Kedi-Kuş Yoga Matı',
    en: 'Stretchy Yoga Mat',
    moveCue: 'Derin nefes al, ağaç gibi uza!',
    accent: '#B4A1D6',
    noteFreq: 783.99,
    svgFile: 'sport-game-yoga-mat.svg',
  },
  {
    id: 'flying_frisbee',
    tr: 'Uçan Frizbi',
    en: 'Flying Frisbee',
    moveCue: 'Yumuşakça at, birlikte yakala!',
    accent: '#F2C166',
    noteFreq: 880.0,
    svgFile: 'sport-game-flying-frisbee.svg',
  },
];

export const SPORTS_GEAR_6 = [
  {
    id: 'comfy_sneaker',
    tr: 'Koşu Ayakkabısı',
    en: 'Comfy Running Sneaker',
    tip: 'Hızlı ve güvenli adımlar!',
    accent: '#8AB8D8',
    noteFreq: 440.0,
    svgFile: 'sport-gear-comfy-sneaker.svg',
  },
  {
    id: 'water_bottle',
    tr: 'Su Matarası',
    en: 'Water Bottle',
    tip: 'Oyun molasında su iç!',
    accent: '#8AC9BA',
    noteFreq: 493.88,
    svgFile: 'sport-gear-water-bottle.svg',
  },
  {
    id: 'sun_cap',
    tr: 'Güneş Şapkası',
    en: 'Sunny Sport Cap',
    tip: 'Güneşli günde başını koru!',
    accent: '#F2C572',
    noteFreq: 554.37,
    svgFile: 'sport-gear-sun-cap.svg',
  },
  {
    id: 'cheer_whistle',
    tr: 'Oyun Düdüğü',
    en: 'Fair-Play Whistle',
    tip: 'Adil oyun başlasın: Fiiiuu!',
    accent: '#E99488',
    noteFreq: 622.25,
    svgFile: 'sport-gear-cheer-whistle.svg',
  },
  {
    id: 'mini_trampoline',
    tr: 'Zıpzıp Trambolin',
    en: 'Mini Trampoline',
    tip: 'Bulutlara kadar yumuşak sıçra!',
    accent: '#98C496',
    noteFreq: 659.25,
    svgFile: 'sport-gear-mini-trampoline.svg',
  },
  {
    id: 'course_flag',
    tr: 'Parkur Bayrağı',
    en: 'Course Finish Flag',
    tip: 'Herkes bitişte kucaklaşır!',
    accent: '#F2A3B2',
    noteFreq: 739.99,
    svgFile: 'sport-gear-course-flag.svg',
  },
];

export const SPORTS_MEDALS_2 = [
  {
    id: 'friendship_trophy',
    tr: 'Dostluk Kupası',
    en: 'Friendship Trophy',
    subtitle: 'Centilmenlik & Paylaşım Ödülü',
    accent: '#F2C464',
    noteFreq: 783.99,
    svgFile: 'sport-medal-friendship-trophy.svg',
  },
  {
    id: 'rainbow_medal',
    tr: 'Gökkuşağı Madalyası',
    en: 'Rainbow Medal',
    subtitle: 'Deneyen Her Çocuk Şampiyon!',
    accent: '#F09CA8',
    noteFreq: 880.0,
    svgFile: 'sport-medal-rainbow-medal.svg',
  },
];

export const SPORTS_SCENES_2 = [
  {
    id: 'sunny_grass_field',
    tr: 'Güneşli Çim Saha',
    en: 'Sunny Grass Field',
    mood: 'Takım Oyunu & Neşeli Tribün',
    svgFile: 'sport-scene-sunny-grass-field.svg',
  },
  {
    id: 'rainbow_obstacle_park',
    tr: 'Gökkuşağı Hareket Parkuru',
    en: 'Rainbow Obstacle Park',
    mood: 'Denge, Sıçrama & Dostluk Bitişi',
    svgFile: 'sport-scene-rainbow-obstacle-park.svg',
  },
];

export function renderSportGameSvg(id) {
  switch (id) {
    case 'soccer_ball':
      return WRAP_ICON(
        'p38_soccer',
        `
        <ellipse cx="120" cy="192" rx="56" ry="11" fill="#CDE1C6"/>
        <circle cx="120" cy="120" r="68" fill="#FFFDF8" stroke="#3D322C" stroke-width="5.5"/>
        <polygon points="120,96 142,112 134,138 106,138 98,112" fill="#6F8C9B" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M120 96 L120 62 M142 112 L176 98 M134 138 L156 172 M106 138 L84 172 M98 112 L64 98" stroke="#3D322C" stroke-width="4"/>
        <path d="M104 54 L120 64 L136 54" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M174 84 L174 102 L188 114" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M66 84 L66 102 L52 114" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M88 74 C98 66 112 62 126 62" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.7"/>
        `,
        '#F2FAF2',
        '#CBE4CD'
      );

    case 'basketball_hoop':
      return WRAP_ICON(
        'p38_hoop',
        `
        <rect x="44" y="42" width="152" height="96" rx="16" fill="#FFF8EE" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="78" y="72" width="84" height="52" rx="8" fill="none" stroke="#EA8B78" stroke-width="5"/>
        <ellipse cx="120" cy="126" rx="42" ry="10" fill="none" stroke="#E57A63" stroke-width="7"/>
        <path d="M82 128 L96 188 L144 188 L158 128" fill="none" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M96 130 L108 188 M120 132 L120 188 M144 130 L132 188 M88 152 L152 152 M92 170 L148 170" stroke="#A7B8C2" stroke-width="3.2"/>
        <circle cx="164" cy="96" r="24" fill="#F29E63" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M142 96 L186 96 M164 74 C156 86 156 106 164 118" fill="none" stroke="#3D322C" stroke-width="3"/>
        `,
        '#FFF6EE',
        '#F2D6BE'
      );

    case 'jump_rope':
      return WRAP_ICON(
        'p38_rope',
        `
        <path d="M74 128 C64 184 96 198 120 198 C144 198 176 184 166 128" fill="none" stroke="#F198A8" stroke-width="8"/>
        <path d="M74 128 C64 184 96 198 120 198 C144 198 176 184 166 128" fill="none" stroke="#3D322C" stroke-width="2.5" stroke-dasharray="10 10"/>
        <g transform="rotate(-18 74 96)">
          <rect x="60" y="54" width="26" height="72" rx="13" fill="#9BC8B7" stroke="#3D322C" stroke-width="5"/>
          <path d="M64 76 L82 76 M64 96 L82 96" stroke="#FFFFFF" stroke-width="4"/>
        </g>
        <g transform="rotate(18 166 96)">
          <rect x="154" y="54" width="26" height="72" rx="13" fill="#F5C76E" stroke="#3D322C" stroke-width="5"/>
          <path d="M158 76 L176 76 M158 96 L176 96" stroke="#FFFFFF" stroke-width="4"/>
        </g>
        <path d="M108 66 L120 52 L132 66 M120 52 L120 84" fill="none" stroke="#8AB7D4" stroke-width="4.5"/>
        `,
        '#FFF4F7',
        '#F2D1DC'
      );

    case 'balance_scooter':
      return WRAP_ICON(
        'p38_scooter',
        `
        <ellipse cx="120" cy="192" rx="72" ry="10" fill="#D5E4EE"/>
        <circle cx="70" cy="172" r="20" fill="#7D96A8" stroke="#3D322C" stroke-width="5"/>
        <circle cx="70" cy="172" r="7" fill="#FFF8EC"/>
        <circle cx="172" cy="172" r="20" fill="#7D96A8" stroke="#3D322C" stroke-width="5"/>
        <circle cx="172" cy="172" r="7" fill="#FFF8EC"/>
        <rect x="66" y="156" width="106" height="16" rx="8" fill="#8CC0DF" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M154 158 L142 66" stroke="#3D322C" stroke-width="7"/>
        <path d="M122 66 L166 62" stroke="#F09A84" stroke-width="11"/>
        <path d="M122 66 L166 62" stroke="#3D322C" stroke-width="4"/>
        <circle cx="144" cy="96" r="10" fill="#FCE08E" stroke="#3D322C" stroke-width="3.8"/>
        `,
        '#F2F9FD',
        '#CEE2F0'
      );

    case 'yoga_mat':
      return WRAP_ICON(
        'p38_yoga',
        `
        <ellipse cx="120" cy="186" rx="76" ry="12" fill="#DFD7EC"/>
        <path d="M44 154 L148 118 C164 114 184 128 192 146 L94 184 C74 188 52 174 44 154 Z" fill="#C4B4E3" stroke="#3D322C" stroke-width="5"/>
        <ellipse cx="72" cy="158" rx="22" ry="28" transform="rotate(-18 72 158)" fill="#A895CE" stroke="#3D322C" stroke-width="5"/>
        <ellipse cx="72" cy="158" rx="11" ry="15" transform="rotate(-18 72 158)" fill="#E9E0F7" stroke="#3D322C" stroke-width="3.5"/>
        <circle cx="128" cy="78" r="18" fill="#FCE29C" stroke="#3D322C" stroke-width="4"/>
        <path d="M128 52 L128 42 M152 78 L162 78 M104 78 L94 78 M146 60 L153 53 M110 60 L103 53" stroke="#E5AF56" stroke-width="4"/>
        <path d="M114 152 L152 138" stroke="#EFE8FA" stroke-width="5"/>
        `,
        '#F8F5FD',
        '#DFD4F0'
      );

    case 'flying_frisbee':
    default:
      return WRAP_ICON(
        'p38_frisbee',
        `
        <path d="M36 96 C54 88 72 86 90 90 M32 118 C54 112 72 112 88 116" fill="none" stroke="#9AC4DD" stroke-width="4.5"/>
        <g transform="rotate(-14 128 122)">
          <ellipse cx="128" cy="128" rx="74" ry="30" fill="#F4C266" stroke="#3D322C" stroke-width="5.2"/>
          <ellipse cx="128" cy="122" rx="56" ry="20" fill="#FBE09F" stroke="#3D322C" stroke-width="4"/>
          <ellipse cx="128" cy="120" rx="28" ry="10" fill="#F29EA8" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        <path d="M168 68 L174 80 L186 84 L174 90 L168 102 L162 90 L150 84 L162 80 Z" fill="#FCE08B" stroke="#3D322C" stroke-width="3"/>
        `,
        '#FFF9EC',
        '#F2E0BA'
      );
  }
}

export function renderSportGearSvg(id) {
  switch (id) {
    case 'comfy_sneaker':
      return WRAP_ICON(
        'p38_sneaker',
        `
        <ellipse cx="120" cy="186" rx="74" ry="11" fill="#D4E4EE"/>
        <path d="M46 154 L46 106 C58 104 70 116 82 116 C96 116 104 94 114 90 L146 122 C172 126 192 138 194 156 L194 174 L46 174 Z" fill="#8BBAD9" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="44" y="160" width="152" height="18" rx="8" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M114 106 L128 100 M124 116 L138 110 M134 126 L148 120" stroke="#FFFDF8" stroke-width="4.5"/>
        <path d="M72 146 L112 136" stroke="#FCE08F" stroke-width="7"/>
        `,
        '#F3F9FD',
        '#CFE2EF'
      );

    case 'water_bottle':
      return WRAP_ICON(
        'p38_bottle',
        `
        <ellipse cx="120" cy="194" rx="44" ry="10" fill="#CFE6DF"/>
        <rect x="104" y="42" width="32" height="18" rx="7" fill="#F29E8B" stroke="#3D322C" stroke-width="4.5"/>
        <rect x="94" y="58" width="52" height="18" rx="8" fill="#FFF8EE" stroke="#3D322C" stroke-width="4.5"/>
        <rect x="82" y="76" width="76" height="114" rx="24" fill="#92CFC0" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M84 122 C102 114 138 130 156 122 L156 168 C156 180 146 188 134 188 L106 188 C94 188 84 180 84 168 Z" fill="#BCE4D9" opacity="0.65"/>
        <path d="M120 100 C128 112 132 120 132 126 C132 134 126 140 120 140 C114 140 108 134 108 126 C108 120 112 112 120 100 Z" fill="#FFFDF8" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#F2FAF8',
        '#CBE6DE'
      );

    case 'sun_cap':
      return WRAP_ICON(
        'p38_cap',
        `
        <ellipse cx="120" cy="176" rx="76" ry="12" fill="#F1E0C4"/>
        <path d="M56 144 C56 88 90 66 124 66 C158 66 184 94 184 144 Z" fill="#F5C972" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M124 66 C112 92 108 118 108 144" fill="none" stroke="#E0A84C" stroke-width="4"/>
        <path d="M44 144 C78 134 156 136 200 152 C194 166 154 168 112 162 C74 158 48 156 44 144 Z" fill="#8BBAD9" stroke="#3D322C" stroke-width="5"/>
        <circle cx="124" cy="62" r="9" fill="#EE9686" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF9EE',
        '#F2E1BE'
      );

    case 'cheer_whistle':
      return WRAP_ICON(
        'p38_whistle',
        `
        <path d="M58 128 C58 96 86 78 122 86 L184 86 L184 114 L152 124 C150 156 126 176 96 174 C72 172 58 152 58 128 Z" fill="#EE998B" stroke="#3D322C" stroke-width="5.2"/>
        <circle cx="96" cy="130" r="18" fill="#FBD1C8" stroke="#3D322C" stroke-width="4"/>
        <circle cx="54" cy="110" r="12" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M158 60 L170 46 M178 70 L194 62 M186 96 L202 96" stroke="#E5B058" stroke-width="4.5"/>
        `,
        '#FFF5F3',
        '#F4D4CE'
      );

    case 'mini_trampoline':
      return WRAP_ICON(
        'p38_trampoline',
        `
        <path d="M62 156 L54 188 M100 162 L98 192 M140 162 L142 192 M178 156 L186 188" stroke="#3D322C" stroke-width="6"/>
        <ellipse cx="120" cy="142" rx="78" ry="26" fill="#9BC899" stroke="#3D322C" stroke-width="5.2"/>
        <ellipse cx="120" cy="140" rx="58" ry="17" fill="#6D7D8C" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M120 112 L120 68 M104 82 L120 66 L136 82" fill="none" stroke="#F0A16A" stroke-width="5.5"/>
        <circle cx="92" cy="94" r="5" fill="#FCE08B"/>
        <circle cx="148" cy="94" r="5" fill="#F29EB0"/>
        `,
        '#F3FAF2',
        '#D0E6CE'
      );

    case 'course_flag':
    default:
      return WRAP_ICON(
        'p38_flag',
        `
        <ellipse cx="96" cy="194" rx="44" ry="10" fill="#EBD4DC"/>
        <line x1="84" y1="48" x2="84" y2="192" stroke="#3D322C" stroke-width="7"/>
        <circle cx="84" cy="46" r="10" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
        <path d="M88 58 C118 48 148 70 182 60 L170 114 C140 124 114 102 88 112 Z" fill="#F4A3B3" stroke="#3D322C" stroke-width="5"/>
        <polygon points="134,72 138,83 150,83 140,90 144,101 134,94 124,101 128,90 118,83 130,83" fill="#FFF4B8" stroke="#3D322C" stroke-width="2.5"/>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );
  }
}

export function renderSportMedalSvg(id) {
  if (id === 'friendship_trophy') {
    return WRAP_ICON(
      'p38_trophy',
      `
      <ellipse cx="120" cy="196" rx="56" ry="10" fill="#EEDCB8"/>
      <path d="M74 68 C50 68 48 112 78 116 M166 68 C190 68 192 112 162 116" fill="none" stroke="#3D322C" stroke-width="5.5"/>
      <path d="M74 56 L166 56 L156 116 C152 136 138 148 120 148 C102 148 88 136 84 116 Z" fill="#F6C96A" stroke="#3D322C" stroke-width="5.2"/>
      <rect x="110" y="148" width="20" height="24" fill="#E5B150" stroke="#3D322C" stroke-width="4.5"/>
      <rect x="84" y="170" width="72" height="22" rx="8" fill="#8C6B54" stroke="#3D322C" stroke-width="4.8"/>
      <path d="M120 82 C126 74 138 78 136 88 C134 98 120 108 120 108 C120 108 106 98 104 88 C102 78 114 74 120 82 Z" fill="#F08D9C" stroke="#3D322C" stroke-width="3.5"/>
      `,
      '#FFF9EC',
      '#F3DFB8'
    );
  }

  return WRAP_ICON(
    'p38_medal',
    `
    <path d="M78 44 L108 112 L132 112 L162 44 L138 44 L120 86 L102 44 Z" fill="#8BB9D9" stroke="#3D322C" stroke-width="4.8"/>
    <path d="M90 44 L114 98 L126 98 L150 44" fill="none" stroke="#F4A3B3" stroke-width="8"/>
    <circle cx="120" cy="144" r="46" fill="#F7CC6D" stroke="#3D322C" stroke-width="5.2"/>
    <circle cx="120" cy="144" r="34" fill="#FCE39D" stroke="#3D322C" stroke-width="3.5"/>
    <polygon points="120,118 128,134 146,136 133,148 136,166 120,157 104,166 107,148 94,136 112,134" fill="#F098A6" stroke="#3D322C" stroke-width="3.5"/>
    `,
    '#FFF6F0',
    '#F2D9C8'
  );
}

export function renderSportSceneSvg(id) {
  if (id === 'sunny_grass_field') {
    return WRAP_SCENE(
      'p38_scene_field',
      `
      <rect width="1280" height="720" fill="url(#p38_scene_field_sky)"/>
      <circle cx="196" cy="128" r="56" fill="#FCE190"/>
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="440" cy="120" rx="70" ry="26"/>
        <ellipse cx="490" cy="112" rx="48" ry="22"/>
        <ellipse cx="940" cy="142" rx="76" ry="28"/>
      </g>
      <path d="M0 390 C280 340 540 364 820 356 C1040 350 1160 368 1280 384 L1280 720 L0 720 Z" fill="url(#p38_scene_field_grass)"/>
      <path d="M0 510 L1280 510" stroke="#FFFFFF" stroke-width="7" opacity="0.72"/>
      <ellipse cx="640" cy="590" rx="180" ry="52" fill="none" stroke="#FFFFFF" stroke-width="7" opacity="0.72"/>
      <rect x="86" y="340" width="210" height="150" rx="12" fill="none" stroke="#FFFDF8" stroke-width="8"/>
      <path d="M86 340 L296 340 L270 490 L112 490 Z" fill="#FFFFFF" opacity="0.22" stroke="#3D322C" stroke-width="5"/>
      <rect x="984" y="340" width="210" height="150" rx="12" fill="none" stroke="#FFFDF8" stroke-width="8"/>
      <path d="M984 340 L1194 340 L1168 490 L1010 490 Z" fill="#FFFFFF" opacity="0.22" stroke="#3D322C" stroke-width="5"/>
      <path d="M40 72 Q640 162 1240 72" fill="none" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="240,98 286,104 260,152" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      <polygon points="440,118 486,120 462,168" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
      <polygon points="620,124 666,124 644,172" fill="#8BBAD9" stroke="#3D322C" stroke-width="4"/>
      <polygon points="800,120 846,118 824,168" fill="#A9D49E" stroke="#3D322C" stroke-width="4"/>
      <polygon points="994,104 1040,98 1020,152" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      `
    );
  }

  return WRAP_SCENE(
    'p38_scene_park',
    `
    <rect width="1280" height="720" fill="url(#p38_scene_park_sky)"/>
    <path d="M220 410 A420 260 0 0 1 1060 410" fill="none" stroke="#F4A6B4" stroke-width="24" opacity="0.72"/>
    <path d="M244 410 A396 238 0 0 1 1036 410" fill="none" stroke="#FCE08E" stroke-width="24" opacity="0.75"/>
    <path d="M268 410 A372 216 0 0 1 1012 410" fill="none" stroke="#A8D8A0" stroke-width="24" opacity="0.75"/>
    <path d="M292 410 A348 194 0 0 1 988 410" fill="none" stroke="#9ACCE6" stroke-width="24" opacity="0.75"/>
    <path d="M0 400 C320 374 960 374 1280 400 L1280 720 L0 720 Z" fill="url(#p38_scene_park_grass)"/>
    <path d="M40 640 C260 540 500 660 760 550 C960 470 1120 560 1240 520" fill="none" stroke="#F6E5C8" stroke-width="74"/>
    <path d="M40 640 C260 540 500 660 760 550 C960 470 1120 560 1240 520" fill="none" stroke="#3D322C" stroke-width="4" stroke-dasharray="16 14" opacity="0.45"/>
    <polygon points="310,590 342,508 374,590" fill="#F29E63" stroke="#3D322C" stroke-width="5"/>
    <polygon points="610,582 642,500 674,582" fill="#8BBAD9" stroke="#3D322C" stroke-width="5"/>
    <polygon points="910,540 942,458 974,540" fill="#F4A3B3" stroke="#3D322C" stroke-width="5"/>
    <line x1="1080" y1="360" x2="1080" y2="540" stroke="#3D322C" stroke-width="8"/>
    <line x1="1210" y1="360" x2="1210" y2="540" stroke="#3D322C" stroke-width="8"/>
    <rect x="1080" y="370" width="130" height="44" rx="10" fill="#FFF7EA" stroke="#3D322C" stroke-width="5"/>
    <circle cx="1145" cy="392" r="12" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
    `
  );
}

export function playSportCheerCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const notes = [freq, freq * 1.25, freq * 1.5];
    notes.forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_SPORTS_PACK38 = {
    SPORTS_GAMES_6,
    SPORTS_GEAR_6,
    SPORTS_MEDALS_2,
    SPORTS_SCENES_2,
    renderSportGameSvg,
    renderSportGearSvg,
    renderSportMedalSvg,
    renderSportSceneSvg,
    playSportCheerCue,
  };
}
