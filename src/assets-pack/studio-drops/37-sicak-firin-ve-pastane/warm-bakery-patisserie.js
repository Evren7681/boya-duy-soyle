/**
 * Boya · Duy · Söyle — Studio Drop Paket 37
 * Bobo'nun Sıcak Fırını & Masal Pastanesi (16 SVG)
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

const WRAP_ICON = (id, inner, bgFill = '#FFF6EA', ringFill = '#F3DFC5') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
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
      <stop offset="0%" stop-color="#FFE9C8"/>
      <stop offset="55%" stop-color="#FFF5E6"/>
      <stop offset="100%" stop-color="#F6DFC2"/>
    </linearGradient>
    <linearGradient id="${id}_wood" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E7BA8A"/>
      <stop offset="100%" stop-color="#CFA06F"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

export const BAKERY_TREATS_6 = [
  {
    id: 'sesame_simit',
    tr: 'Susamlı Simit',
    en: 'Sesame Simit',
    aroma: 'Çıtır & Sıcak',
    accent: '#E3A45B',
    noteFreq: 523.25,
    storyCue: 'Fırından taze çıktı, çıtır susamlar dans ediyor!',
    svgFile: 'bakery-treat-sesame-simit.svg',
  },
  {
    id: 'berry_cupcake',
    tr: 'Çilekli Kapkek',
    en: 'Berry Cupcake',
    aroma: 'Tatlı & Yumuşak',
    accent: '#F09BA8',
    noteFreq: 587.33,
    storyCue: 'Pembe krema tepesinde minik bir çilek gülümsüyor!',
    svgFile: 'bakery-treat-berry-cupcake.svg',
  },
  {
    id: 'smiling_croissant',
    tr: 'Gülümseyen Kruvasan',
    en: 'Smiling Croissant',
    aroma: 'Tereyağlı & Kat Kat',
    accent: '#E9B168',
    noteFreq: 659.25,
    storyCue: 'Hilal gibi kıvrılmış, sabah güneşi kadar sıcacık!',
    svgFile: 'bakery-treat-smiling-croissant.svg',
  },
  {
    id: 'cookie_friend',
    tr: 'Tarçınlı Kurabiye',
    en: 'Cinnamon Cookie',
    aroma: 'Tarçınlı & Neşeli',
    accent: '#D69964',
    noteFreq: 698.46,
    storyCue: 'Küçük kakao damlalarıyla paylaşmaya hazır!',
    svgFile: 'bakery-treat-cookie-friend.svg',
  },
  {
    id: 'warm_bread_loaf',
    tr: 'Köy Ekmeği',
    en: 'Warm Bread Loaf',
    aroma: 'Doyurucu & Mis',
    accent: '#D89E63',
    noteFreq: 783.99,
    storyCue: 'Üstünden incecik sıcak buhar yükseliyor.',
    svgFile: 'bakery-treat-warm-bread-loaf.svg',
  },
  {
    id: 'fruit_tart',
    tr: 'Meyveli Tartolet',
    en: 'Fruit Tart',
    aroma: 'Meyveli & Ferah',
    accent: '#F3B46C',
    noteFreq: 880.0,
    storyCue: 'Yaban mersini, şeftali ve kivi renk şöleni!',
    svgFile: 'bakery-treat-fruit-tart.svg',
  },
];

export const BAKERY_TOOLS_6 = [
  {
    id: 'rolling_pin',
    tr: 'Ahşap Merdane',
    en: 'Wooden Rolling Pin',
    action: 'Hamuru Nazikçe Aç',
    accent: '#D7A474',
    noteFreq: 440.0,
    svgFile: 'bakery-tool-rolling-pin.svg',
  },
  {
    id: 'balloon_whisk',
    tr: 'Çırpıcı Tel',
    en: 'Balloon Whisk',
    action: 'Kremayı Köpürt',
    accent: '#9AB8C2',
    noteFreq: 493.88,
    svgFile: 'bakery-tool-balloon-whisk.svg',
  },
  {
    id: 'piping_bag',
    tr: 'Krema Torbası',
    en: 'Piping Bag',
    action: 'Yıldız Süsleme Yap',
    accent: '#F1A4B4',
    noteFreq: 554.37,
    svgFile: 'bakery-tool-piping-bag.svg',
  },
  {
    id: 'oven_peel',
    tr: 'Fırın Küreği',
    en: 'Wooden Oven Peel',
    action: 'Ekmeği Güvenle Çıkar',
    accent: '#C99663',
    noteFreq: 622.25,
    svgFile: 'bakery-tool-oven-peel.svg',
  },
  {
    id: 'oven_mitt',
    tr: 'Fırın Eldiveni',
    en: 'Quilted Oven Mitt',
    action: 'Minik Elleri Koru',
    accent: '#E88C7D',
    noteFreq: 659.25,
    svgFile: 'bakery-tool-oven-mitt.svg',
  },
  {
    id: 'flour_sifter',
    tr: 'Un Eleği',
    en: 'Flour Sifter',
    action: 'Kar Gibi Un Ele',
    accent: '#9FC4B5',
    noteFreq: 739.99,
    svgFile: 'bakery-tool-flour-sifter.svg',
  },
];

export const BAKERY_EXTRAS_2 = [
  {
    id: 'ribbon_pastry_box',
    tr: 'Kurdeleli Pasta Kutusu',
    en: 'Ribbon Pastry Box',
    subtitle: 'Arkadaşına Hediye Paketi',
    accent: '#F4A9B8',
    noteFreq: 783.99,
    svgFile: 'bakery-extra-ribbon-pastry-box.svg',
  },
  {
    id: 'milk_pitcher',
    tr: 'Sıcak Süt Sürahisi',
    en: 'Warm Milk Pitcher',
    subtitle: 'Kurabiyenin En İyi Dostu',
    accent: '#9BC1D8',
    noteFreq: 880.0,
    svgFile: 'bakery-extra-milk-pitcher.svg',
  },
];

export const BAKERY_SCENES_2 = [
  {
    id: 'warm_morning_bakery',
    tr: 'Bobo’nun Sabah Fırını',
    en: 'Bobo Warm Morning Bakery',
    mood: 'Sabah Güneşi & Taş Fırın',
    svgFile: 'bakery-scene-warm-morning-bakery.svg',
  },
  {
    id: 'garden_pastry_terrace',
    tr: 'Çiçekli Pastane Terası',
    en: 'Flower Pastry Terrace',
    mood: 'Bahçede Paylaşım Sofrası',
    svgFile: 'bakery-scene-garden-pastry-terrace.svg',
  },
];

export function renderBakeryTreatSvg(id) {
  switch (id) {
    case 'sesame_simit':
      return WRAP_ICON(
        'p37_simit',
        `
        <ellipse cx="120" cy="186" rx="64" ry="12" fill="#E9D2B5"/>
        <path d="M120 50 C162 50 192 80 192 122 C192 164 162 192 120 192 C78 192 48 164 48 122 C48 80 78 50 120 50 Z M120 84 C98 84 82 100 82 122 C82 144 98 158 120 158 C142 158 158 144 158 122 C158 100 142 84 120 84 Z" fill="#E3A154" stroke="#3D322C" stroke-width="5.5" fill-rule="evenodd"/>
        <path d="M72 86 C86 68 106 60 126 62" fill="none" stroke="#F6CE8E" stroke-width="7"/>
        <path d="M158 76 C174 92 180 112 178 134" fill="none" stroke="#C8813B" stroke-width="5"/>
        <path d="M62 134 C66 156 84 174 106 178" fill="none" stroke="#C8813B" stroke-width="5"/>
        <path d="M90 68 L98 78 M124 58 L128 70 M156 72 L148 82 M174 102 L164 108 M174 140 L162 138 M148 172 L142 162 M114 182 L116 170 M80 166 L88 158 M62 132 L72 130 M64 96 L76 102" stroke="#3D322C" stroke-width="3.5" opacity="0.45"/>
        <g fill="#FFF5DA" stroke="#3D322C" stroke-width="1.8">
          <ellipse cx="104" cy="68" rx="4.5" ry="2.4" transform="rotate(-24 104 68)"/>
          <ellipse cx="138" cy="67" rx="4.5" ry="2.4" transform="rotate(18 138 67)"/>
          <ellipse cx="166" cy="92" rx="4.5" ry="2.4" transform="rotate(52 166 92)"/>
          <ellipse cx="172" cy="126" rx="4.5" ry="2.4" transform="rotate(86 172 126)"/>
          <ellipse cx="154" cy="160" rx="4.5" ry="2.4" transform="rotate(-40 154 160)"/>
          <ellipse cx="122" cy="174" rx="4.5" ry="2.4"/>
          <ellipse cx="88" cy="162" rx="4.5" ry="2.4" transform="rotate(35 88 162)"/>
          <ellipse cx="66" cy="126" rx="4.5" ry="2.4" transform="rotate(80 66 126)"/>
          <ellipse cx="74" cy="90" rx="4.5" ry="2.4" transform="rotate(-48 74 90)"/>
        </g>
        <path d="M98 38 C94 30 100 24 96 18 M122 34 C118 26 124 20 120 14 M144 40 C140 32 146 26 142 20" fill="none" stroke="#D89B63" stroke-width="3.2" opacity="0.7"/>
        `,
        '#FFF6E8',
        '#F2D9B8'
      );

    case 'berry_cupcake':
      return WRAP_ICON(
        'p37_cupcake',
        `
        <ellipse cx="120" cy="192" rx="58" ry="11" fill="#EBD0D5"/>
        <path d="M74 132 L166 132 L154 186 C152 192 146 194 120 194 C94 194 88 192 86 186 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="5"/>
        <path d="M94 134 L100 190 M120 134 L120 192 M146 134 L140 190" stroke="#7FB1A4" stroke-width="4"/>
        <path d="M62 132 C58 108 78 96 96 98 C90 80 106 66 126 68 C144 70 154 84 150 96 C168 96 182 110 176 132 C170 142 70 142 62 132 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="5"/>
        <path d="M78 122 C96 112 144 112 162 122" fill="none" stroke="#FFE0E7" stroke-width="6"/>
        <path d="M120 44 C132 44 140 54 136 66 C132 76 125 82 120 82 C115 82 108 76 104 66 C100 54 108 44 120 44 Z" fill="#E86E78" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M110 46 C116 38 124 38 130 46" fill="#7DB584" stroke="#3D322C" stroke-width="3.5"/>
        <circle cx="104" cy="156" r="3.5" fill="#3D322C"/>
        <circle cx="136" cy="156" r="3.5" fill="#3D322C"/>
        <path d="M112 164 C116 170 124 170 128 164" fill="none" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="94" cy="162" r="5" fill="#F29EB0" opacity="0.65"/>
        <circle cx="146" cy="162" r="5" fill="#F29EB0" opacity="0.65"/>
        <circle cx="88" cy="108" r="3.2" fill="#FFF3B8"/>
        <circle cx="152" cy="106" r="3.2" fill="#BCE3D4"/>
        <circle cx="122" cy="94" r="3.2" fill="#FFF3B8"/>
        `,
        '#FFF3F5',
        '#F5D2DA'
      );

    case 'smiling_croissant':
      return WRAP_ICON(
        'p37_croissant',
        `
        <ellipse cx="120" cy="182" rx="68" ry="12" fill="#ECD8BE"/>
        <path d="M52 152 C44 128 58 98 84 86 C104 76 136 76 156 86 C182 98 196 128 188 152 C182 164 166 164 156 152 C142 138 98 138 84 152 C74 164 58 164 52 152 Z" fill="#EDB464" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M88 86 C80 106 80 128 88 146 M152 86 C160 106 160 128 152 146" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M64 114 C62 128 66 142 74 152 M176 114 C178 128 174 142 166 152" fill="none" stroke="#C9873E" stroke-width="4"/>
        <path d="M98 92 C110 86 130 86 142 92" fill="none" stroke="#FCE0A6" stroke-width="6"/>
        <circle cx="108" cy="112" r="3.8" fill="#3D322C"/>
        <circle cx="132" cy="112" r="3.8" fill="#3D322C"/>
        <path d="M113 122 C117 128 123 128 127 122" fill="none" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="98" cy="118" r="5" fill="#F09E8E" opacity="0.55"/>
        <circle cx="142" cy="118" r="5" fill="#F09E8E" opacity="0.55"/>
        `,
        '#FFF8EC',
        '#F2DCB8'
      );

    case 'cookie_friend':
      return WRAP_ICON(
        'p37_cookie',
        `
        <ellipse cx="120" cy="190" rx="58" ry="11" fill="#EBD7C2"/>
        <path d="M120 52 C146 50 176 66 184 96 C192 124 182 160 158 176 C132 192 94 190 72 170 C50 150 48 112 62 86 C74 62 96 54 120 52 Z" fill="#DCA068" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M78 76 C94 64 118 60 140 66" fill="none" stroke="#F4C795" stroke-width="6"/>
        <circle cx="88" cy="86" r="7" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="152" cy="84" r="6.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="164" cy="134" r="7.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="82" cy="144" r="6.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="122" cy="166" r="6" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="105" cy="114" r="4.2" fill="#3D322C"/>
        <circle cx="135" cy="114" r="4.2" fill="#3D322C"/>
        <path d="M111 128 C116 135 124 135 129 128" fill="none" stroke="#3D322C" stroke-width="4"/>
        <circle cx="94" cy="122" r="5.5" fill="#F09A8E" opacity="0.6"/>
        <circle cx="146" cy="122" r="5.5" fill="#F09A8E" opacity="0.6"/>
        `,
        '#FFF6ED',
        '#EED5BE'
      );

    case 'warm_bread_loaf':
      return WRAP_ICON(
        'p37_bread',
        `
        <ellipse cx="120" cy="186" rx="70" ry="12" fill="#EBD6BD"/>
        <path d="M52 146 C50 100 78 76 120 76 C162 76 190 100 188 146 C188 166 172 176 120 176 C68 176 52 166 52 146 Z" fill="#DDA063" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M58 144 C78 156 162 156 182 144" fill="none" stroke="#B97B42" stroke-width="4.5"/>
        <path d="M84 96 C92 108 102 114 114 116" fill="none" stroke="#F7D8A8" stroke-width="7"/>
        <path d="M112 88 C122 100 132 106 144 108" fill="none" stroke="#F7D8A8" stroke-width="7"/>
        <path d="M140 94 C148 104 156 110 166 112" fill="none" stroke="#F7D8A8" stroke-width="6"/>
        <path d="M86 98 C94 108 102 112 112 114 M114 90 C122 100 130 104 140 106 M142 96 C150 104 156 108 164 110" fill="none" stroke="#3D322C" stroke-width="3.2"/>
        <path d="M96 60 C92 50 100 42 96 34 M120 56 C116 46 124 38 120 30 M144 60 C140 50 148 42 144 34" fill="none" stroke="#D9A06B" stroke-width="3.5" opacity="0.75"/>
        `,
        '#FFF7EC',
        '#EFD8BC'
      );

    case 'fruit_tart':
    default:
      return WRAP_ICON(
        'p37_tart',
        `
        <ellipse cx="120" cy="186" rx="68" ry="12" fill="#EBD8C3"/>
        <path d="M56 130 L184 130 L170 174 C166 182 154 184 120 184 C86 184 74 182 70 174 Z" fill="#E3AA6B" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M54 130 C54 118 66 116 74 124 C82 116 94 116 102 124 C110 116 122 116 130 124 C138 116 150 116 158 124 C166 116 178 118 186 130 Z" fill="#F4C586" stroke="#3D322C" stroke-width="4.5"/>
        <ellipse cx="120" cy="118" rx="54" ry="16" fill="#FFF2CA" stroke="#3D322C" stroke-width="4"/>
        <circle cx="92" cy="108" r="14" fill="#90C78B" stroke="#3D322C" stroke-width="4"/>
        <circle cx="92" cy="108" r="5" fill="#E8F6DF"/>
        <path d="M110 92 C122 80 142 86 144 104 C134 116 112 114 110 92 Z" fill="#F29B6B" stroke="#3D322C" stroke-width="4"/>
        <circle cx="148" cy="108" r="12" fill="#7D8EC4" stroke="#3D322C" stroke-width="4"/>
        <circle cx="118" cy="116" r="11" fill="#E97582" stroke="#3D322C" stroke-width="4"/>
        <path d="M126 76 C136 66 148 70 144 82 C136 86 128 84 126 76 Z" fill="#78B27E" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#FFF8EE',
        '#F0DAC0'
      );
  }
}

export function renderBakeryToolSvg(id) {
  switch (id) {
    case 'rolling_pin':
      return WRAP_ICON(
        'p37_pin',
        `
        <g transform="rotate(-28 120 120)">
          <rect x="28" y="108" width="28" height="24" rx="11" fill="#C48F5C" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="184" y="108" width="28" height="24" rx="11" fill="#C48F5C" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="52" y="94" width="136" height="52" rx="18" fill="#E5B480" stroke="#3D322C" stroke-width="5.2"/>
          <path d="M68 108 L172 108" stroke="#F8DCBA" stroke-width="6"/>
          <path d="M74 128 C98 122 142 134 166 126" fill="none" stroke="#C5905D" stroke-width="3.5"/>
        </g>
        <circle cx="176" cy="176" r="8" fill="#FFFFFF" stroke="#E5D5C0" stroke-width="2.5"/>
        <circle cx="160" cy="186" r="5" fill="#FFFFFF" stroke="#E5D5C0" stroke-width="2"/>
        `,
        '#FFF7EE',
        '#EED9C0'
      );

    case 'balloon_whisk':
      return WRAP_ICON(
        'p37_whisk',
        `
        <g transform="rotate(-34 120 120)">
          <rect x="108" y="138" width="24" height="66" rx="12" fill="#9BC3B5" stroke="#3D322C" stroke-width="5"/>
          <circle cx="120" cy="190" r="4.5" fill="#FFF7EE" stroke="#3D322C" stroke-width="3"/>
          <rect x="106" y="128" width="28" height="14" rx="6" fill="#D2DCE2" stroke="#3D322C" stroke-width="4"/>
          <path d="M120 128 C84 114 78 52 120 38 C162 52 156 114 120 128 Z" fill="none" stroke="#3D322C" stroke-width="4.5"/>
          <path d="M120 128 C96 108 94 56 120 40 C146 56 144 108 120 128 Z" fill="none" stroke="#6E828E" stroke-width="3.8"/>
          <path d="M120 128 L120 40" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        <circle cx="72" cy="74" r="6" fill="#FCE6B4"/>
        <circle cx="174" cy="164" r="5" fill="#FCE6B4"/>
        `,
        '#F4FAF8',
        '#D2E7DF'
      );

    case 'piping_bag':
      return WRAP_ICON(
        'p37_piping',
        `
        <g transform="rotate(-24 120 120)">
          <path d="M76 58 L164 58 L128 164 L112 164 Z" fill="#F9C5D2" stroke="#3D322C" stroke-width="5"/>
          <path d="M84 82 L154 82 M94 108 L146 108 M102 134 L138 134" stroke="#FFFFFF" stroke-width="5" opacity="0.65"/>
          <path d="M110 162 L130 162 L126 184 L114 184 Z" fill="#D5DFE6" stroke="#3D322C" stroke-width="4.2"/>
          <path d="M76 58 C88 42 152 42 164 58" fill="#F29EB4" stroke="#3D322C" stroke-width="4.8"/>
        </g>
        <path d="M156 168 C164 156 184 160 184 174 C184 188 164 194 154 184 C148 178 152 172 156 168 Z" fill="#FFF0C8" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF4F7',
        '#F4D2DD'
      );

    case 'oven_peel':
      return WRAP_ICON(
        'p37_peel',
        `
        <g transform="rotate(-32 120 120)">
          <rect x="111" y="138" width="18" height="72" rx="9" fill="#C99664" stroke="#3D322C" stroke-width="4.8"/>
          <path d="M70 54 C70 40 170 40 170 54 L164 134 C162 142 152 146 120 146 C88 146 78 142 76 134 Z" fill="#E6B885" stroke="#3D322C" stroke-width="5.2"/>
          <path d="M86 64 L86 128 M120 56 L120 132 M154 64 L154 128" stroke="#CFA06E" stroke-width="3.5"/>
          <circle cx="120" cy="196" r="4" fill="#FFF7EE" stroke="#3D322C" stroke-width="2.8"/>
        </g>
        `,
        '#FFF8EE',
        '#EEDAC0'
      );

    case 'oven_mitt':
      return WRAP_ICON(
        'p37_mitt',
        `
        <path d="M84 188 L156 188 L156 108 C156 72 138 52 114 52 C88 52 72 72 72 106 L72 118 C58 114 48 124 52 138 C56 150 68 156 84 158 Z" fill="#EE9686" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="78" y="170" width="84" height="22" rx="9" fill="#FFF2DC" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M86 84 L144 126 M84 114 L146 156 M142 82 L84 124 M144 112 L94 152" stroke="#D97C6C" stroke-width="3.2" opacity="0.7"/>
        <path d="M156 176 C168 170 176 178 170 188 C166 194 158 190 156 186" fill="none" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF5F2',
        '#F4D5CC'
      );

    case 'flour_sifter':
    default:
      return WRAP_ICON(
        'p37_sifter',
        `
        <path d="M74 74 L160 74 L152 152 L82 152 Z" fill="#A8CFC0" stroke="#3D322C" stroke-width="5.2"/>
        <ellipse cx="117" cy="74" rx="43" ry="11" fill="#FFF7EB" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M158 92 C182 92 186 134 154 136" fill="none" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M88 152 L146 152" stroke="#3D322C" stroke-width="4"/>
        <path d="M90 112 L144 112" stroke="#7BA796" stroke-width="4"/>
        <g fill="#FFFFFF" stroke="#D8C8B4" stroke-width="2">
          <circle cx="96" cy="170" r="4"/>
          <circle cx="116" cy="176" r="4.5"/>
          <circle cx="136" cy="168" r="4"/>
          <circle cx="106" cy="190" r="3.8"/>
          <circle cx="128" cy="192" r="4"/>
        </g>
        `,
        '#F4FAF7',
        '#D2E6DC'
      );
  }
}

export function renderBakeryExtraSvg(id) {
  if (id === 'ribbon_pastry_box') {
    return WRAP_ICON(
      'p37_box',
      `
      <ellipse cx="120" cy="190" rx="70" ry="12" fill="#EBD5DC"/>
      <rect x="54" y="102" width="132" height="82" rx="14" fill="#FFF3E4" stroke="#3D322C" stroke-width="5.2"/>
      <rect x="46" y="84" width="148" height="26" rx="10" fill="#FAD0DC" stroke="#3D322C" stroke-width="5"/>
      <rect x="108" y="84" width="24" height="100" fill="#EA8FA8" stroke="#3D322C" stroke-width="4"/>
      <path d="M120 84 C98 54 74 68 88 84 Z M120 84 C142 54 166 68 152 84 Z" fill="#F29DB4" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="120" cy="84" r="8" fill="#E47E9A" stroke="#3D322C" stroke-width="4"/>
      `,
      '#FFF4F7',
      '#F3D4DE'
    );
  }
  return WRAP_ICON(
    'p37_pitcher',
    `
    <ellipse cx="120" cy="190" rx="56" ry="11" fill="#D7E5EE"/>
    <path d="M84 72 C76 72 72 64 80 60 L152 60 C158 60 158 72 148 76 L156 172 C156 184 146 190 118 190 C90 190 80 184 80 172 Z" fill="#FDFBF7" stroke="#3D322C" stroke-width="5.2"/>
    <path d="M150 92 C180 94 182 148 154 154" fill="none" stroke="#3D322C" stroke-width="5.5"/>
    <path d="M84 114 C102 108 134 120 152 114 L154 170 C154 182 144 186 118 186 C92 186 82 182 82 170 Z" fill="#B9D9EA" opacity="0.55"/>
    <path d="M84 142 L152 142 M84 158 L152 158" stroke="#8FB7D0" stroke-width="4"/>
    `,
    '#F3F9FC',
    '#D0E3EF'
  );
}

export function renderBakerySceneSvg(id) {
  if (id === 'warm_morning_bakery') {
    return WRAP_SCENE(
      'p37_scene_morning',
      `
      <rect width="1280" height="720" fill="url(#p37_scene_morning_sky)"/>
      <rect x="0" y="0" width="1280" height="470" fill="#FFF3E0"/>
      <rect x="0" y="468" width="1280" height="252" fill="#F0D7BA"/>
      <rect x="92" y="76" width="276" height="240" rx="28" fill="#DDF0F8" stroke="#3D322C" stroke-width="6"/>
      <circle cx="176" cy="146" r="38" fill="#FCE094"/>
      <path d="M94 268 C158 240 232 246 366 266 L366 314 L94 314 Z" fill="#BBD8A4"/>
      <line x1="230" y1="76" x2="230" y2="316" stroke="#3D322C" stroke-width="5"/>
      <line x1="92" y1="196" x2="368" y2="196" stroke="#3D322C" stroke-width="5"/>
      <path d="M446 470 L446 250 C446 138 526 88 640 88 C754 88 834 138 834 250 L834 470 Z" fill="#E8C9AE" stroke="#3D322C" stroke-width="6.5"/>
      <path d="M518 470 L518 292 C518 220 570 184 640 184 C710 184 762 220 762 292 L762 470 Z" fill="#6F4C3E" stroke="#3D322C" stroke-width="6"/>
      <path d="M542 468 C552 384 596 350 640 350 C684 350 728 384 738 468 Z" fill="#F4A261"/>
      <path d="M582 468 C592 414 618 394 640 394 C662 394 688 414 698 468 Z" fill="#FFE08C"/>
      <rect x="910" y="148" width="290" height="22" rx="10" fill="#CFA06F" stroke="#3D322C" stroke-width="5"/>
      <rect x="910" y="280" width="290" height="22" rx="10" fill="#CFA06F" stroke="#3D322C" stroke-width="5"/>
      <ellipse cx="976" cy="126" rx="44" ry="24" fill="#DDA063" stroke="#3D322C" stroke-width="4.5"/>
      <ellipse cx="1084" cy="126" rx="44" ry="24" fill="#E5AE6E" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="964" cy="252" r="26" fill="#E3A154" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="964" cy="252" r="10" fill="#FFF3E0" stroke="#3D322C" stroke-width="3.5"/>
      <circle cx="1050" cy="252" r="26" fill="#E3A154" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="1050" cy="252" r="10" fill="#FFF3E0" stroke="#3D322C" stroke-width="3.5"/>
      <path d="M1110 278 L1158 278 L1152 246 L1116 246 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="4"/>
      <path d="M1108 248 C1114 224 1154 224 1160 248 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="4"/>
      <rect x="52" y="458" width="1176" height="44" rx="16" fill="url(#p37_scene_morning_wood)" stroke="#3D322C" stroke-width="6"/>
      <rect x="78" y="502" width="1124" height="180" rx="18" fill="#F7E4CC" stroke="#3D322C" stroke-width="5.5"/>
      <path d="M260 504 L260 680 M450 504 L450 680 M640 504 L640 680 M830 504 L830 680 M1020 504 L1020 680" stroke="#E2C4A2" stroke-width="4"/>
      <path d="M36 44 Q640 112 1244 44" fill="none" stroke="#3D322C" stroke-width="4"/>
      <polygon points="150,58 190,62 168,104" fill="#F4A9B8" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="310,72 352,74 330,116" fill="#FCE094" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="928,74 970,72 950,116" fill="#A9D3C7" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="1090,62 1130,58 1112,104" fill="#F4A9B8" stroke="#3D322C" stroke-width="3.5"/>
      `
    );
  }

  return WRAP_SCENE(
    'p37_scene_terrace',
    `
    <rect width="1280" height="720" fill="#E4F4FA"/>
    <circle cx="1090" cy="128" r="56" fill="#FCE397"/>
    <path d="M0 440 C260 390 520 404 780 424 C980 440 1140 412 1280 430 L1280 720 L0 720 Z" fill="#C7DFA9"/>
    <rect x="0" y="514" width="1280" height="206" fill="#EBDAC2" stroke="#3D322C" stroke-width="5"/>
    <path d="M60 80 L1220 80 L1254 220 L26 220 Z" fill="#FFF5EA" stroke="#3D322C" stroke-width="6"/>
    <path d="M180 80 L280 80 L268 220 L164 220 Z M420 80 L520 80 L516 220 L412 220 Z M660 80 L760 80 L764 220 L660 220 Z M900 80 L1000 80 L1012 220 L908 220 Z" fill="#F3A6B6" opacity="0.82"/>
    <path d="M26 220 Q92 256 158 220 Q224 256 290 220 Q356 256 422 220 Q488 256 554 220 Q620 256 686 220 Q752 256 818 220 Q884 256 950 220 Q1016 256 1082 220 Q1148 256 1214 220 Q1234 236 1254 220" fill="#FFF5EA" stroke="#3D322C" stroke-width="5.5"/>
    <path d="M120 490 L196 490 L184 556 L132 556 Z" fill="#DF9C76" stroke="#3D322C" stroke-width="5"/>
    <circle cx="158" cy="456" r="24" fill="#F4A9B8" stroke="#3D322C" stroke-width="4"/>
    <circle cx="158" cy="456" r="8" fill="#FCE094"/>
    <path d="M1084 490 L1160 490 L1148 556 L1096 556 Z" fill="#DF9C76" stroke="#3D322C" stroke-width="5"/>
    <circle cx="1122" cy="456" r="24" fill="#A9D3C7" stroke="#3D322C" stroke-width="4"/>
    <circle cx="1122" cy="456" r="8" fill="#FCE094"/>
    <ellipse cx="640" cy="542" rx="280" ry="52" fill="#FFF6EC" stroke="#3D322C" stroke-width="6"/>
    <path d="M406 560 L406 672 M874 560 L874 672 M640 594 L640 688" stroke="#3D322C" stroke-width="9"/>
    <ellipse cx="640" cy="526" rx="112" ry="22" fill="#FAD2DD" stroke="#3D322C" stroke-width="4.5"/>
    <path d="M582 518 C590 486 690 486 698 518 Z" fill="#F2B86A" stroke="#3D322C" stroke-width="4.5"/>
    `
  );
}

export function playBakeryDingCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.38);
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_BAKERY_PACK37 = {
    BAKERY_TREATS_6,
    BAKERY_TOOLS_6,
    BAKERY_EXTRAS_2,
    BAKERY_SCENES_2,
    renderBakeryTreatSvg,
    renderBakeryToolSvg,
    renderBakeryExtraSvg,
    renderBakerySceneSvg,
    playBakeryDingCue,
  };
}
