/**
 * Boya · Duy · Söyle — Paket 03b: Uyku Kitabı Sahneleri (Akşam Sakin Mod)
 * Klasör: src/assets-pack/studio-drops/03b-masal-sahneleri-uyku/
 *
 * - 4 adet 16:9 (1600×900) Akşam Sakin Modu uyku masalı arka planı
 * - Aşamalı Işık Kısma (Dim-to-Sleep: 'warm' | 'dim' | 'sleep', sure.js uyumlu)
 * - 5.2 saniyelik sakin nefes ritmine eşzamanlı Ay ışığı halesi ve bulut salınımı
 * - Bütünleşik bobo-slot & magic-loop-hero-slot + 16 çift dilli uyku hotspot'u
 * - Sanat İncili: Korkutucu siyah yok; yumuşak lavanta (#9C87C2), sakin gece mavisi (#557E99),
 *   fener sarısı (#F2CC8F), uyku adaçayı (#6B9982) ve #3D322C kontur.
 */

export const BEDTIME_INK = '#3D322C';
export const BEDTIME_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

export const BEDTIME_SCENES_4 = Object.freeze([
  {
    id: 'moon_cloud_bed',
    assetSlot: 'scene.bedtime.moon_cloud_bed',
    fileName: 'svg/bedtime-moon_cloud_bed.svg',
    trName: 'Ay Dede Bulut Yatağı',
    enName: 'Moon & Cloud Cradle',
    ritualTr: 'Sakinleşme & Esneme',
    ritualEn: 'Winding Down',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.sleepy_yawn',
    slots: {
      bobo: { x: 470, y: 660, xPercent: 29.4, yPercent: 73.3, width: 260, height: 260 },
      hero: { x: 1120, y: 650, xPercent: 70.0, yPercent: 72.2, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'moon_crescent', xPercent: 80, yPercent: 23, wordEn: 'sleepy moon', wordTr: 'uykulu ay dede', reactionTr: 'Ay Dede usulca göz kırptı: iyi geceler minik dost!' },
      { id: 'moon_star_pillow', xPercent: 50, yPercent: 69, wordEn: 'star pillow', wordTr: 'yıldız yastık', reactionTr: 'Yumuşacık yıldız yastık mışıl mışıl esnedi.' },
      { id: 'moon_bell_star', xPercent: 22, yPercent: 26, wordEn: 'lullaby star', wordTr: 'ninni yıldızı', reactionTr: 'Ninni yıldızı hafifçe parlayıp dinlenmeye geçti.' },
      { id: 'moon_blanket_cloud', xPercent: 52, yPercent: 83, wordEn: 'soft cloud', wordTr: 'pamuk bulut', reactionTr: 'Pamuk bulut sıcak bir yorgan gibi sarıldı.' },
    ],
  },
  {
    id: 'lantern_tent',
    assetSlot: 'scene.bedtime.lantern_tent',
    fileName: 'svg/bedtime-lantern_tent.svg',
    trName: 'Fenerli Uyku Çadırı',
    enName: 'Cozy Lantern Tent',
    ritualTr: 'Güven & Huzur',
    ritualEn: 'Warmth & Safety',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.pajama_ready',
    slots: {
      bobo: { x: 460, y: 700, xPercent: 28.8, yPercent: 77.8, width: 260, height: 260 },
      hero: { x: 1130, y: 695, xPercent: 70.6, yPercent: 77.2, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'tent_lantern', xPercent: 50, yPercent: 45, wordEn: 'warm lantern', wordTr: 'sıcak fener', reactionTr: 'Çadır fenerinin ışığı uyku için biraz daha kısıldı.' },
      { id: 'tent_owl', xPercent: 18, yPercent: 39, wordEn: 'sleepy owl', wordTr: 'uykulu baykuş', reactionTr: 'Huu huu… Minik baykuş dalında gözlerini kapattı.' },
      { id: 'tent_constellation', xPercent: 76, yPercent: 22, wordEn: 'twinkle stars', wordTr: 'uyku yıldızları', reactionTr: 'Yıldızlar gökyüzünde yavaşça nefes alıyor.' },
      { id: 'tent_mug', xPercent: 60, yPercent: 79, wordEn: 'warm milk', wordTr: 'ılık süt', reactionTr: 'Ilık süt fincanından huzurlu bir sıcaklık yayıldı.' },
    ],
  },
  {
    id: 'starry_window',
    assetSlot: 'scene.bedtime.starry_window',
    fileName: 'svg/bedtime-starry_window.svg',
    trName: 'Yıldızlı Pencere Odası',
    enName: 'Starry Window Bedroom',
    ritualTr: 'İyi Geceler Ritüeli',
    ritualEn: 'Goodnight Routine',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.sleeping_blanket',
    slots: {
      bobo: { x: 460, y: 705, xPercent: 28.8, yPercent: 78.3, width: 260, height: 260 },
      hero: { x: 1120, y: 700, xPercent: 70.0, yPercent: 77.8, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'room_lamp', xPercent: 18, yPercent: 61, wordEn: 'night lamp', wordTr: 'gece lambası', reactionTr: 'Gece lambası yumuşak bal ışığına geçti.' },
      { id: 'room_window_moon', xPercent: 50, yPercent: 33, wordEn: 'night window', wordTr: 'yıldızlı pencere', reactionTr: 'Pencereden sakin bir ay ışığı odaya süzüldü.' },
      { id: 'room_book', xPercent: 83, yPercent: 65, wordEn: 'storybook', wordTr: 'masal kitabı', reactionTr: 'Bugünün masalı kapandı, yarın yeni macera var!' },
      { id: 'room_mobile', xPercent: 76, yPercent: 22, wordEn: 'star mobile', wordTr: 'yıldız dönence', reactionTr: 'Yıldız dönence usulca dönüp ninni fısıldadı.' },
    ],
  },
  {
    id: 'firefly_meadow',
    assetSlot: 'scene.bedtime.firefly_meadow',
    fileName: 'svg/bedtime-firefly_meadow.svg',
    trName: 'Ateşböceği Uyku Çayırı',
    enName: 'Firefly Lullaby Meadow',
    ritualTr: 'Tatlı Rüyalar',
    ritualEn: 'Sweet Dreams',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.breathing_calm',
    slots: {
      bobo: { x: 470, y: 695, xPercent: 29.4, yPercent: 77.2, width: 260, height: 260 },
      hero: { x: 1120, y: 690, xPercent: 70.0, yPercent: 76.7, width: 260, height: 260 },
    },
    hotspots: [
      { id: 'meadow_firefly', xPercent: 50, yPercent: 52, wordEn: 'firefly', wordTr: 'ateşböceği', reactionTr: 'Altın ateşböceği nefes ritmiyle yavaşça parladı.' },
      { id: 'meadow_flower', xPercent: 19, yPercent: 76, wordEn: 'sleeping flower', wordTr: 'uyuyan çiçek', reactionTr: 'Lavanta çiçeği yapraklarını gece için nazikçe kapattı.' },
      { id: 'meadow_moon_pond', xPercent: 56, yPercent: 79, wordEn: 'moon pond', wordTr: 'ay göleti', reactionTr: 'Göletteki ay yansıması dingin bir halka çizdi.' },
      { id: 'meadow_star_jar', xPercent: 84, yPercent: 71, wordEn: 'lantern jar', wordTr: 'ışık kavanozu', reactionTr: 'Işık kavanozu rüyalara eşlik etmek için hafifçe parladı.' },
    ],
  },
]);

