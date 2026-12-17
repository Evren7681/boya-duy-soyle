/**
 * Boya · Duy · Söyle — Paket 03a: Etkileşimli Masal Sahneleri (Macera & Değer)
 * Klasör: src/assets-pack/studio-drops/03a-masal-sahneleri-macera/
 *
 * - 4 adet 16:9 (1600×900) Modern Avrupa resimli çocuk kitabı sahnesi
 * - Her sahnede bütünleşik `bobo-slot` ve `magic-loop-hero-slot` sahne yatakları
 * - Her sahnede 4 dokunulabilir (Tap-to-Glow) çift dilli TR/EN hotspot katmanı
 * - Sanat İncili: #3D322C organik bezier kontur, Calm Tech guaj paleti, kâğıt greni
 */

export const SCENE_INK = '#3D322C';
export const SCENE_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

export const ADVENTURE_SCENES_4 = Object.freeze([
  {
    id: 'forest_clearing',
    assetSlot: 'scene.adventure.forest_clearing',
    fileName: 'svg/scene-forest_clearing.svg',
    trName: 'Güneşli Orman Açıklığı',
    enName: 'Sunlit Forest Clearing',
    valueTr: 'Cesaret & Keşif',
    valueEn: 'Courage & Discovery',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.curious_peek',
    slots: {
      bobo: { x: 460, y: 690, xPercent: 28.8, yPercent: 76.7, width: 260, height: 260 },
      hero: { x: 1120, y: 675, xPercent: 70.0, yPercent: 75.0, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'forest_mushroom', xPercent: 14, yPercent: 77, wordEn: 'red mushroom', wordTr: 'benekli mantar', reactionTr: 'Benekli mantarın altından minik bir uğurböceği gülümsedi!' },
      { id: 'forest_birdhouse', xPercent: 21, yPercent: 34, wordEn: 'birdhouse', wordTr: 'kuş evi', reactionTr: 'Cik cik! Mavi kuş ağaçtaki evinden şarkı söyledi!' },
      { id: 'forest_butterfly', xPercent: 56, yPercent: 46, wordEn: 'butterfly', wordTr: 'kelebek', reactionTr: 'Lavanta kanatlı kelebek çiçeklerin üstünde döndü!' },
      { id: 'forest_acorn', xPercent: 86, yPercent: 79, wordEn: 'golden acorn', wordTr: 'meşe palamudu', reactionTr: 'Sincap dostun için tatlı bir meşe palamudu buldun!' },
    ],
  },
  {
    id: 'rainbow_bridge',
    assetSlot: 'scene.adventure.rainbow_bridge',
    fileName: 'svg/scene-rainbow_bridge.svg',
    trName: 'Gökkuşağı Köprüsü Vadisi',
    enName: 'Rainbow Bridge Valley',
    valueTr: 'Yardımlaşma',
    valueEn: 'Helping Together',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.gentle_help',
    slots: {
      bobo: { x: 430, y: 680, xPercent: 26.9, yPercent: 75.6, width: 260, height: 260 },
      hero: { x: 1160, y: 668, xPercent: 72.5, yPercent: 74.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'bridge_rainbow', xPercent: 50, yPercent: 22, wordEn: 'rainbow', wordTr: 'gökkuşağı', reactionTr: 'Pastel gökkuşağı parıldadı ve tüm vadi ısındı!' },
      { id: 'bridge_boat', xPercent: 52, yPercent: 79, wordEn: 'paper boat', wordTr: 'kâğıt tekne', reactionTr: 'Sarı kâğıt tekne nehirde nazikçe süzüldü!' },
      { id: 'bridge_cloud', xPercent: 18, yPercent: 22, wordEn: 'fluffy cloud', wordTr: 'pamuk bulut', reactionTr: 'Pamuk bulut hafif bir meltem gönderdi!' },
      { id: 'bridge_lantern', xPercent: 83, yPercent: 53, wordEn: 'bridge lantern', wordTr: 'köprü feneri', reactionTr: 'Köprü başındaki bal sarısı fener neşeyle parladı!' },
    ],
  },
  {
    id: 'lighthouse_cove',
    assetSlot: 'scene.adventure.lighthouse_cove',
    fileName: 'svg/scene-lighthouse_cove.svg',
    trName: 'Deniz Feneri Koyu',
    enName: 'Sunny Lighthouse Cove',
    valueTr: 'Merak & Sabır',
    valueEn: 'Curiosity & Patience',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.happy_jump',
    slots: {
      bobo: { x: 450, y: 710, xPercent: 28.1, yPercent: 78.9, width: 260, height: 260 },
      hero: { x: 1090, y: 695, xPercent: 68.1, yPercent: 77.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'cove_lighthouse', xPercent: 84, yPercent: 34, wordEn: 'lighthouse', wordTr: 'deniz feneri', reactionTr: 'Deniz feneri gemilere sıcak bir ışık selamı yolladı!' },
      { id: 'cove_sailboat', xPercent: 48, yPercent: 48, wordEn: 'sailboat', wordTr: 'yelkenli', reactionTr: 'Mercan yelkenli dalgaların üstünde neşeyle sallandı!' },
      { id: 'cove_starfish', xPercent: 18, yPercent: 82, wordEn: 'starfish', wordTr: 'deniz yıldızı', reactionTr: 'Kumsaldaki mercan deniz yıldızı parıldadı!' },
      { id: 'cove_shell', xPercent: 72, yPercent: 84, wordEn: 'seashell', wordTr: 'deniz kabuğu', reactionTr: 'Deniz kabuğunu dinledin: şşş, sakin dalga sesi!' },
    ],
  },
  {
    id: 'sharing_picnic',
    assetSlot: 'scene.adventure.sharing_picnic',
    fileName: 'svg/scene-sharing_picnic.svg',
    trName: 'Paylaşım Pikniği Çayırı',
    enName: 'Sharing Picnic Meadow',
    valueTr: 'Nezaket & Paylaşma',
    valueEn: 'Kindness & Sharing',
    ageMode: 'all',
    recommendedBoboPose: 'bobo.proud_clap',
    slots: {
      bobo: { x: 450, y: 695, xPercent: 28.1, yPercent: 77.2, width: 260, height: 260 },
      hero: { x: 1150, y: 695, xPercent: 71.9, yPercent: 77.2, width: 280, height: 280 },
    },
    hotspots: [
      { id: 'picnic_basket', xPercent: 50, yPercent: 69, wordEn: 'picnic basket', wordTr: 'piknik sepeti', reactionTr: 'Piknik sepetinden paylaşmalık taze elmalar çıktı!' },
      { id: 'picnic_kite', xPercent: 26, yPercent: 24, wordEn: 'kite', wordTr: 'uçurtma', reactionTr: 'Renkli uçurtma rüzgârla gökyüzünde dans etti!' },
      { id: 'picnic_apple_tree', xPercent: 85, yPercent: 38, wordEn: 'apple tree', wordTr: 'elma ağacı', reactionTr: 'Ağaçtaki tatlı elmalar güneşle kızardı!' },
      { id: 'picnic_teapot', xPercent: 61, yPercent: 78, wordEn: 'warm teapot', wordTr: 'çaydanlık', reactionTr: 'Ihlamur çaydanlığından mis gibi çiçek kokusu yükseldi!' },
    ],
  },
]);

