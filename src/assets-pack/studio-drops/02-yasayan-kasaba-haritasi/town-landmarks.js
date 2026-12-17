/**
 * Boya · Duy · Söyle — Paket 02: Bobo'nun Yaşayan Kasabası — 6 Ana Durak & sir.js Sürprizleri
 * Klasör: src/assets-pack/studio-drops/02-yasayan-kasaba-haritasi/
 *
 * Sanat İncili: #3D322C organik kontur, Calm Tech pastel palet, duraklara özel mikro-yaşam işaretleri
 * (Sihirli Garaj baca bulutçukları, Masal Ağaç Evi sallanan fener, İyilik Bahçesi dönen rüzgâr gülü).
 */

export const TOWN_INK = '#3D322C';

export const TOWN_STOPS_6 = Object.freeze([
  {
    id: 'paint_studio',
    assetSlot: 'town.stop.paint_studio',
    trName: 'Boya Atölyesi',
    enName: 'Paint Studio',
    xPercent: 13,
    yPercent: 56,
    targetScreen: 'boyama',
    ageMode: 'all',
    boboPose: 'idle_wave',
    microLifeTr: 'Çatıdaki renkli fırça rüzgârda hafifçe sallanır',
    lineTr: 'Boya Atölyesi hazır! Bugün hangi rengi seçelim?',
    lineEn: 'The Paint Studio is open! Which color shall we choose?',
  },
  {
    id: 'story_treehouse',
    assetSlot: 'town.stop.story_treehouse',
    trName: 'Masal Ağaç Evi',
    enName: 'Story Treehouse',
    xPercent: 30,
    yPercent: 44,
    targetScreen: 'masal',
    ageMode: 'all',
    boboPose: 'curious_peek',
    microLifeTr: 'Daldan sarkan sıcak fener usulca sallanır',
    lineTr: 'Ağaç evin feneri yanıyor, yeni bir masal dinleyelim mi?',
    lineEn: 'The treehouse lantern is glowing—shall we play a story?',
  },
  {
    id: 'kindness_terrarium',
    assetSlot: 'town.stop.kindness_terrarium',
    trName: 'İyilik Bahçesi & Teraryum',
    enName: 'Kindness Terrarium',
    xPercent: 48,
    yPercent: 58,
    targetScreen: 'teraryum',
    ageMode: 'all',
    boboPose: 'proud_clap',
    microLifeTr: 'Bahçedeki pastel rüzgâr gülü yavaşça döner',
    lineTr: 'Bak! Boyadığın dostlar İyilik Bahçesi’nde seni bekliyor!',
    lineEn: 'Look! Your painted friends are waiting in the garden!',
  },
  {
    id: 'play_square',
    assetSlot: 'town.stop.play_square',
    trName: 'Oyun Meydanı',
    enName: 'Play Square',
    xPercent: 65,
    yPercent: 47,
    targetScreen: 'oyun',
    ageMode: 'all',
    boboPose: 'happy_jump',
    microLifeTr: 'Meydandaki pastel bayraklar esintide dalgalanır',
    lineTr: 'Oyun Meydanı’nda renkli sürprizler ve müzik var!',
    lineEn: 'Playful games and cheerful colors await in the square!',
  },
  {
    id: 'art_museum',
    assetSlot: 'town.stop.art_museum',
    trName: 'Sanat Müzesi',
    enName: 'Art Museum',
    xPercent: 79,
    yPercent: 58,
    targetScreen: 'muze',
    ageMode: 'all',
    boboPose: 'celebrate_dance',
    microLifeTr: 'Kubbe üstündeki yıldız bayrağı parıldar',
    lineTr: 'Senin bütün harika resimlerin Sanat Müzesi’nde parlıyor!',
    lineEn: 'All your wonderful paintings shine in the Art Museum!',
  },
  {
    id: 'magic_garage',
    assetSlot: 'town.stop.magic_garage',
    trName: 'Sihirli Garaj',
    enName: 'Magic Garage',
    xPercent: 91,
    yPercent: 52,
    targetScreen: 'garaj',
    ageMode: 'all',
    boboPose: 'surprised',
    microLifeTr: 'Garaj bacasından minik pastel boya bulutçukları çıkar',
    lineTr: 'Düt düüt! Sihirli Garaj’da araç yıkayıp boyayalım mı?',
    lineEn: 'Beep beep! Ready to wash and paint in the Magic Garage?',
  },
]);