const DIM_STAGES = Object.freeze({
  warm: { lampOpacity: 0.52, veilOpacity: 0.0, starOpacity: 0.85 },
  dim: { lampOpacity: 0.34, veilOpacity: 0.14, starOpacity: 0.94 },
  sleep: { lampOpacity: 0.18, veilOpacity: 0.28, starOpacity: 0.72 },
});

function renderBedtimeSlots(scene, showSlotGuides) {
  const { bobo, hero } = scene.slots;
  const gOp = showSlotGuides ? '0.72' : '0';
  return `
    <g data-slot="bobo-slot" data-anchor="${bobo.x},${bobo.y}">
      <ellipse cx="${bobo.x}" cy="${bobo.y + 42}" rx="112" ry="26" fill="#3D322C" opacity="0.16"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="124" ry="30" fill="#F2CC8F" opacity="0.16"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="108" ry="24" fill="none" stroke="#F2CC8F" stroke-width="3.5" stroke-dasharray="10 10" opacity="${gOp}"/>
    </g>
    <g data-slot="magic-loop-hero-slot" data-anchor="${hero.x},${hero.y}">
      <ellipse cx="${hero.x}" cy="${hero.y + 44}" rx="120" ry="28" fill="#3D322C" opacity="0.16"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="134" ry="32" fill="#F6F0E6" opacity="0.14"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="118" ry="26" fill="none" stroke="#B8A1D9" stroke-width="3.5" stroke-dasharray="10 10" opacity="${gOp}"/>
    </g>
  `;
}