function renderSlotBeds(scene, showSlotGuides) {
  const { bobo, hero } = scene.slots;
  const guideStyle = showSlotGuides ? 'opacity="0.72"' : 'opacity="0"';
  return `
    <!-- Grounded Storybook Slot Beds (Bobo & Magic Loop Child Hero) -->
    <g data-slot="bobo-slot" data-anchor="${bobo.x},${bobo.y}">
      <ellipse cx="${bobo.x}" cy="${bobo.y + 42}" rx="112" ry="26" fill="#3D322C" opacity="0.1"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="124" ry="30" fill="#FFFDF7" opacity="0.28"/>
      <ellipse cx="${bobo.x}" cy="${bobo.y + 38}" rx="108" ry="24" fill="none" stroke="#E07A5F" stroke-width="3.5" stroke-dasharray="10 10" ${guideStyle}/>
    </g>
    <g data-slot="magic-loop-hero-slot" data-anchor="${hero.x},${hero.y}">
      <ellipse cx="${hero.x}" cy="${hero.y + 44}" rx="124" ry="28" fill="#3D322C" opacity="0.1"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="138" ry="34" fill="#F2CC8F" opacity="0.26"/>
      <ellipse cx="${hero.x}" cy="${hero.y + 40}" rx="120" ry="26" fill="none" stroke="#6BA3BE" stroke-width="3.5" stroke-dasharray="10 10" ${guideStyle}/>
    </g>
  `;
}