export const TOWN_SECRETS_5 = Object.freeze([
  { id: 'secret_hollow_bunny', xPercent: 26, yPercent: 60, wordEn: 'little bunny', wordTr: 'minik tavşan', reactionTr: 'Ağaç kovuğundan utangaç bir tavşan el salladı!' },
  { id: 'secret_pond_frog', xPercent: 43, yPercent: 77, wordEn: 'happy frog', wordTr: 'neşeli kurbağa', reactionTr: 'Vrak! Nilüfer yaprağındaki kurbağa zıpladı!' },
  { id: 'secret_cloud_rainbow', xPercent: 56, yPercent: 20, wordEn: 'rainbow cloud', wordTr: 'gökkuşağı bulutu', reactionTr: 'Buluta dokundun, gökyüzünde mini gökkuşağı açtı!' },
  { id: 'secret_garden_firefly', xPercent: 72, yPercent: 76, wordEn: 'firefly', wordTr: 'ateşböceği', reactionTr: 'Altın ateşböceği çiçeklerin üstünde dans etti!' },
  { id: 'secret_garage_horn', xPercent: 92, yPercent: 68, wordEn: 'horn', wordTr: 'korna', reactionTr: 'Düt düüt! Garajın kapısından neşeli bir korna sesi geldi!' },
]);