function renderBedtimeBody(sceneId, u, dim, animated) {
  const breath = animated ? `class="${u}_breath"` : '';
  const sway = animated ? `class="${u}_sway"` : '';
  const stars = [[180,120],[390,94],[640,136],[920,88],[1140,142],[1430,108],[760,180],[290,220]];
  const starField = `<g opacity="${dim.starOpacity}" ${breath}>
    ${stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3.5 + (i % 3) * 1.4}" fill="#F6F0E6"/>`).join('')}
  </g>`;

  switch (sceneId) {
    case 'moon_cloud_bed':
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Hotspot 1: Sleepy Crescent Moon synced with 5.2s breath -->
        <g transform="translate(1280, 206)" data-hotspot-id="moon_crescent" data-dimmable="true">
          <circle cx="0" cy="0" r="142" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M22 -70 C-44 -70 -78 -10 -56 44 C-34 94 42 98 76 56 C30 68 -8 34 -4 -12 C0 -38 10 -58 22 -70 Z"
            fill="#F6DFAC" stroke="${BEDTIME_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <path d="M-24 14 Q-12 24 0 14" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linecap="round"/>
        </g>
        <!-- Hotspot 2: Lullaby Hanging Star -->
        <g transform="translate(352, 234)" data-hotspot-id="moon_bell_star" data-dimmable="true" ${sway}>
          <path d="M0 -240 L0 -26" stroke="#F6F0E6" stroke-width="3" stroke-dasharray="6 8" opacity="0.65"/>
          <circle cx="0" cy="0" r="52" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}"/>
          <path d="M0 -30 L9 -9 L32 -7 L14 8 L20 30 L0 17 L-20 30 L-14 8 L-32 -7 L-9 -9 Z"
            fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Layered Soft Cloud Horizon & Cradle -->
        <g ${breath}>
          <path d="M-40 660 C110 540 290 560 440 610 C600 520 880 510 1080 590 C1260 530 1460 550 1640 640 L1640 920 L-40 920 Z"
            fill="#DFD6E8" opacity="0.55"/>
        </g>
        <path d="M-40 720 C160 600 440 620 660 660 C840 610 1120 600 1340 655 C1480 620 1560 640 1640 695 L1640 920 L-40 920 Z"
          fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="4.5" data-hotspot-id="moon_blanket_cloud"/>
        <!-- Hotspot 3: Star Pillow in center -->
        <g transform="translate(800, 622)" data-hotspot-id="moon_star_pillow">
          <path d="M0 -48 L15 -14 L52 -11 L24 13 L33 48 L0 28 L-33 48 L-24 13 L-52 -11 L-15 -14 Z"
            fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-14 4 Q-8 10 -2 4 M2 4 Q8 10 14 4" fill="none" stroke="${BEDTIME_INK}" stroke-width="2.8" stroke-linecap="round"/>
        </g>
      `;

    case 'lantern_tent':
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Constellation hotspot -->
        <g transform="translate(1216, 198)" data-hotspot-id="tent_constellation" opacity="${dim.starOpacity}" ${breath}>
          <path d="M-70 10 L-20 -26 L36 -6 L74 -34" fill="none" stroke="#F6F0E6" stroke-width="2.4" stroke-dasharray="5 6" opacity="0.6"/>
          <circle cx="-70" cy="10" r="6" fill="#F2CC8F"/><circle cx="-20" cy="-26" r="7" fill="#F6F0E6"/>
          <circle cx="36" cy="-6" r="6" fill="#F2CC8F"/><circle cx="74" cy="-34" r="7" fill="#F6F0E6"/>
        </g>
        <!-- Calm Night Hills -->
        <path d="M-20 510 C320 420 680 480 1060 440 C1340 410 1490 450 1620 430 L1620 920 L-20 920 Z" fill="#5D8476"/>
        <path d="M-20 610 C380 550 820 605 1240 560 C1440 540 1540 565 1620 555 L1620 920 L-20 920 Z" fill="url(#${u}_sleep_meadow)"/>
        <!-- Left Pine Branch + Hotspot: Sleepy Owl -->
        <path d="M-20 390 C140 375 260 395 360 425" fill="none" stroke="#8C6245" stroke-width="18" stroke-linecap="round"/>
        <g transform="translate(288, 351)" data-hotspot-id="tent_owl">
          <ellipse cx="0" cy="16" rx="34" ry="42" fill="#B89172" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <ellipse cx="0" cy="24" rx="22" ry="26" fill="#F6F0E6"/>
          <path d="M-16 2 Q-10 8 -4 2 M4 2 Q10 8 16 2" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M-4 10 L0 16 L4 10 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.4"/>
        </g>
        <!-- Cozy Storybook Camping Tent in Center -->
        <path d="M560 720 L800 310 L1040 720 Z" fill="#D48B76" stroke="${BEDTIME_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M680 720 L800 440 L920 720 Z" fill="#4C4461" stroke="${BEDTIME_INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Hotspot: Warm Dim-to-Sleep Tent Lantern -->
        <g transform="translate(800, 405)" data-hotspot-id="tent_lantern" data-dimmable="true" ${sway}>
          <circle cx="0" cy="36" r="110" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M0 -30 L0 14" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <path d="M-18 14 L18 14 L22 48 L-22 48 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot: Warm Milk Mug -->
        <g transform="translate(960, 712)" data-hotspot-id="tent_mug">
          <rect x="-22" y="-12" width="44" height="36" rx="10" fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="3.6"/>
          <path d="M22 -4 C36 -4 36 16 22 16" fill="none" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <path d="M-6 -22 Q-10 -34 -2 -42 M8 -20 Q4 -32 12 -40" fill="none" stroke="#F6F0E6" stroke-width="2.8" stroke-linecap="round" opacity="0.65" ${breath}/>
        </g>
      `;

    case 'starry_window':
      return `
        <!-- Cozy Lavender-Cream Nursery Wall -->
        <rect width="1600" height="900" fill="#6F658B"/>
        <rect x="0" y="620" width="1600" height="280" fill="#8C7462"/>
        <line x1="0" y1="620" x2="1600" y2="620" stroke="${BEDTIME_INK}" stroke-width="4.5"/>
        <!-- Soft Round Rug -->
        <ellipse cx="800" cy="755" rx="480" ry="92" fill="#B8A1D9" opacity="0.45" stroke="${BEDTIME_INK}" stroke-width="4"/>
        <!-- Hotspot: Big Arched Night Window -->
        <g transform="translate(800, 300)" data-hotspot-id="room_window_moon">
          <path d="M-190 190 L-190 -40 C-190 -180 190 -180 190 -40 L190 190 Z"
            fill="url(#${u}_twilight)" stroke="${BEDTIME_INK}" stroke-width="6"/>
          <circle cx="56" cy="-54" r="68" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M68 -90 C30 -90 10 -52 24 -22 C38 8 82 10 102 -16 C74 -8 52 -28 54 -56 C56 -72 60 -82 68 -90 Z"
            fill="#F6DFAC" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <circle cx="-78" cy="-64" r="5" fill="#F6F0E6" opacity="${dim.starOpacity}"/>
          <circle cx="-110" cy="12" r="4" fill="#F6F0E6" opacity="${dim.starOpacity}"/>
          <line x1="0" y1="-150" x2="0" y2="190" stroke="${BEDTIME_INK}" stroke-width="5"/>
          <line x1="-190" y1="36" x2="190" y2="36" stroke="${BEDTIME_INK}" stroke-width="5"/>
          <rect x="-212" y="184" width="424" height="22" rx="10" fill="#EBD6B7" stroke="${BEDTIME_INK}" stroke-width="4.4"/>
        </g>
        <!-- Hotspot: Bedside Dim-to-Sleep Night Lamp -->
        <g transform="translate(288, 548)" data-hotspot-id="room_lamp" data-dimmable="true">
          <rect x="-56" y="72" width="112" height="118" rx="14" fill="#C99A6B" stroke="${BEDTIME_INK}" stroke-width="4.4"/>
          <circle cx="0" cy="-16" r="126" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <path d="M-14 72 L-8 14 L8 14 L14 72 Z" fill="#F6F0E6" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <path d="M-46 16 L-30 -44 L30 -44 L46 16 Z" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot: Star Mobile -->
        <g transform="translate(1216, 198)" data-hotspot-id="room_mobile" ${sway}>
          <path d="M0 -200 L0 -12 M-52 -12 L52 -12 M-42 -12 L-42 36 M0 -12 L0 52 M42 -12 L42 32"
            stroke="#F6F0E6" stroke-width="3" stroke-linecap="round"/>
          <circle cx="-42" cy="42" r="12" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="60" r="14" fill="#B8A1D9" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
          <circle cx="42" cy="38" r="11" fill="#81B29A" stroke="${BEDTIME_INK}" stroke-width="2.8"/>
        </g>
        <!-- Hotspot: Closed Storybook on Shelf -->
        <g transform="translate(1328, 586)" data-hotspot-id="room_book">
          <rect x="-52" y="-22" width="104" height="72" rx="10" fill="#E07A5F" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <path d="M-36 -8 L36 -8 M-36 10 L20 10" stroke="#F6F0E6" stroke-width="4" stroke-linecap="round"/>
        </g>
      `;

    case 'firefly_meadow':
    default:
      return `
        <rect width="1600" height="900" fill="url(#${u}_twilight)"/>
        ${starField}
        <!-- Calm Moon Glow on Horizon -->
        <circle cx="800" cy="240" r="158" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.85}" ${breath}/>
        <circle cx="800" cy="240" r="56" fill="#F6DFAC" opacity="0.92"/>
        <!-- Rolling Twilight Meadow Hills -->
        <path d="M-20 490 C310 410 660 470 1020 425 C1300 390 1480 435 1620 415 L1620 920 L-20 920 Z" fill="#5D8476"/>
        <path d="M-20 595 C380 540 800 595 1220 550 C1430 528 1540 552 1620 540 L1620 920 L-20 920 Z" fill="url(#${u}_sleep_meadow)"/>
        <!-- Hotspot: Moonlit Pond -->
        <g transform="translate(896, 712)" data-hotspot-id="meadow_moon_pond">
          <ellipse cx="0" cy="18" rx="164" ry="48" fill="#557E99" stroke="${BEDTIME_INK}" stroke-width="4"/>
          <ellipse cx="-14" cy="14" rx="46" ry="12" fill="#F6DFAC" opacity="0.52" ${breath}/>
        </g>
        <!-- Hotspot: Golden Firefly Center -->
        <g transform="translate(800, 468)" data-hotspot-id="meadow_firefly" data-dimmable="true" ${breath}>
          <circle cx="0" cy="0" r="46" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}"/>
          <circle cx="0" cy="0" r="11" fill="#F2CC8F" stroke="${BEDTIME_INK}" stroke-width="2.6"/>
          <circle cx="-130" cy="48" r="24" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.8}"/>
          <circle cx="-130" cy="48" r="6" fill="#F6F0E6"/>
          <circle cx="146" cy="-30" r="26" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity * 0.8}"/>
          <circle cx="146" cy="-30" r="6" fill="#F6F0E6"/>
        </g>
        <!-- Hotspot: Sleeping Lavender Flower -->
        <g transform="translate(304, 684)" data-hotspot-id="meadow_flower">
          <path d="M0 72 C-4 32 4 12 0 -10" fill="none" stroke="${BEDTIME_INK}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M0 -8 C-26 -24 -16 -52 0 -38 C16 -52 26 -24 0 -8 Z" fill="#B8A1D9" stroke="${BEDTIME_INK}" stroke-width="3.6"/>
        </g>
        <!-- Hotspot: Star Lantern Jar -->
        <g transform="translate(1344, 639)" data-hotspot-id="meadow_star_jar" data-dimmable="true">
          <circle cx="0" cy="12" r="76" fill="url(#${u}_lamp_halo)" opacity="${dim.lampOpacity}" ${breath}/>
          <rect x="-28" y="-22" width="56" height="68" rx="16" fill="#F6F0E6" fill-opacity="0.32" stroke="${BEDTIME_INK}" stroke-width="3.8"/>
          <rect x="-22" y="-32" width="44" height="12" rx="4" fill="#C99A6B" stroke="${BEDTIME_INK}" stroke-width="3.4"/>
          <circle cx="-6" cy="8" r="7" fill="#F2CC8F"/><circle cx="10" cy="20" r="5.5" fill="#F6F0E6"/>
        </g>
      `;
  }
}

/**
 * 16:9 (1600×900) Akşam Sakin Modu uyku masalı sahnesi üretir.
 * @param {'moon_cloud_bed'|'lantern_tent'|'starry_window'|'firefly_meadow'} [sceneId]
 * @param {{ dimLevel?: 'warm'|'dim'|'sleep', animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
export function renderBedtimeSceneSvg(
  sceneId = 'moon_cloud_bed',
  { dimLevel = 'warm', animated = true, showSlotGuides = false, uid = 'sc03b' } = {},
) {
  const scene = BEDTIME_SCENES_4.find((s) => s.id === sceneId) || BEDTIME_SCENES_4[0];
  const dim = DIM_STAGES[dimLevel] || DIM_STAGES.warm;
  const u = `${uid}_${scene.id}`;

  const css = animated
    ? `<style>
        .${u}_breath{animation:${u}_kb 5.2s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 5.2s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{opacity:.72;transform:scale(1)}50%{opacity:1;transform:scale(1.03)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-scene-id="${scene.id}" data-scene-pack="03b" data-dim-stage="${dimLevel}" role="img" aria-label="${scene.trName}">
    <defs>
      <linearGradient id="${u}_twilight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6B5C8E"/>
        <stop offset="54%" stop-color="#9C87C2"/>
        <stop offset="100%" stop-color="#557E99"/>
      </linearGradient>
      <linearGradient id="${u}_sleep_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6B9982"/><stop offset="100%" stop-color="#4D7565"/>
      </linearGradient>
      <radialGradient id="${u}_lamp_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5CA" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#F2CC8F" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      ${renderBedtimeBody(scene.id, u, dim, animated)}
      ${renderBedtimeSlots(scene, showSlotGuides)}
      <!-- Dim-to-Sleep soft twilight veil (never harsh black) -->
      <rect width="1600" height="900" fill="#3B3152" opacity="${dim.veilOpacity}" pointer-events="none"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SCENES_03B = {
    BEDTIME_VIEWBOX,
    BEDTIME_SCENES_4,
    renderBedtimeSceneSvg,
  };
}