function renderSceneBody(sceneId, u, animated) {
  const sway = animated ? `class="${u}_sway"` : '';
  const floatCls = animated ? `class="${u}_float"` : '';
  const glowCls = animated ? `class="${u}_glow"` : '';

  switch (sceneId) {
    case 'forest_clearing':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_warm)"/>
        <!-- Sunbeams filtering into clearing -->
        <circle cx="820" cy="140" r="160" fill="url(#${u}_sun_halo)"/>
        <path d="M620 0 L420 900 L660 900 L820 0 Z" fill="#FFFDF7" opacity="0.16"/>
        <path d="M880 0 L960 900 L1200 900 L1040 0 Z" fill="#FFFDF7" opacity="0.14"/>
        <!-- Layered forest hills -->
        <path d="M-20 470 C280 350 610 410 920 380 C1220 350 1440 400 1620 360 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 560 C340 480 720 550 1120 495 C1360 460 1510 500 1620 485 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <!-- Left & Right Storybook Oak Framing Trees -->
        <path d="M60 900 C84 620 96 420 74 220 L184 220 C166 440 176 640 206 900 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M-40 250 C-30 80 140 20 260 90 C380 40 480 150 410 260 C360 340 120 350 -40 250 Z" fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M1410 900 C1430 650 1440 440 1420 240 L1534 240 C1514 450 1528 650 1554 900 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="5"/>
        <path d="M1200 240 C1180 100 1330 30 1460 80 C1580 50 1660 170 1620 270 C1520 350 1280 340 1200 240 Z" fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="5"/>
        <!-- Sunlit clearing path -->
        <path d="M220 900 C420 740 620 690 810 705 C1010 720 1220 745 1410 900 Z" fill="#F8EBD2" opacity="0.65"/>
        <!-- Hotspot 1: Birdhouse -->
        <g transform="translate(336, 306)" data-hotspot-id="forest_birdhouse" ${sway}>
          <path d="M0 -42 L0 0" stroke="${SCENE_INK}" stroke-width="3.6"/>
          <path d="M-34 8 L-30 56 L30 56 L34 8 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-44 12 L0 -20 L44 12 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
          <circle cx="0" cy="30" r="11" fill="#5E4534" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
        <!-- Hotspot 2: Spotted Mushroom -->
        <g transform="translate(224, 694)" data-hotspot-id="forest_mushroom">
          <path d="M-16 44 C-14 14 -14 -4 -10 -12 L10 -12 C14 -4 14 14 16 44 Z" fill="#FFF8EC" stroke="${SCENE_INK}" stroke-width="4"/>
          <path d="M-48 -6 C-44 -48 44 -48 48 -6 C26 4 -26 4 -48 -6 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <circle cx="-18" cy="-22" r="7" fill="#FFFDF7"/><circle cx="14" cy="-26" r="8" fill="#FFFDF7"/><circle cx="2" cy="-12" r="5.5" fill="#FFFDF7"/>
        </g>
        <!-- Hotspot 3: Lavender Butterfly -->
        <g transform="translate(896, 414)" data-hotspot-id="forest_butterfly" ${floatCls}>
          <path d="M-4 0 C-34 -34 -52 -2 -18 14 C-40 24 -20 44 -4 14 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.4"/>
          <path d="M4 0 C34 -34 52 -2 18 14 C40 24 20 44 4 14 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.4"/>
          <rect x="-4" y="-12" width="8" height="30" rx="4" fill="${SCENE_INK}"/>
        </g>
        <!-- Hotspot 4: Golden Acorn -->
        <g transform="translate(1376, 710)" data-hotspot-id="forest_acorn" ${glowCls}>
          <path d="M-20 4 C-22 30 22 30 20 4 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M-26 6 C-26 -14 26 -14 26 6 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M0 -10 L4 -22" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linecap="round"/>
        </g>
      `;

    case 'rainbow_bridge':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_day)"/>
        <!-- Hotspot 1: Pastel Rainbow Arch -->
        <g data-hotspot-id="bridge_rainbow" ${glowCls}>
          <path d="M220 520 C360 110 1240 110 1380 520" fill="none" stroke="#E07A5F" stroke-width="26" stroke-linecap="round" opacity="0.72"/>
          <path d="M250 520 C385 144 1215 144 1350 520" fill="none" stroke="#F2CC8F" stroke-width="24" stroke-linecap="round" opacity="0.78"/>
          <path d="M280 520 C410 178 1190 178 1320 520" fill="none" stroke="#81B29A" stroke-width="22" stroke-linecap="round" opacity="0.72"/>
          <path d="M310 520 C435 212 1165 212 1290 520" fill="none" stroke="#B8A1D9" stroke-width="20" stroke-linecap="round" opacity="0.72"/>
        </g>
        <!-- Hotspot 2: Fluffy Cloud -->
        <g transform="translate(288, 198)" data-hotspot-id="bridge_cloud" ${floatCls}>
          <path d="M-92 22 C-112 22 -118 -2 -100 -14 C-90 -44 -48 -50 -20 -32 C4 -58 58 -48 70 -16 C98 -12 104 22 76 22 Z"
            fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.4" stroke-opacity="0.35"/>
        </g>
        <!-- Soft Valley Hills & Gentle River -->
        <path d="M-20 470 C360 390 660 460 1000 410 C1280 370 1480 420 1620 390 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 545 C290 500 540 535 720 580 L610 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <path d="M900 575 C1120 525 1380 505 1620 540 L1620 920 L990 920 Z" fill="url(#${u}_meadow)"/>
        <path d="M620 545 C740 545 880 545 990 545 L1030 920 L570 920 Z" fill="url(#${u}_water)"/>
        <!-- Storybook Arched Wooden Bridge -->
        <path d="M510 575 C690 485 910 485 1090 575 L1090 620 C910 535 690 535 510 620 Z"
          fill="#D99B62" stroke="${SCENE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M540 558 L540 512 M660 518 L660 472 M800 500 L800 454 M940 518 L940 472 M1060 558 L1060 512"
          stroke="${SCENE_INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M530 516 C700 442 900 442 1070 516" fill="none" stroke="${SCENE_INK}" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Hotspot 3: Paper Boat -->
        <g transform="translate(832, 712)" data-hotspot-id="bridge_boat" ${sway}>
          <path d="M-44 6 L44 6 L28 24 L-28 24 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-26 6 L0 -26 L26 6 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 4: Bridge Lantern Post -->
        <g transform="translate(1328, 477)" data-hotspot-id="bridge_lantern" ${glowCls}>
          <path d="M0 95 L0 -12 C0 -32 -24 -32 -24 -12" fill="none" stroke="${SCENE_INK}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="-24" cy="4" r="26" fill="#F2CC8F" opacity="0.38"/>
          <path d="M-34 -8 L-14 -8 L-12 14 L-36 14 Z" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        </g>
      `;

    case 'lighthouse_cove':
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_day)"/>
        <circle cx="310" cy="146" r="110" fill="url(#${u}_sun_halo)"/>
        <circle cx="310" cy="146" r="52" fill="#F2CC8F"/>
        <!-- Calm Sea Horizon & Gentle Waves -->
        <rect x="0" y="420" width="1600" height="250" fill="url(#${u}_water)"/>
        <path d="M120 490 Q170 474 220 490 Q270 474 320 490" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <path d="M880 516 Q930 500 980 516 Q1030 500 1080 516" fill="none" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        <!-- Sandy Cove Shoreline -->
        <path d="M-20 620 C380 570 760 650 1160 595 C1380 565 1510 580 1620 555 L1620 920 L-20 920 Z" fill="#F6E5C6"/>
        <path d="M-20 620 C380 570 760 650 1160 595 C1380 565 1510 580 1620 555" fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
        <!-- Rocky Bluff + Hotspot 1: Lighthouse -->
        <path d="M1190 590 C1230 470 1440 450 1620 500 L1620 630 L1190 630 Z" fill="#9AC5AE" stroke="${SCENE_INK}" stroke-width="4.5"/>
        <g transform="translate(1344, 306)" data-hotspot-id="cove_lighthouse">
          <path d="M-38 200 L-26 -20 L26 -20 L38 200 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="4.6" stroke-linejoin="round"/>
          <path d="M-31 80 L31 80 L34 128 L-34 128 Z" fill="#E07A5F"/>
          <path d="M-28 0 L28 0 L30 42 L-30 42 Z" fill="#E07A5F"/>
          <rect x="-22" y="-56" width="44" height="36" rx="6" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="4"/>
          <path d="M-32 -54 L0 -88 L32 -54 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <circle cx="0" cy="-38" r="56" fill="#F2CC8F" opacity="0.34" ${glowCls}/>
        </g>
        <!-- Hotspot 2: Coral Sailboat -->
        <g transform="translate(768, 432)" data-hotspot-id="cove_sailboat" ${sway}>
          <path d="M-54 24 L54 24 C44 48 -44 48 -54 24 Z" fill="#C98A54" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-4 24 L-4 -54 L42 16 Z" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M-12 18 L-12 -38 L-44 18 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 3: Starfish -->
        <g transform="translate(288, 738)" data-hotspot-id="cove_starfish">
          <path d="M0 -30 L9 -9 L32 -7 L14 8 L20 30 L0 17 L-20 30 L-14 8 L-32 -7 L-9 -9 Z"
            fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        </g>
        <!-- Hotspot 4: Seashell -->
        <g transform="translate(1152, 756)" data-hotspot-id="cove_shell" ${glowCls}>
          <path d="M-28 16 C-34 -14 -14 -26 0 -26 C14 -26 34 -14 28 16 Z" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M0 -24 L0 14 M-14 -18 L-8 14 M14 -18 L8 14" stroke="${SCENE_INK}" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      `;

    case 'sharing_picnic':
    default:
      return `
        <rect width="1600" height="900" fill="url(#${u}_sky_warm)"/>
        <circle cx="1280" cy="136" r="118" fill="url(#${u}_sun_halo)"/>
        <circle cx="1280" cy="136" r="48" fill="#F2CC8F"/>
        <!-- Rolling sunlit picnic meadow -->
        <path d="M-20 450 C340 365 720 435 1120 385 C1360 355 1500 390 1620 375 L1620 920 L-20 920 Z" fill="#9AC5AE"/>
        <path d="M-20 555 C380 495 820 555 1240 505 C1440 480 1550 505 1620 495 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>
        <!-- Cozy Gingham Picnic Blanket in Center -->
        <path d="M510 680 L1090 680 L1210 830 L390 830 Z" fill="#FFFDF7" stroke="${SCENE_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M630 680 L570 830 M800 680 L800 830 M970 680 L1030 830" stroke="#E07A5F" stroke-width="18" opacity="0.24"/>
        <path d="M470 730 L1130 730 M430 784 L1170 784" stroke="#E07A5F" stroke-width="16" opacity="0.22"/>
        <!-- Hotspot 1: Apple Tree -->
        <g transform="translate(1360, 342)" data-hotspot-id="picnic_apple_tree">
          <path d="M-28 240 C-22 140 -22 60 -28 0 L28 0 C22 60 22 140 32 240 Z" fill="#B57E52" stroke="${SCENE_INK}" stroke-width="4.8"/>
          <path d="M-134 10 C-156 -84 -74 -152 0 -132 C84 -158 164 -80 132 14 C102 68 -104 68 -134 10 Z"
            fill="url(#${u}_sage)" stroke="${SCENE_INK}" stroke-width="4.8"/>
          <circle cx="-58" cy="-42" r="14" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
          <circle cx="38" cy="-58" r="14" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
          <circle cx="62" cy="-6" r="13" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3.2"/>
        </g>
        <!-- Hotspot 2: Flying Kite -->
        <g transform="translate(416, 216)" data-hotspot-id="picnic_kite" ${floatCls}>
          <path d="M0 -44 L34 0 L0 48 L-34 0 Z" fill="#6BA3BE" stroke="${SCENE_INK}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M0 -44 L34 0 L0 0 Z" fill="#F2CC8F"/>
          <path d="M0 48 C-16 86 24 114 -10 156" fill="none" stroke="${SCENE_INK}" stroke-width="3.2" stroke-linecap="round"/>
        </g>
        <!-- Hotspot 3: Wicker Picnic Basket -->
        <g transform="translate(800, 622)" data-hotspot-id="picnic_basket">
          <path d="M-46 14 C-46 -32 46 -32 46 14" fill="none" stroke="${SCENE_INK}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M-56 14 L56 14 L46 66 L-46 66 Z" fill="#E6B87A" stroke="${SCENE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
          <path d="M-60 14 L60 14 L56 26 L-56 26 Z" fill="#C98A54" stroke="${SCENE_INK}" stroke-width="4"/>
          <circle cx="-16" cy="6" r="11" fill="#E07A5F" stroke="${SCENE_INK}" stroke-width="3"/>
          <circle cx="14" cy="4" r="11" fill="#81B29A" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
        <!-- Hotspot 4: Warm Teapot -->
        <g transform="translate(976, 702)" data-hotspot-id="picnic_teapot" ${glowCls}>
          <ellipse cx="0" cy="14" rx="28" ry="22" fill="#B8A1D9" stroke="${SCENE_INK}" stroke-width="3.8"/>
          <path d="M26 10 C42 4 42 22 24 22" fill="none" stroke="${SCENE_INK}" stroke-width="4" stroke-linecap="round"/>
          <path d="M-24 10 L-42 -2" stroke="${SCENE_INK}" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="0" cy="-10" r="6" fill="#F2CC8F" stroke="${SCENE_INK}" stroke-width="3"/>
        </g>
      `;
  }
}