export function renderStopArtwork(stopId, { u = 't02', nightGlow = false, animated = true } = {}) {
  const winFill = nightGlow ? '#F8DC98' : '#DDF0F8';
  const glowAura = nightGlow
    ? `<circle cx="0" cy="12" r="54" fill="#F2CC8F" opacity="0.22"/>`
    : '';

  switch (stopId) {
    case 'paint_studio':
      return `<g data-town-stop="paint_studio">
        ${glowAura}
        <!-- Cozy terracotta-roofed artist studio -->
        <path d="M-78 44 L-72 -18 L72 -18 L78 44 C78 52 70 56 60 56 L-60 56 C-70 56 -78 52 -78 44 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M-92 -12 C-66 -58 66 -58 92 -12 C94 -4 84 0 74 -4 L-74 -4 C-84 0 -94 -4 -92 -12 Z"
          fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Arched wooden door & sunny window -->
        <path d="M-16 56 L-16 14 C-16 -2 16 -2 16 14 L16 56 Z" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <circle cx="-46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="46" cy="16" r="15" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Palette roof sign + gently swaying brush micro-life -->
        <g transform="translate(0, -48)" class="${animated ? `${u}_sway` : ''}">
          <path d="M-26 2 C-30 -16 8 -26 26 -10 C34 -2 24 14 6 12 C-2 10 -4 18 -14 16 C-24 14 -24 8 -26 2 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <circle cx="-12" cy="-6" r="4.5" fill="#E07A5F"/>
          <circle cx="2" cy="-11" r="4.5" fill="#6BA3BE"/>
          <circle cx="15" cy="-4" r="4.5" fill="#81B29A"/>
          <circle cx="6" cy="4" r="4" fill="#B8A1D9"/>
        </g>
      </g>`;

    case 'story_treehouse':
      return `<g data-town-stop="story_treehouse">
        ${glowAura}
        <!-- Organic storybook oak trunk -->
        <path d="M-26 68 C-20 26 -18 -4 -24 -34 L24 -34 C18 -4 20 26 30 68 Z"
          fill="#B37D52" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Lush sage foliage canopy -->
        <path d="M-86 -34 C-102 -78 -56 -112 -14 -100 C8 -124 58 -118 72 -84 C104 -74 102 -28 68 -16 L-64 -16 C-86 -16 -84 -24 -86 -34 Z"
          fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="4.8" stroke-linejoin="round"/>
        <!-- Cozy wooden cabin tucked inside tree -->
        <path d="M-42 -10 L-38 -58 L38 -58 L42 -10 Z" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-54 -54 L0 -90 L54 -54 Z" fill="url(#${u}_coral)" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-34" r="14" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <!-- Wooden rope ladder -->
        <path d="M-12 -10 L-12 58 M12 -10 L12 58 M-12 6 L12 6 M-12 22 L12 22 M-12 38 L12 38"
          stroke="${TOWN_INK}" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Hanging glowing lantern micro-life -->
        <g transform="translate(66, -16)" class="${animated ? `${u}_lantern` : ''}">
          <path d="M0 0 L0 16" stroke="${TOWN_INK}" stroke-width="3"/>
          <circle cx="0" cy="24" r="16" fill="#F2CC8F" opacity="${nightGlow ? 0.55 : 0.28}"/>
          <path d="M-8 16 L8 16 L10 30 L-10 30 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        </g>
      </g>`;

    case 'kindness_terrarium':
      return `<g data-town-stop="kindness_terrarium">
        ${glowAura}
        <!-- Warm stone garden base -->
        <path d="M-86 48 C-86 32 86 32 86 48 L78 62 C30 70 -30 70 -78 62 Z"
          fill="#EBD6B7" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Glass storybook terrarium dome -->
        <path d="M-76 42 C-76 -46 76 -46 76 42 Z"
          fill="#6BA3BE" fill-opacity="${nightGlow ? 0.26 : 0.18}" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Mini tree & wildflowers inside dome -->
        <path d="M-8 40 L-6 12 L6 12 L8 40 Z" fill="#A8744F" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <path d="M-32 14 C-42 -8 -18 -26 0 -20 C22 -26 42 -6 30 14 Z" fill="url(#${u}_sage)" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-12" cy="-2" r="5.5" fill="#E07A5F"/><circle cx="14" cy="0" r="5.5" fill="#F2CC8F"/>
        <path d="M-48 -2 C-34 -24 -12 -32 12 -30" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <!-- Spinning pastel pinwheel (rüzgâr gülü) micro-life -->
        <g transform="translate(86, 44)">
          <path d="M0 16 L0 -26" stroke="${TOWN_INK}" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(0, -26)" class="${animated ? `${u}_spin` : ''}">
            <path d="M0 0 C-14 -14 -4 -24 4 -10 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 -14 24 -4 10 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C14 14 4 24 -4 10 Z" fill="#6BA3BE" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <path d="M0 0 C-14 14 -24 4 -10 -4 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6"/>
            <circle cx="0" cy="0" r="4" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="2.4"/>
          </g>
        </g>
      </g>`;

    case 'play_square':
      return `<g data-town-stop="play_square">
        ${glowAura}
        <!-- Festive poles & waving pastel bunting -->
        <path d="M-76 54 L-76 -40 M76 54 L76 -40" stroke="#A8744F" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M-76 -34 Q0 -4 76 -34" fill="none" stroke="${TOWN_INK}" stroke-width="3.4"/>
        <g class="${animated ? `${u}_sway` : ''}">
          <path d="M-56 -24 L-40 -20 L-50 -2 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M-24 -16 L-6 -14 L-16 4 Z" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M10 -14 L28 -16 L18 4 Z" fill="#81B29A" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M42 -20 L58 -24 L50 -2 Z" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
        <!-- Friendly curved pastel slide -->
        <path d="M-46 54 L-46 6 L-12 6 L-12 54" fill="none" stroke="${TOWN_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="#E07A5F" stroke-width="11" stroke-linecap="round"/>
        <path d="M-12 10 C12 12 22 44 54 48" fill="none" stroke="${TOWN_INK}" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Music xylophone bench -->
        <rect x="-32" y="34" width="44" height="14" rx="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3.6"/>
      </g>`;

    case 'art_museum':
      return `<g data-town-stop="art_museum">
        ${glowAura}
        <!-- Storybook domed museum -->
        <path d="M-62 -16 C-56 -64 56 -64 62 -16 Z" fill="url(#${u}_lavender)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-76 52 L-72 -16 L72 -16 L76 52 Z" fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Soft classical pillars & frame -->
        <rect x="-56" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="42" y="-12" width="14" height="60" rx="5" fill="#F6E2C0" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <rect x="-24" y="-4" width="48" height="34" rx="8" fill="${winFill}" stroke="${TOWN_INK}" stroke-width="3.8"/>
        <circle cx="-4" cy="12" r="8" fill="#F2CC8F"/>
        <path d="M-20 26 Q0 14 20 26" fill="#81B29A"/>
        <!-- Sparkling star finial -->
        <g transform="translate(0, -64)" class="${animated ? `${u}_twinkle` : ''}">
          <path d="M0 -14 L4 -4 L14 -3 L6 4 L8 14 L0 8 L-8 14 L-6 4 L-14 -3 L-4 -4 Z"
            fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
      </g>`;

    case 'magic_garage':
    default:
      return `<g data-town-stop="magic_garage">
        ${glowAura}
        <!-- Chimney puffing pastel paint-smoke clouds (micro-life!) -->
        <rect x="34" y="-56" width="18" height="34" rx="5" fill="#C98A54" stroke="${TOWN_INK}" stroke-width="4"/>
        <g class="${animated ? `${u}_puff` : ''}">
          <circle cx="44" cy="-68" r="10" fill="#FFFDF7" stroke="${TOWN_INK}" stroke-width="3" opacity="0.92"/>
          <circle cx="56" cy="-84" r="13" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="3" opacity="0.82"/>
          <circle cx="44" cy="-102" r="9" fill="#B8A1D9" stroke="${TOWN_INK}" stroke-width="2.6" opacity="0.72"/>
        </g>
        <!-- Rounded vintage Magic Garage -->
        <path d="M-76 54 L-74 -14 C-72 -44 72 -44 74 -14 L76 54 Z"
          fill="#FFF8EA" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M-84 -10 C-72 -50 72 -50 84 -10 Z"
          fill="url(#${u}_roof_sky)" stroke="${TOWN_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Wide arched garage bay with peeking friendly car bumper -->
        <path d="M-46 54 L-46 8 C-46 -12 46 -12 46 8 L46 54 Z"
          fill="#5E5048" stroke="${TOWN_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-34 52 C-32 24 32 24 34 52 Z" fill="#E07A5F" stroke="${TOWN_INK}" stroke-width="3.6"/>
        <circle cx="-16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <circle cx="16" cy="40" r="6" fill="#F2CC8F" stroke="${TOWN_INK}" stroke-width="2.6"/>
        <path d="M-6 43 Q0 48 6 43" fill="none" stroke="${TOWN_INK}" stroke-width="2.8" stroke-linecap="round"/>
      </g>`;
  }
}