/**
 * 16:9 (1600×900) Macera & Değer resimli kitap sahnesi üretir.
 * @param {'forest_clearing'|'rainbow_bridge'|'lighthouse_cove'|'sharing_picnic'} [sceneId]
 * @param {{ animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
export function renderAdventureSceneSvg(
  sceneId = 'forest_clearing',
  { animated = true, showSlotGuides = false, uid = 'sc03a' } = {},
) {
  const scene = ADVENTURE_SCENES_4.find((s) => s.id === sceneId) || ADVENTURE_SCENES_4[0];
  const u = `${uid}_${scene.id}`;
  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4.4s ease-in-out infinite}
        .${u}_float{animation:${u}_kf 4s ease-in-out infinite}
        .${u}_glow{animation:${u}_kg 3.6s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ${u}_kg{0%,100%{opacity:.78}50%{opacity:1}}
        @media(prefers-reduced-motion:reduce){.${u}_sway,.${u}_float,.${u}_glow{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-scene-id="${scene.id}" data-scene-pack="03a" role="img" aria-label="${scene.trName}">
    <defs>
      <linearGradient id="${u}_sky_warm" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#A8D5E8"/><stop offset="58%" stop-color="#E7F4F2"/><stop offset="100%" stop-color="#FFF5DE"/>
      </linearGradient>
      <linearGradient id="${u}_sky_day" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6BA3BE"/><stop offset="56%" stop-color="#B9DFEE"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8BC0A5"/><stop offset="100%" stop-color="#6EA389"/>
      </linearGradient>
      <linearGradient id="${u}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#96C5AE"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <linearGradient id="${u}_water" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#87BDD6"/><stop offset="100%" stop-color="#5B92AD"/>
      </linearGradient>
      <radialGradient id="${u}_sun_halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF6CA" stop-opacity="0.92"/>
        <stop offset="62%" stop-color="#F2CC8F" stop-opacity="0.38"/>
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
      ${renderSceneBody(scene.id, u, animated)}
      ${renderSlotBeds(scene, showSlotGuides)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SCENES_03A = {
    SCENE_VIEWBOX,
    ADVENTURE_SCENES_4,
    renderAdventureSceneSvg,
  };
}