/**
 * 6 duraktan birini bağımsız (self-contained) resimli kitap SVG dosyası olarak üretir.
 * @param {string} stopId
 * @param {{ nightGlow?: boolean, animated?: boolean, uid?: string }} [options]
 */
export function renderStandaloneStopSvg(stopId, { nightGlow = false, animated = true, uid = 'stop02' } = {}) {
  const stop = TOWN_STOPS_6.find((s) => s.id === stopId) || TOWN_STOPS_6[0];
  const u = `${uid}_${stop.id}`;
  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:center bottom;animation:${u}_ks 4.6s ease-in-out infinite}
        .${u}_lantern{transform-origin:0 0;animation:${u}_kl 3.8s ease-in-out infinite}
        .${u}_spin{animation:${u}_ksp 7s linear infinite}
        .${u}_twinkle{animation:${u}_kt 3.4s ease-in-out infinite}
        .${u}_puff{animation:${u}_kp 4.4s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kt{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes ${u}_kp{0%,100%{transform:translateY(0) scale(1);opacity:.9}50%{transform:translateY(-10px) scale(1.06);opacity:.65}}
        @media(prefers-reduced-motion:reduce){.${u}_sway,.${u}_lantern,.${u}_spin,.${u}_twinkle,.${u}_puff{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-130 -140 260 240" data-town-stop-card="${stop.id}" role="img" aria-label="${stop.trName}">
    <defs>
      <linearGradient id="${u}_coral" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#EB8E74"/><stop offset="100%" stop-color="#D4694D"/></linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/></linearGradient>
      <linearGradient id="${u}_roof_sky" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#89BCD4"/><stop offset="100%" stop-color="#5B92AD"/></linearGradient>
      <linearGradient id="${u}_lavender" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#CBB8E8"/><stop offset="100%" stop-color="#A68DC9"/></linearGradient>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="0" cy="64" rx="92" ry="18" fill="#81B29A" opacity="0.28"/>
      ${renderStopArtwork(stop.id, { u, nightGlow, animated })}
    </g>
  </svg>`;
}

