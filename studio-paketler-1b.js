// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (03a, 03b, 04, 05, 06, 09, 11, 13, 15)
// ---- 03a-masal-sahneleri-macera (adventure-scenes.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 03a: Etkileşimli Masal Sahneleri (Macera & Değer)
 * Klasör: src/assets-pack/studio-drops/03a-masal-sahneleri-macera/
 *
 * - 4 adet 16:9 (1600×900) Modern Avrupa resimli çocuk kitabı sahnesi
 * - Her sahnede bütünleşik `bobo-slot` ve `magic-loop-hero-slot` sahne yatakları
 * - Her sahnede 4 dokunulabilir (Tap-to-Glow) çift dilli TR/EN hotspot katmanı
 * - Sanat İncili: #3D322C organik bezier kontur, Calm Tech guaj paleti, kâğıt greni
 */

const SCENE_INK = '#3D322C';
const SCENE_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const ADVENTURE_SCENES_4 = Object.freeze([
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
    <!-- Grounded Storybook Slot Beds (Umi & Magic Loop Child Hero) -->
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
function renderAdventureSceneSvg(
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

})();
// ---- 03b-masal-sahneleri-uyku (bedtime-scenes.js) ----
(function(){'use strict';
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

const BEDTIME_INK = '#3D322C';
const BEDTIME_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const BEDTIME_SCENES_4 = Object.freeze([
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
function renderBedtimeSceneSvg(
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

})();
// ---- 04-masal-terzisi-kuafor (tailor-fabrics-and-hair.js, tailor-costumes-library.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kumaş Dokuları & Boyanabilir Saçlar
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - 4 canlı kumaş dokusu: solid | sparkle (sim) | polka (puantiye) | rainbow (pastel gökkuşağı)
 * - 6 boyanabilir saç ve başlık modeli (Paket 01 BOBO_ANCHORS.head = 200,118 uyumlu)
 * - Her saç modelinde dokunulabilir/boyanabilir tutam bölgeleri (`data-dye-region`)
 * - Sanat İncili: #3D322C yuvarlak kontur, Calm Tech pastel palet, cinsiyetçi etiket yok
 */

const TAILOR_INK = '#3D322C';

const TAILOR_TEXTURES_4 = Object.freeze([
  { id: 'solid', trName: 'Guaj Düz', enName: 'Soft Gouache' },
  { id: 'sparkle', trName: 'Yıldız Simi', enName: 'Star Sparkle' },
  { id: 'polka', trName: 'Pastel Puantiye', enName: 'Pastel Polka' },
  { id: 'rainbow', trName: 'Gökkuşağı Şerit', enName: 'Pastel Rainbow' },
]);

const TAILOR_DYE_PALETTE = Object.freeze([
  { id: 'coral', hex: '#E07A5F', trName: 'Mercan' },
  { id: 'honey', hex: '#F2CC8F', trName: 'Bal Sarısı' },
  { id: 'sage', hex: '#81B29A', trName: 'Adaçayı' },
  { id: 'sky', hex: '#6BA3BE', trName: 'Gök Mavisi' },
  { id: 'lavender', hex: '#B8A1D9', trName: 'Lavanta' },
  { id: 'cream', hex: '#FFF4E0', trName: 'Sıcak Krem' },
  { id: 'rose', hex: '#E9A5B2', trName: 'Gül Pembesi' },
  { id: 'cinnamon', hex: '#C98A54', trName: 'Tarçın' },
]);

/**
 * Verilen ana renk için sim, puantiye ve gökkuşağı SVG `<pattern>` tanımlarını üretir.
 * @param {string} u - benzersiz prefix
 * @param {string} [baseColor]
 */
function renderTailorPatternDefs(u = 'tl04', baseColor = '#B8A1D9') {
  return `
    <pattern id="${u}_tex_sparkle" width="28" height="28" patternUnits="userSpaceOnUse">
      <rect width="28" height="28" fill="${baseColor}"/>
      <path d="M14 4 L16 11 L23 13 L16 15 L14 22 L12 15 L5 13 L12 11 Z" fill="#FFFDF7" opacity="0.72"/>
      <circle cx="5" cy="5" r="2" fill="#F2CC8F" opacity="0.88"/>
      <circle cx="24" cy="23" r="1.8" fill="#F2CC8F" opacity="0.82"/>
    </pattern>
    <pattern id="${u}_tex_polka" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="${baseColor}"/>
      <circle cx="7" cy="7" r="4.2" fill="#FFFDF7" opacity="0.76"/>
      <circle cx="19" cy="19" r="3.6" fill="#F2CC8F" opacity="0.74"/>
    </pattern>
    <pattern id="${u}_tex_rainbow" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <rect x="0" y="0" width="48" height="10" fill="#E07A5F" opacity="0.9"/>
      <rect x="0" y="10" width="48" height="10" fill="#F2CC8F" opacity="0.92"/>
      <rect x="0" y="20" width="48" height="10" fill="#81B29A" opacity="0.9"/>
      <rect x="0" y="30" width="48" height="10" fill="#6BA3BE" opacity="0.9"/>
      <rect x="0" y="40" width="48" height="8" fill="#B8A1D9" opacity="0.92"/>
    </pattern>
  `;
}

function resolveFabricFill(texture = 'solid', baseColor = '#B8A1D9', u = 'tl04') {
  if (texture === 'sparkle') return `url(#${u}_tex_sparkle)`;
  if (texture === 'polka') return `url(#${u}_tex_polka)`;
  if (texture === 'rainbow') return `url(#${u}_tex_rainbow)`;
  return baseColor;
}

const TAILOR_HEAD_ITEMS_6 = Object.freeze([
  {
    id: 'hair_wavy_strands',
    slot: 'head',
    assetSlot: 'tailor.hair.wavy_strands',
    trName: 'Dalgalı Boyanabilir Tutamlar',
    enName: 'Wavy Dyeable Locks',
    defaultColor: '#E07A5F',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_curly_puffs',
    slot: 'head',
    assetSlot: 'tailor.hair.curly_puffs',
    trName: 'Kıvırcık Bulut Bukleler',
    enName: 'Curly Cloud Puffs',
    defaultColor: '#B8A1D9',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['strand_left', 'strand_top', 'strand_right'],
  },
  {
    id: 'hair_braid_ribbons',
    slot: 'head',
    assetSlot: 'tailor.hair.braid_ribbons',
    trName: 'Kurdeleli Masal Örgüsü',
    enName: 'Ribbon Story Braid',
    defaultColor: '#C98A54',
    defaultAccent: '#6BA3BE',
    dyeRegions: ['strand_top', 'strand_left', 'ribbon'],
  },
  {
    id: 'crown_star_tiara',
    slot: 'head',
    assetSlot: 'tailor.head.crown_star_tiara',
    trName: 'Yıldızlı Masal Tacı',
    enName: 'Starlight Tiara Crown',
    defaultColor: '#F2CC8F',
    defaultAccent: '#E07A5F',
    dyeRegions: ['crown_base', 'crown_gem'],
  },
  {
    id: 'veil_flower_wreath',
    slot: 'head',
    assetSlot: 'tailor.head.veil_flower_wreath',
    trName: 'Çiçekli Masal Duvağı',
    enName: 'Blossom Story Veil',
    defaultColor: '#FFF4E0',
    defaultAccent: '#E9A5B2',
    dyeRegions: ['veil_cloth', 'wreath_flowers'],
  },
  {
    id: 'hat_wizard_stars',
    slot: 'head',
    assetSlot: 'tailor.head.hat_wizard_stars',
    trName: 'Yıldızlı Hayal Şapkası',
    enName: 'Starry Dreamer Hat',
    defaultColor: '#6BA3BE',
    defaultAccent: '#F2CC8F',
    dyeRegions: ['hat_cone', 'hat_band'],
  },
]);

function renderHeadItemFragment(
  itemId,
  { color, accent, strandColors = {}, texture = 'solid', u = 'tl04' } = {},
) {
  const item = TAILOR_HEAD_ITEMS_6.find((i) => i.id === itemId);
  const c1 = color || item?.defaultColor || '#E07A5F';
  const c2 = accent || item?.defaultAccent || '#F2CC8F';
  const fillMain = resolveFabricFill(texture, c1, u);
  const sL = strandColors.strand_left || c1;
  const sT = strandColors.strand_top || c2;
  const sR = strandColors.strand_right || c1;

  switch (itemId) {
    case 'hair_wavy_strands':
      return `<g data-tailor-item="hair_wavy_strands" transform="translate(200, 118)">
        <path data-dye-region="strand_left" d="M-46 6 C-76 24 -84 72 -58 96 C-42 74 -44 40 -34 18 Z"
          fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_right" d="M46 6 C76 24 84 72 58 96 C42 74 44 40 34 18 Z"
          fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="strand_top" d="M-48 10 C-36 -30 36 -30 48 10 C24 -4 -24 -4 -48 10 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_curly_puffs':
      return `<g data-tailor-item="hair_curly_puffs" transform="translate(200, 118)">
        <circle data-dye-region="strand_left" cx="-54" cy="14" r="24" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <circle data-dye-region="strand_right" cx="54" cy="14" r="24" fill="${sR}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="strand_top" d="M-38 2 C-42 -26 -14 -38 0 -26 C16 -40 44 -24 38 2 C18 -6 -18 -6 -38 2 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
      </g>`;

    case 'hair_braid_ribbons':
      return `<g data-tailor-item="hair_braid_ribbons" transform="translate(200, 118)">
        <path data-dye-region="strand_top" d="M-46 8 C-34 -26 34 -26 46 8 C20 -4 -20 -4 -46 8 Z"
          fill="${sT}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g data-dye-region="strand_left" fill="${sL}" stroke="${TAILOR_INK}" stroke-width="3.8">
          <ellipse cx="-52" cy="28" rx="14" ry="12"/>
          <ellipse cx="-56" cy="48" rx="13" ry="11"/>
          <ellipse cx="-54" cy="68" rx="12" ry="10"/>
        </g>
        <g data-dye-region="ribbon" transform="translate(-54, 80)">
          <path d="M0 0 L-16 -8 L-14 10 Z M0 0 L16 -8 L14 10 Z" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="0" cy="0" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'crown_star_tiara':
      return `<g data-tailor-item="crown_star_tiara" transform="translate(200, 114)">
        <path data-dye-region="crown_base" d="M-36 6 L-42 -22 L-16 -6 L0 -32 L16 -6 L42 -22 L36 6 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <circle data-dye-region="crown_gem" cx="0" cy="-12" r="7.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="-24" cy="-6" r="5" fill="#6BA3BE" stroke="${TAILOR_INK}" stroke-width="2.6"/>
        <circle cx="24" cy="-6" r="5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'veil_flower_wreath':
      return `<g data-tailor-item="veil_flower_wreath" transform="translate(200, 118)">
        <path data-dye-region="veil_cloth" d="M-46 0 C-78 44 -86 112 -64 144 C-26 130 26 130 64 144 C86 112 78 44 46 0 Z"
          fill="${fillMain}" fill-opacity="0.72" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <g data-dye-region="wreath_flowers">
          <path d="M-42 2 Q0 -14 42 2" fill="none" stroke="#81B29A" stroke-width="7" stroke-linecap="round"/>
          <circle cx="-26" cy="-4" r="9.5" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="0" cy="-9" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.8"/>
          <circle cx="26" cy="-4" r="9.5" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        </g>
      </g>`;

    case 'hat_wizard_stars':
    default:
      return `<g data-tailor-item="hat_wizard_stars" transform="translate(200, 114)">
        <ellipse cx="0" cy="6" rx="54" ry="13" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2"/>
        <path data-dye-region="hat_cone" d="M-34 4 C-22 -36 -6 -66 12 -74 C24 -52 32 -22 34 4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path data-dye-region="hat_band" d="M-32 0 Q0 8 32 0" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
        <path d="M2 -36 L5 -28 L13 -27 L7 -22 L8 -14 L2 -18 L-4 -14 L-3 -22 L-9 -27 L-1 -28 Z"
          fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.2" stroke-linejoin="round"/>
      </g>`;
  }
}

/**
 * Boya · Duy · Söyle — Paket 04: Masal Terzisi & Kuaför — Kostümler, Ayakkabılar & Kese Eşlikçileri
 * Klasör: src/assets-pack/studio-drops/04-masal-terzisi-kuafor/
 *
 * - Paket 01 BOBO_ANCHORS tam uyumlu (`head`, `neck`, `outfit`, `pouch`, `hand` + `shoes`)
 * - 18 toplam Terzi & Kuaför öğesi (6 baş/saç + 6 kostüm/pelerin + 2 ayakkabı + 2 kese eşlikçisi + 2 el aracı)
 * - Canlı renk ve kumaş dokusu (solid | sparkle | polka | rainbow)
 */


const TAILOR_BODY_ITEMS_12 = Object.freeze([
  // 4 Outfits (anchor: 200,255)
  { id: 'outfit_sparkle_gown', slot: 'outfit', assetSlot: 'tailor.outfit.sparkle_gown', trName: 'Masal Balo Elbisesi', enName: 'Storybook Gala Dress', defaultColor: '#B8A1D9', defaultAccent: '#F2CC8F' },
  { id: 'outfit_flower_bridal', slot: 'outfit', assetSlot: 'tailor.outfit.flower_bridal', trName: 'Çiçekli Tül Elbise', enName: 'Blossom Tulle Gown', defaultColor: '#FFF4E0', defaultAccent: '#E9A5B2' },
  { id: 'outfit_hero_tunic', slot: 'outfit', assetSlot: 'tailor.outfit.hero_tunic', trName: 'Yıldızlı Kahraman Tuniği', enName: 'Star Hero Tunic', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'outfit_meadow_overalls', slot: 'outfit', assetSlot: 'tailor.outfit.meadow_overalls', trName: 'Çiçekli Terzi Tulumu', enName: 'Garden Tailor Overalls', defaultColor: '#81B29A', defaultAccent: '#E07A5F' },
  // 2 Capes / Collars (anchor: 200,210)
  { id: 'neck_velvet_cape', slot: 'neck', assetSlot: 'tailor.neck.velvet_cape', trName: 'Sihirli Masal Pelerini', enName: 'Magic Story Cape', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  { id: 'neck_petal_collar', slot: 'neck', assetSlot: 'tailor.neck.petal_collar', trName: 'Çiçek Yaprağı Yaka', enName: 'Petal Ruffle Collar', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Shoes (anchor: 200,342)
  { id: 'shoes_glass_slippers', slot: 'shoes', assetSlot: 'tailor.shoes.glass_slippers', trName: 'Parıltılı Masal Ayakkabısı', enName: 'Sparkle Story Slippers', defaultColor: '#6BA3BE', defaultAccent: '#F2CC8F' },
  { id: 'shoes_rainbow_boots', slot: 'shoes', assetSlot: 'tailor.shoes.rainbow_boots', trName: 'Macera Yağmur Botu', enName: 'Adventure Rainbow Boots', defaultColor: '#E07A5F', defaultAccent: '#F2CC8F' },
  // 2 Pouch Companions (anchor: 200,276 — Umi kangaroo pouch!)
  { id: 'pouch_mini_dragon', slot: 'pouch', assetSlot: 'tailor.pouch.mini_dragon', trName: 'Kese Dostu Yavru Ejderha', enName: 'Pouch Baby Dragon', defaultColor: '#81B29A', defaultAccent: '#F2CC8F' },
  { id: 'pouch_flower_bouquet', slot: 'pouch', assetSlot: 'tailor.pouch.flower_bouquet', trName: 'Kese Sürprizi Çiçek Buketi', enName: 'Pouch Wildflower Bouquet', defaultColor: '#E9A5B2', defaultAccent: '#81B29A' },
  // 2 Hand Props (anchor: 136,246)
  { id: 'hand_star_wand', slot: 'hand', assetSlot: 'tailor.hand.star_wand', trName: 'Yıldızlı Masal Asası', enName: 'Starlight Magic Wand', defaultColor: '#F2CC8F', defaultAccent: '#B8A1D9' },
  { id: 'hand_tailor_comb', slot: 'hand', assetSlot: 'tailor.hand.tailor_comb', trName: 'Sihirli Kuaför Tarağı', enName: 'Magic Salon Brush', defaultColor: '#E07A5F', defaultAccent: '#FFF4E0' },
]);

const TAILOR_ITEMS_18 = Object.freeze([
  ...TAILOR_HEAD_ITEMS_6,
  ...TAILOR_BODY_ITEMS_12,
]);

function renderTailorLayerFragment(
  itemId,
  { color, accent, strandColors, texture = 'solid', u = 'tl04' } = {},
) {
  if (TAILOR_HEAD_ITEMS_6.some((h) => h.id === itemId)) {
    return renderHeadItemFragment(itemId, { color, accent, strandColors, texture, u });
  }

  const item = TAILOR_BODY_ITEMS_12.find((i) => i.id === itemId) || TAILOR_BODY_ITEMS_12[0];
  const c1 = color || item.defaultColor;
  const c2 = accent || item.defaultAccent;
  const fillMain = resolveFabricFill(texture, c1, u);

  switch (item.id) {
    case 'outfit_sparkle_gown':
      return `<g data-tailor-item="outfit_sparkle_gown" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-42 -16 L42 -16 C64 22 76 58 68 78 C24 88 -24 88 -68 78 C-76 58 -64 22 -42 -16 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 C-18 -34 18 -34 36 -44 L42 -12 L-42 -12 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M-44 -14 Q0 -4 44 -14" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="0" cy="-10" r="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'outfit_flower_bridal':
      return `<g data-tailor-item="outfit_flower_bridal" transform="translate(200, 255)">
        <path data-dye-region="skirt" d="M-44 -14 L44 -14 C70 24 82 62 72 80 C48 72 30 86 0 80 C-30 86 -48 72 -72 80 C-82 62 -70 24 -44 -14 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path data-dye-region="bodice" d="M-36 -44 Q0 -30 36 -44 L42 -12 L-42 -12 Z"
          fill="#FFFDF7" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="0" cy="-10" r="8" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="18" cy="-12" r="7" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'outfit_hero_tunic':
      return `<g data-tailor-item="outfit_hero_tunic" transform="translate(200, 255)">
        <path data-dye-region="bodice" d="M-46 -44 L46 -44 L54 58 C20 68 -20 68 -54 58 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-48" y="10" width="96" height="14" rx="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <path d="M0 -30 L6 -14 L22 -12 L10 -2 L13 12 L0 4 L-13 12 L-10 -2 L-22 -12 L-6 -14 Z"
          fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>`;

    case 'outfit_meadow_overalls':
      return `<g data-tailor-item="outfit_meadow_overalls" transform="translate(200, 255)">
        <path d="M-28 -44 L-24 -8 M28 -44 L24 -8" stroke="${c1}" stroke-width="12" stroke-linecap="round"/>
        <path data-dye-region="bodice" d="M-42 -14 L42 -14 L48 64 L10 64 L6 36 L-6 36 L-10 64 L-48 64 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <rect x="-20" y="2" width="40" height="24" rx="8" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
        <circle cx="-24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
        <circle cx="24" cy="-12" r="5" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="2.4"/>
      </g>`;

    case 'neck_velvet_cape':
      return `<g data-tailor-item="neck_velvet_cape" transform="translate(200, 210)">
        <path data-dye-region="cape" d="M-38 0 C-74 28 -88 86 -72 118 C-26 106 26 106 72 118 C88 86 74 28 38 0 C14 14 -14 14 -38 0 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="10" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3.4"/>
      </g>`;

    case 'neck_petal_collar':
      return `<g data-tailor-item="neck_petal_collar" transform="translate(200, 210)">
        <path data-dye-region="collar" d="M-42 -4 C-44 22 -24 28 -14 14 C-6 30 6 30 14 14 C24 28 44 22 42 -4 Q0 10 -42 -4 Z"
          fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="8" r="6" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.6"/>
      </g>`;

    case 'shoes_glass_slippers':
      return `<g data-tailor-item="shoes_glass_slippers" transform="translate(200, 342)">
        <path d="M-56 -8 C-62 12 -24 16 -12 8 C-10 -4 -22 -10 -34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M56 -8 C62 12 24 16 12 8 C10 -4 22 -10 34 -4 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="-36" cy="2" r="5" fill="${c2}"/><circle cx="36" cy="2" r="5" fill="${c2}"/>
      </g>`;

    case 'shoes_rainbow_boots':
      return `<g data-tailor-item="shoes_rainbow_boots" transform="translate(200, 342)">
        <path d="M-46 -26 L-20 -26 L-18 12 L-58 12 C-62 -2 -52 -6 -46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M46 -26 L20 -26 L18 12 L58 12 C62 -2 52 -6 46 -6 Z" fill="${fillMain}" stroke="${TAILOR_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-48" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
        <rect x="18" y="-26" width="30" height="8" rx="4" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="2.8"/>
      </g>`;

    case 'pouch_mini_dragon':
      return `<g data-tailor-item="pouch_mini_dragon" transform="translate(200, 276)">
        <path d="M-16 -22 L-22 -38 L-8 -28 M16 -22 L22 -38 L8 -28" fill="${c2}" stroke="${TAILOR_INK}" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-10" rx="22" ry="18" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6"/>
        <circle cx="-8" cy="-12" r="3.4" fill="${TAILOR_INK}"/><circle cx="8" cy="-12" r="3.4" fill="${TAILOR_INK}"/>
        <path d="M-5 -4 Q0 1 5 -4" fill="none" stroke="${TAILOR_INK}" stroke-width="2.6" stroke-linecap="round"/>
      </g>`;

    case 'pouch_flower_bouquet':
      return `<g data-tailor-item="pouch_flower_bouquet" transform="translate(200, 276)">
        <path d="M-14 0 L-18 -24 M0 0 L0 -30 M14 0 L18 -24" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="-18" cy="-24" r="10" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="0" cy="-32" r="11" fill="#F2CC8F" stroke="${TAILOR_INK}" stroke-width="3"/>
        <circle cx="18" cy="-24" r="10" fill="#B8A1D9" stroke="${TAILOR_INK}" stroke-width="3"/>
      </g>`;

    case 'hand_star_wand':
      return `<g data-tailor-item="hand_star_wand" transform="translate(136, 246)">
        <path d="M12 26 L-22 -30" stroke="#C98A54" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M12 26 L-22 -30" stroke="${TAILOR_INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M-24 -56 L-17 -38 L2 -36 L-12 -24 L-8 -6 L-24 -16 L-40 -6 L-36 -24 L-50 -36 L-31 -38 Z"
          fill="${c1}" stroke="${TAILOR_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <circle cx="-24" cy="-30" r="6" fill="${c2}"/>
      </g>`;

    case 'hand_tailor_comb':
    default:
      return `<g data-tailor-item="hand_tailor_comb" transform="translate(136, 246)">
        <path d="M8 30 L-6 -4" stroke="${c1}" stroke-width="11" stroke-linecap="round"/>
        <path d="M8 30 L-6 -4" stroke="${TAILOR_INK}" stroke-width="3.2" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-24" rx="22" ry="28" transform="rotate(-24 -14 -24)" fill="${c1}" stroke="${TAILOR_INK}" stroke-width="4"/>
        <ellipse cx="-14" cy="-24" rx="13" ry="18" transform="rotate(-24 -14 -24)" fill="${c2}"/>
      </g>`;
  }
}

/**
 * Tek bir Terzi/Kuaför öğesini bağımsız 400×400 (Umi 5-slot koordinatlı) SVG olarak üretir.
 * @param {string} itemId
 * @param {{ color?: string, accent?: string, strandColors?: Record<string, string>, texture?: 'solid'|'sparkle'|'polka'|'rainbow', uid?: string }} [options]
 */
function renderTailorItemSvg(
  itemId,
  { color, accent, strandColors, texture = 'solid', uid = 'tl04' } = {},
) {
  const item = TAILOR_ITEMS_18.find((i) => i.id === itemId) || TAILOR_ITEMS_18[0];
  const u = `${uid}_${item.id}`;
  const baseColor = color || item.defaultColor;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-tailor-slot="${item.slot}" data-tailor-id="${item.id}" data-texture="${texture}" role="img" aria-label="${item.trName}">
    <defs>
      ${renderTailorPatternDefs(u, baseColor)}
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTailorLayerFragment(item.id, { color: baseColor, accent, strandColors, texture, u })}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TAILOR_PACK04 = {
    TAILOR_TEXTURES_4,
    TAILOR_DYE_PALETTE,
    TAILOR_ITEMS_18,
    renderTailorPatternDefs,
    renderTailorLayerFragment,
    renderTailorItemSvg,
  };
}

})();
// ---- 05-sihirli-garaj-pist (garage-vehicles.js, adventure-track.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 05: Sihirli Garaj — 5 Çamur Katmanlı Araç & Değiştirilebilir Parçalar
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 *
 * - 5 resimli kitap aracı (viewBox="0 0 520 340"): firetruck, excavator, rocket_car, monster_truck, race_car
 * - 3 kademeli yıkama: 'muddy' (5 dokunulabilir çamur lekesi data-mud-spot="1..5") | 'soapy' (sabun köpüğü) | 'clean' (yıldız cilası)
 * - Değiştirilebilir tekerlekler (classic | monster | star) ve tavan aksesuarları (none | siren | wings | flag)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech pastel guaj, kâğıt greni
 */

const GARAGE_INK = '#3D322C';
const VEHICLE_VIEWBOX = Object.freeze({ width: 520, height: 340 });

const GARAGE_VEHICLES_5 = Object.freeze([
  {
    id: 'firetruck',
    assetSlot: 'garage.vehicle.firetruck',
    fileName: 'svg/vehicle-firetruck.svg',
    trName: 'İtfaiye Arabası',
    enName: 'Story Firetruck',
    defaultColor: '#E07A5F',
    accentColor: '#F2CC8F',
    wheelL: { x: 148, y: 262 },
    wheelR: { x: 374, y: 262 },
    roofAnchor: { x: 258, y: 94 },
    defaultAddon: 'siren',
    defaultWheel: 'classic',
  },
  {
    id: 'excavator',
    assetSlot: 'garage.vehicle.excavator',
    fileName: 'svg/vehicle-excavator.svg',
    trName: 'Sarı Kepçe',
    enName: 'Friendly Excavator',
    defaultColor: '#F2CC8F',
    accentColor: '#E07A5F',
    wheelL: { x: 162, y: 264 },
    wheelR: { x: 342, y: 264 },
    roofAnchor: { x: 242, y: 98 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'rocket_car',
    assetSlot: 'garage.vehicle.rocket_car',
    fileName: 'svg/vehicle-rocket_car.svg',
    trName: 'Yıldız Roket-Araba',
    enName: 'Star Rocket Car',
    defaultColor: '#B8A1D9',
    accentColor: '#F2CC8F',
    wheelL: { x: 158, y: 262 },
    wheelR: { x: 364, y: 262 },
    roofAnchor: { x: 256, y: 112 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
  {
    id: 'monster_truck',
    assetSlot: 'garage.vehicle.monster_truck',
    fileName: 'svg/vehicle-monster_truck.svg',
    trName: 'Pastel Canavar Kamyon',
    enName: 'Pastel Monster Truck',
    defaultColor: '#81B29A',
    accentColor: '#E07A5F',
    wheelL: { x: 146, y: 252 },
    wheelR: { x: 374, y: 252 },
    roofAnchor: { x: 260, y: 88 },
    defaultAddon: 'flag',
    defaultWheel: 'monster',
  },
  {
    id: 'race_car',
    assetSlot: 'garage.vehicle.race_car',
    fileName: 'svg/vehicle-race_car.svg',
    trName: 'Gökkuşağı Yarış Arabası',
    enName: 'Rainbow Race Car',
    defaultColor: '#6BA3BE',
    accentColor: '#F2CC8F',
    wheelL: { x: 152, y: 264 },
    wheelR: { x: 372, y: 264 },
    roofAnchor: { x: 262, y: 128 },
    defaultAddon: 'wings',
    defaultWheel: 'star',
  },
]);

const WHEEL_STYLES_3 = Object.freeze([
  { id: 'classic', trName: 'Klasik Tekerlek', enName: 'Classic Wheel' },
  { id: 'monster', trName: 'Dev Tırtıllı Teker', enName: 'Monster Wheel' },
  { id: 'star', trName: 'Yıldız Jant', enName: 'Star Rim Wheel' },
]);

const TOP_ADDONS_4 = Object.freeze([
  { id: 'none', trName: 'Sade Tavan', enName: 'Clean Roof' },
  { id: 'siren', trName: 'Parlayan Siren', enName: 'Glowing Siren' },
  { id: 'wings', trName: 'Masal Kanadı', enName: 'Story Wings' },
  { id: 'flag', trName: 'Yıldızlı Bayrak', enName: 'Star Flag' },
]);

function renderWheel(x, y, style, u, animated) {
  const spin = animated ? `class="${u}_spin"` : '';
  const outerR = style === 'monster' ? 54 : 42;
  const innerR = style === 'monster' ? 24 : 20;
  const treads = style === 'monster'
    ? [0, 45, 90, 135, 180, 225, 270, 315].map((deg) =>
        `<rect x="-7" y="${-outerR - 6}" width="14" height="12" rx="4" transform="rotate(${deg})" fill="#574B44" stroke="${GARAGE_INK}" stroke-width="2.4"/>`,
      ).join('')
    : '';
  const hub = style === 'star'
    ? `<path d="M0 -16 L5 -5 L16 -4 L7 4 L10 15 L0 9 L-10 15 L-7 4 L-16 -4 L-5 -5 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2.6" stroke-linejoin="round"/>`
    : `<circle cx="0" cy="0" r="${innerR}" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
       <circle cx="0" cy="0" r="8" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="2.6"/>`;

  return `<g transform="translate(${x}, ${y})" data-part="wheel" data-wheel-style="${style}">
    <g ${spin}>
      ${treads}
      <circle cx="0" cy="0" r="${outerR}" fill="#5E524B" stroke="${GARAGE_INK}" stroke-width="4.6"/>
      ${hub}
    </g>
  </g>`;
}

function renderTopAddon(x, y, addon, u, animated) {
  if (addon === 'none') return '';
  const pulse = animated ? `class="${u}_pulse"` : '';
  if (addon === 'siren') {
    return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="siren">
      <circle cx="0" cy="-16" r="28" fill="#F2CC8F" opacity="0.34" ${pulse}/>
      <path d="M-18 4 C-18 -24 18 -24 18 4 Z" fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="3.8"/>
      <rect x="-22" y="2" width="44" height="10" rx="4" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.2"/>
    </g>`;
  }
  if (addon === 'wings') {
    return `<g transform="translate(${x - 36}, ${y + 24})" data-part="addon" data-addon="wings">
      <path d="M0 0 C-44 -42 -96 -28 -86 6 C-62 0 -46 18 -14 18 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-16 4 C-46 -12 -64 -4 -66 6" fill="none" stroke="#B8A1D9" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }
  return `<g transform="translate(${x}, ${y})" data-part="addon" data-addon="flag">
    <path d="M0 8 L0 -46" stroke="${GARAGE_INK}" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M0 -44 C22 -52 38 -32 54 -40 L50 -16 C34 -8 18 -26 0 -18 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
  </g>`;
}

function renderVehicleBody(vehicle, bodyColor, accent) {
  switch (vehicle.id) {
    case 'firetruck':
      return `<g data-paint-region="body">
        <!-- Ladder on roof -->
        <path d="M104 114 L318 114 M104 96 L318 96 M136 96 L136 114 M176 96 L176 114 M216 96 L216 114 M256 96 L256 114 M296 96 L296 114"
          stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M84 252 L84 134 C84 116 100 112 122 112 L344 112 C372 112 396 132 414 166 L442 184 C454 192 456 212 452 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M324 128 L384 128 C398 140 408 158 412 174 L324 174 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="108" y="192" width="212" height="22" rx="10" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <circle cx="436" cy="214" r="11" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
      </g>`;

    case 'excavator':
      return `<g data-paint-region="body">
        <!-- Articulated friendly digger arm + scoop -->
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${accent}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M332 180 L414 112 L456 178" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M432 184 L486 170 C494 206 476 238 440 236 Z" fill="#C98A54" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cabin & body -->
        <path d="M112 252 L112 178 C112 162 126 154 146 154 L172 154 L182 108 C186 96 202 92 222 92 L292 92 C312 92 326 106 330 130 L346 168 L368 184 L368 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M198 112 L294 112 C304 112 310 124 314 156 L192 156 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>`;

    case 'rocket_car':
      return `<g data-paint-region="body">
        <!-- Pastel rocket booster flame -->
        <path d="M84 206 C46 196 34 218 56 232 C38 242 54 256 84 242 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <!-- Sleek rocket fuselage -->
        <path d="M86 248 C82 174 140 138 240 132 C340 126 426 158 462 204 C446 236 392 252 330 252 L86 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Glass bubble cockpit -->
        <path d="M196 144 C216 96 306 96 326 144 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M132 198 C210 184 318 186 410 202" fill="none" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'monster_truck':
      return `<g data-paint-region="body">
        <path d="M90 218 L96 156 C100 138 116 130 144 130 L176 130 L198 92 C210 82 296 82 316 94 L350 132 L416 142 C438 148 448 168 448 218 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M208 102 L306 102 L332 138 L194 138 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M116 184 L424 184" stroke="${accent}" stroke-width="14" stroke-linecap="round"/>
      </g>`;

    case 'race_car':
    default:
      return `<g data-paint-region="body">
        <!-- Rear pastel spoiler -->
        <path d="M86 196 L72 146 L112 146 L118 192 Z" fill="${accent}" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M84 252 C84 194 132 164 220 156 C250 124 318 124 348 158 C408 166 450 188 462 224 C464 242 448 252 426 252 Z"
          fill="${bodyColor}" stroke="${GARAGE_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M236 160 C254 132 308 132 330 160 Z" fill="#DDF0F8" stroke="${GARAGE_INK}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="282" cy="206" r="20" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="3.6"/>
        <path d="M282 192 L286 202 L296 203 L288 210 L290 220 L282 214 L274 220 L276 210 L268 203 L278 202 Z" fill="${accent}"/>
      </g>`;
  }
}

function renderWashOverlays(washStage, u, animated) {
  if (washStage === 'muddy') {
    const spots = [
      [1, 152, 206, 26, 16],
      [2, 232, 184, 30, 18],
      [3, 308, 214, 28, 16],
      [4, 386, 198, 24, 15],
      [5, 266, 234, 22, 13],
    ];
    return `<g data-mud-layer="true">
      ${spots.map(([id, cx, cy, rx, ry]) =>
        `<g data-mud-spot="${id}" transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#8C6245" opacity="0.88" stroke="${GARAGE_INK}" stroke-width="2.6"/>
          <circle cx="${rx * 0.65}" cy="${-ry * 0.55}" r="6" fill="#8C6245" opacity="0.82"/>
        </g>`,
      ).join('')}
    </g>`;
  }
  if (washStage === 'soapy') {
    const floatCls = animated ? `class="${u}_float"` : '';
    const bubbles = [[148,176,18],[198,144,24],[264,174,22],[334,156,26],[394,186,18],[242,226,20],[310,218,16]];
    return `<g data-bubble-layer="true" ${floatCls}>
      ${bubbles.map(([cx, cy, r]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E6F5FA" fill-opacity="0.72" stroke="#6BA3BE" stroke-width="2.8"/>
         <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.24}" fill="#FFFDF7"/>`,
      ).join('')}
    </g>`;
  }
  // clean star-shine polish
  const pulse = animated ? `class="${u}_pulse"` : '';
  return `<g data-shine-layer="true" ${pulse}>
    <path d="M138 124 L143 136 L155 141 L143 146 L138 158 L133 146 L121 141 L133 136 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M366 108 L372 122 L386 128 L372 134 L366 148 L360 134 L346 128 L360 122 Z" fill="#FFFDF7" stroke="${GARAGE_INK}" stroke-width="2"/>
    <path d="M446 154 L450 163 L459 167 L450 171 L446 180 L442 171 L433 167 L442 163 Z" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="1.8"/>
  </g>`;
}

/**
 * 5 Sihirli Garaj aracından birini yıkama katmanı ve seçili tekerlek/tavan parçalarıyla SVG olarak üretir.
 * @param {'firetruck'|'excavator'|'rocket_car'|'monster_truck'|'race_car'} [vehicleId]
 * @param {{ bodyColor?: string, accentColor?: string, washStage?: 'muddy'|'soapy'|'clean', wheelStyle?: 'classic'|'monster'|'star', topAddon?: 'none'|'siren'|'wings'|'flag', animated?: boolean, uid?: string }} [options]
 */
function renderGarageVehicleSvg(
  vehicleId = 'firetruck',
  { bodyColor, accentColor, washStage = 'muddy', wheelStyle, topAddon, animated = true, uid = 'gr05' } = {},
) {
  const v = GARAGE_VEHICLES_5.find((x) => x.id === vehicleId) || GARAGE_VEHICLES_5[0];
  const color = bodyColor || v.defaultColor;
  const accent = accentColor || v.accentColor;
  const wStyle = wheelStyle || v.defaultWheel;
  const addon = topAddon !== undefined ? topAddon : v.defaultAddon;
  const u = `${uid}_${v.id}`;

  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 3.2s linear infinite}
        .${u}_float{animation:${u}_kf 3.6s ease-in-out infinite}
        .${u}_pulse{animation:${u}_kp 2.8s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kf{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes ${u}_kp{0%,100%{opacity:.65;transform:scale(.96)}50%{opacity:1;transform:scale(1.04)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_float,.${u}_pulse{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340" data-vehicle-id="${v.id}" data-wash-stage="${washStage}" role="img" aria-label="${v.trName}">
    <defs>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="264" cy="306" rx="184" ry="18" fill="#3D322C" opacity="0.12"/>
      ${renderTopAddon(v.roofAnchor.x, v.roofAnchor.y, addon, u, animated)}
      ${renderVehicleBody(v, color, accent)}
      ${renderWashOverlays(washStage, u, animated)}
      ${renderWheel(v.wheelL.x, v.wheelL.y, wStyle, u, animated)}
      ${renderWheel(v.wheelR.x, v.wheelR.y, wStyle, u, animated)}
    </g>
  </svg>`;
}

/**
 * Boya · Duy · Söyle — Paket 05: Köprülü & Gökkuşağı Rampalı 16:9 Macera Sürüş Pisti
 * Klasör: src/assets-pack/studio-drops/05-sihirli-garaj-pist/
 */


const TRACK_VIEWBOX = Object.freeze({ width: 1600, height: 900 });

const TRACK_HOTSPOTS_5 = Object.freeze([
  { id: 'track_windmill', xPercent: 14, yPercent: 42, wordEn: 'windmill', wordTr: 'yel değirmeni', reactionTr: 'Yel değirmeni aracına neşeyle rüzgâr verdi!' },
  { id: 'track_bridge', xPercent: 39, yPercent: 66, wordEn: 'wooden bridge', wordTr: 'tahta köprü', reactionTr: 'Takır tukır! Tahta köprüden derenin üstünden geçtin!' },
  { id: 'track_creek', xPercent: 41, yPercent: 84, wordEn: 'sparkling creek', wordTr: 'şırıl şırıl dere', reactionTr: 'Deredeki minik ördek yavrusu korna sesine sevindi!' },
  { id: 'track_rainbow_ramp', xPercent: 68, yPercent: 58, wordEn: 'rainbow ramp', wordTr: 'gökkuşağı rampası', reactionTr: 'Vuuuv! Gökkuşağı rampasından yıldızlara zıpladın!' },
  { id: 'track_finish_arch', xPercent: 89, yPercent: 52, wordEn: 'finish arch', wordTr: 'kutlama takı', reactionTr: 'Yaşasın! Kutlama takından rengârenk konfetiler yağdı!' },
]);

/**
 * 16:9 (1600×900) köprülü ve gökkuşağı rampalı macera sürüş pisti SVG'si üretir.
 * @param {{ animated?: boolean, uid?: string }} [options]
 */
function renderAdventureTrackSvg({ animated = true, uid = 'trk05' } = {}) {
  const u = uid;
  const css = animated
    ? `<style>
        .${u}_spin{animation:${u}_ksp 9s linear infinite}
        .${u}_drift{animation:${u}_kd 14s ease-in-out infinite}
        .${u}_sway{transform-origin:center top;animation:${u}_ks 4s ease-in-out infinite}
        @keyframes ${u}_ksp{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes ${u}_kd{0%,100%{transform:translateX(0)}50%{transform:translateX(26px)}}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_spin,.${u}_drift,.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" data-track-id="adventure_bridge" role="img" aria-label="Sihirli Garaj Macera Pisti">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6BA3BE"/><stop offset="56%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_meadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8EC3A8"/><stop offset="100%" stop-color="#6EA389"/>
      </linearGradient>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="1600" height="900" fill="url(#${u}_sky)"/>
      <circle cx="248" cy="136" r="52" fill="#F2CC8F"/>
      <!-- Clouds -->
      <g class="${animated ? `${u}_drift` : ''}">
        <path d="M510 156 C492 156 486 136 502 126 C512 102 548 98 570 112 C590 94 634 102 644 126 C664 128 668 156 646 156 Z" fill="#FFFDF7"/>
        <path d="M1110 144 C1094 144 1088 126 1102 118 C1112 98 1144 96 1164 108 C1182 94 1220 100 1228 120 C1246 122 1248 144 1230 144 Z" fill="#FFFDF7"/>
      </g>
      <!-- Rolling hills -->
      <path d="M-20 470 C280 370 620 440 980 390 C1280 350 1480 395 1620 375 L1620 920 L-20 920 Z" fill="#9EC7B1"/>
      <path d="M-20 570 C360 515 760 580 1180 520 C1420 490 1540 520 1620 505 L1620 920 L-20 920 Z" fill="url(#${u}_meadow)"/>

      <!-- Hotspot 1: Spinning Windmill -->
      <g transform="translate(224, 378)" data-hotspot-id="track_windmill">
        <path d="M-36 144 L-20 0 L20 0 L36 144 Z" fill="#FFF8EA" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <path d="M-28 4 L0 -26 L28 4 Z" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="4.2" stroke-linejoin="round"/>
        <g transform="translate(0, 8)" class="${animated ? `${u}_spin` : ''}">
          <rect x="-8" y="-76" width="16" height="152" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <rect x="-76" y="-8" width="152" height="16" rx="6" fill="#F2CC8F" stroke="${GARAGE_INK}" stroke-width="3.4"/>
          <circle cx="0" cy="0" r="10" fill="#E07A5F" stroke="${GARAGE_INK}" stroke-width="3"/>
        </g>
      </g>

      <!-- Hotspot 3: Sparkling Creek under Bridge -->
      <path d="M540 620 C590 700 660 760 710 920 L520 920 C490 780 480 690 540 620 Z"
        fill="#6BA3BE" stroke="${GARAGE_INK}" stroke-width="4" data-hotspot-id="track_creek"/>

      <!-- Main Driving Road & Vehicle Motion Path -->
      <path id="${u}_drive_path" d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="#EEDBB9" stroke-width="96" stroke-linecap="round"/>
      <path d="M-20 710 C190 710 310 680 450 640 C580 596 680 596 810 646 C940 694 1020 536 1120 562 C1230 590 1320 676 1620 664"
        fill="none" stroke="${GARAGE_INK}" stroke-width="4" stroke-dasharray="18 20" stroke-linecap="round" opacity="0.32"/>

      <!-- Hotspot 2: Arched Wooden Bridge -->
      <g data-hotspot-id="track_bridge">
        <path d="M446 618 C578 558 682 558 814 620" fill="none" stroke="#B57E52" stroke-width="18" stroke-linecap="round"/>
        <path d="M466 610 L466 564 M556 580 L556 534 M636 574 L636 528 M716 584 L716 538 M796 610 L796 564"
          stroke="${GARAGE_INK}" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M456 566 C578 518 684 518 806 568" fill="none" stroke="${GARAGE_INK}" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 4: Pastel Rainbow Jump Ramp -->
      <g data-hotspot-id="track_rainbow_ramp">
        <path d="M976 620 C1038 524 1110 512 1170 572" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
        <path d="M982 634 C1042 540 1108 528 1166 584" fill="none" stroke="#F2CC8F" stroke-width="14" stroke-linecap="round"/>
        <path d="M988 648 C1046 556 1106 544 1162 596" fill="none" stroke="#B8A1D9" stroke-width="14" stroke-linecap="round"/>
      </g>

      <!-- Hotspot 5: Celebration Finish Arch -->
      <g transform="translate(1420, 470)" data-hotspot-id="track_finish_arch">
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="#E07A5F" stroke-width="20" stroke-linecap="round"/>
        <path d="M-80 230 L-80 18 C-80 -54 80 -54 80 18 L80 230" fill="none" stroke="${GARAGE_INK}" stroke-width="4.4" stroke-linecap="round"/>
        <g data-finish-confetti="true" class="${animated ? `${u}_sway` : ''}">
          <circle cx="-42" cy="-22" r="9" fill="#F2CC8F"/><circle cx="0" cy="-34" r="10" fill="#81B29A"/>
          <circle cx="42" cy="-22" r="9" fill="#B8A1D9"/>
        </g>
      </g>

      <!-- Slot anchor where child's painted vehicle drives -->
      <g data-slot="vehicle-track-slot" data-anchor="340,636"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_GARAGE_PACK05 = {
    VEHICLE_VIEWBOX,
    TRACK_VIEWBOX,
    GARAGE_VEHICLES_5,
    WHEEL_STYLES_3,
    TOP_ADDONS_4,
    TRACK_HOTSPOTS_5,
    renderGarageVehicleSvg,
    renderAdventureTrackSvg,
  };
}

})();
// ---- 06-duygu-agac-cerceve (kindness-and-breath.js, keepsake-frames.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Paket 06: Canlı Büyüyen İyilik Ağacı & Nefes Balonu Sahnesi
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Canlı Büyüyen İyilik Ağacı (4 büyüme evresi + 5 bağımsız ağaç öğesi: yaprak, çiçek, meyve, kuş, huzur damlası)
 * - Nefes Balonu Sahnesi (5.2sn nefes halkası, 'inhale' | 'hold' | 'exhale', Umi sepet slotu)
 * - Sanat İncili: #3D322C organik kontur, Calm Tech guaj paleti, kâğıt greni
 */

const CALM_INK = '#3D322C';

const TREE_ORNAMENTS_5 = Object.freeze([
  { id: 'leaf', assetSlot: 'tree.ornament.leaf', fileName: 'svg/tree-leaf.svg', trName: 'İyilik Yaprağı', enName: 'Kindness Leaf' },
  { id: 'flower', assetSlot: 'tree.ornament.flower', fileName: 'svg/tree-flower.svg', trName: 'Paylaşma Çiçeği', enName: 'Sharing Blossom' },
  { id: 'fruit', assetSlot: 'tree.ornament.fruit', fileName: 'svg/tree-fruit.svg', trName: 'Cesaret Meyvesi', enName: 'Courage Apple' },
  { id: 'bird', assetSlot: 'tree.ornament.bird', fileName: 'svg/tree-bird.svg', trName: 'Neşe Kuşu', enName: 'Joy Songbird' },
  { id: 'calm_drop', assetSlot: 'tree.ornament.calm_drop', fileName: 'svg/tree-calm_drop.svg', trName: 'Huzur Damlası', enName: 'Calm Dewdrop' },
]);

function renderTreeOrnamentFragment(kind, x = 0, y = 0, scale = 1) {
  switch (kind) {
    case 'leaf':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="leaf">
        <path d="M0 16 C-18 4 -18 -18 0 -24 C18 -18 18 4 0 16 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M0 18 L0 -12" stroke="${CALM_INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>`;
    case 'flower':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="flower">
        <circle cx="0" cy="-12" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-7" cy="10" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="-11" cy="-3" r="9" fill="#E9A5B2" stroke="${CALM_INK}" stroke-width="2.6"/>
        <circle cx="0" cy="0" r="7" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.6"/>
      </g>`;
    case 'fruit':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="fruit">
        <path d="M0 -14 C-16 -22 -24 0 -14 14 C-6 22 6 22 14 14 C24 0 16 -22 0 -14 Z" fill="#E07A5F" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M0 -14 L3 -24" stroke="${CALM_INK}" stroke-width="3" stroke-linecap="round"/>
        <path d="M3 -20 C12 -24 16 -16 8 -14 Z" fill="#81B29A" stroke="${CALM_INK}" stroke-width="2.2"/>
      </g>`;
    case 'bird':
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="bird">
        <ellipse cx="0" cy="2" rx="18" ry="13" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="3.2"/>
        <path d="M-18 2 L-30 -6 L-24 8 Z" fill="#6BA3BE" stroke="${CALM_INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M16 -2 L25 1 L16 5 Z" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="2.4"/>
        <circle cx="8" cy="-3" r="2.8" fill="${CALM_INK}"/>
      </g>`;
    case 'calm_drop':
    default:
      return `<g transform="translate(${x},${y}) scale(${scale})" data-ornament="calm_drop">
        <path d="M0 -22 C14 -2 18 14 0 20 C-18 14 -14 -2 0 -22 Z" fill="#B8A1D9" stroke="${CALM_INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="-4" cy="4" r="3.5" fill="#FFFDF7" opacity="0.85"/>
      </g>`;
  }
}

function renderStandaloneOrnamentSvg(kind, { uid = 'orn06' } = {}) {
  const item = TREE_ORNAMENTS_5.find((o) => o.id === kind) || TREE_ORNAMENTS_5[0];
  const u = `${uid}_${item.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96" data-tree-ornament="${item.id}" role="img" aria-label="${item.trName}">
    <defs>
      <filter id="${u}_paper" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      ${renderTreeOrnamentFragment(item.id, 0, 0, 1.35)}
    </g>
  </svg>`;
}

/**
 * 4 evreli Canlı Büyüyen İyilik Ağacı SVG'si üretir (`agac.js` uyumlu).
 * @param {{ stage?: 1|2|3|4, leaves?: number, flowers?: number, fruits?: number, birds?: number, calmDrops?: number, animated?: boolean, uid?: string }} [options]
 */
function renderKindnessTreeSvg({
  stage = 4,
  leaves = 5,
  flowers = 4,
  fruits = 3,
  birds = 2,
  calmDrops = 3,
  animated = true,
  uid = 'tree06',
} = {}) {
  const u = `${uid}_s${stage}`;
  const canopyScale = stage === 1 ? 0.45 : stage === 2 ? 0.7 : stage === 3 ? 0.88 : 1;
  const leafPts = [[220,240],[310,170],[410,210],[250,310],[380,295],[320,250]];
  const flowerPts = [[248,196],[366,184],[436,268],[194,284]];
  const fruitPts = [[284,274],[358,246],[316,322]];
  const birdPts = [[206,180],[442,202]];
  const dropPts = [[230,356],[336,350],[414,348]];

  const css = animated
    ? `<style>
        .${u}_sway{transform-origin:320px 540px;animation:${u}_ks 5.2s ease-in-out infinite}
        @keyframes ${u}_ks{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}
        @media(prefers-reduced-motion:reduce){.${u}_sway{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" data-kindness-tree="true" data-tree-stage="${stage}" role="img" aria-label="Büyüyen İyilik Ağacı Evre ${stage}">
    <defs>
      <linearGradient id="${u}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E7F4F6"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <linearGradient id="${u}_canopy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#98C8B0"/><stop offset="100%" stop-color="#6F9F87"/>
      </linearGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="640" height="640" rx="36" fill="url(#${u}_bg)"/>
      <path d="M0 520 C170 486 470 486 640 520 L640 640 L0 640 Z" fill="#9BC7AE"/>
      <g class="${animated ? `${u}_sway` : ''}">
        <!-- Warm Storybook Trunk -->
        <path d="M276 544 C290 454 294 388 286 312 L354 312 C346 388 350 454 366 544 C336 554 306 554 276 544 Z"
          fill="#B57E52" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Growing Canopy -->
        <g transform="translate(320, 270) scale(${canopyScale}) translate(-320, -270)">
          <path d="M148 296 C116 206 196 122 288 134 C338 92 448 118 474 194 C524 224 508 332 430 348 C362 362 278 362 212 348 C172 342 156 322 148 296 Z"
            fill="url(#${u}_canopy)" stroke="${CALM_INK}" stroke-width="5.2" stroke-linejoin="round"/>
          <g data-tree-layer="leaves">${leafPts.slice(0, leaves).map(([x, y]) => renderTreeOrnamentFragment('leaf', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="flowers">${flowerPts.slice(0, flowers).map(([x, y]) => renderTreeOrnamentFragment('flower', x, y, 0.85)).join('')}</g>
          <g data-tree-layer="fruits">${fruitPts.slice(0, fruits).map(([x, y]) => renderTreeOrnamentFragment('fruit', x, y, 0.88)).join('')}</g>
          <g data-tree-layer="birds">${birdPts.slice(0, birds).map(([x, y]) => renderTreeOrnamentFragment('bird', x, y, 0.9)).join('')}</g>
          <g data-tree-layer="calmDrops">${dropPts.slice(0, calmDrops).map(([x, y]) => renderTreeOrnamentFragment('calm_drop', x, y, 0.78)).join('')}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 5.2sn nefes ritmli Sıcak Hava Nefes Balonu Sahnesi üretir.
 * @param {{ phase?: 'inhale'|'hold'|'exhale', animated?: boolean, uid?: string }} [options]
 */
function renderBreathBalloonSvg({ phase = 'inhale', animated = true, uid = 'br06' } = {}) {
  const u = `${uid}_${phase}`;
  const scale = phase === 'inhale' ? 1.07 : phase === 'hold' ? 1.04 : 0.94;
  const css = animated
    ? `<style>
        .${u}_breath{transform-origin:300px 260px;animation:${u}_kb 5.2s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:translateY(8px) scale(.94)}50%{transform:translateY(-14px) scale(1.06)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" data-breath-balloon="true" data-breath-phase="${phase}" role="img" aria-label="Nefes Balonu Sahnesi">
    <defs>
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#B8A1D9" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#DDF0F8"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <radialGradient id="${u}_aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F2CC8F" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <filter id="${u}_paper" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <rect width="600" height="600" rx="36" fill="url(#${u}_sky)"/>
      <!-- Soft drifting clouds -->
      <path d="M56 164 C42 164 38 148 50 140 C58 122 86 118 104 130 C120 116 154 122 162 142 C176 144 178 164 162 164 Z" fill="#FFFDF7" opacity="0.9"/>
      <path d="M430 434 C416 434 412 418 424 410 C432 392 460 388 478 400 C494 386 528 392 536 412 C550 414 552 434 536 434 Z" fill="#FFFDF7" opacity="0.9"/>
      <!-- Breathing Hot-Air Balloon -->
      <g class="${animated ? `${u}_breath` : ''}" transform="translate(300,260) scale(${animated ? 1 : scale}) translate(-300,-260)">
        <circle cx="300" cy="240" r="196" fill="url(#${u}_aura)"/>
        <path d="M300 94 C392 94 446 166 432 250 C420 318 366 364 334 388 L266 388 C234 364 180 318 168 250 C154 166 208 94 300 94 Z"
          fill="#E07A5F" stroke="${CALM_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M300 94 C346 106 368 176 356 260 C348 318 326 364 316 388 L284 388 C274 364 252 318 244 260 C232 176 254 106 300 94 Z"
          fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="4"/>
        <path d="M276 388 L272 444 M324 388 L328 444" stroke="${CALM_INK}" stroke-width="4" stroke-linecap="round"/>
        <!-- Umi Basket Slot -->
        <g data-slot="bobo-basket-slot" data-anchor="300,446">
          <path d="M258 444 L342 444 L334 504 C312 512 288 512 266 504 Z" fill="#C98A54" stroke="${CALM_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * Boya · Duy · Söyle — Paket 06: Ebeveyn Kartpostalı & Haftalık Hatıra Kartı Çerçeveleri
 * Klasör: src/assets-pack/studio-drops/06-duygu-agac-cerceve/
 *
 * - Ebeveyn Kartpostalı (1080×720, 3:2) — açık `data-slot="child-artwork-slot"` alanlı
 * - Haftalık Hatıra Kartı (1080×1080, 1:1) — 4 eserlik galeri (`data-slot="weekly-slot-1..4"`)
 * - Sanat İncili: Sıfır gömülü bozuk metin; sadece temiz resimli kitap çerçeve ve yuvalar
 */


/**
 * 1080×720 (3:2) Ebeveyn Kartpostalı Resimli Kitap Çerçevesi üretir.
 */
function renderParentPostcardFrameSvg({ uid = 'pc06' } = {}) {
  const u = uid;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 720" data-frame-id="parent_postcard" role="img" aria-label="Ebeveyn Kartpostalı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="720" rx="40" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="26" y="26" width="1028" height="668" rx="30" fill="#FFF8EC" stroke="#E07A5F" stroke-width="4" stroke-dasharray="14 10"/>
      <!-- Open Child Artwork Slot (840×460) -->
      <g data-slot="child-artwork-slot" data-rect="120,86,840,460">
        <rect x="120" y="86" width="840" height="460" rx="26" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.5"/>
      </g>
      <!-- Caption / Stamp Footer Strip -->
      <g data-slot="postcard-caption-slot" data-rect="120,572,660,92">
        <rect x="120" y="572" width="660" height="92" rx="20" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.5"/>
      </g>
      <!-- Postage Stamp Crest -->
      <g transform="translate(888, 616)">
        <rect x="-66" y="-44" width="132" height="88" rx="14" fill="#F2CC8F" stroke="${CALM_INK}" stroke-width="3.8" stroke-dasharray="8 6"/>
        ${renderTreeOrnamentFragment('flower', 0, 0, 1.1)}
      </g>
      <!-- Corner Botanicals -->
      ${renderTreeOrnamentFragment('leaf', 74, 86, 1.15)}
      ${renderTreeOrnamentFragment('flower', 1006, 86, 1.1)}
      ${renderTreeOrnamentFragment('bird', 78, 616, 1.05)}
      ${renderTreeOrnamentFragment('calm_drop', 1008, 520, 1.0)}
    </g>
  </svg>`;
}

/**
 * 1080×1080 (1:1) Haftalık 4 Eserlik Hatıra Kartı Çerçevesi üretir.
 */
function renderWeeklyKeepsakeFrameSvg({ uid = 'wk06' } = {}) {
  const u = uid;
  const slots = [
    [1, 96, 180, 420, 340],
    [2, 564, 180, 420, 340],
    [3, 96, 560, 420, 340],
    [4, 564, 560, 420, 340],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" data-frame-id="weekly_keepsake" role="img" aria-label="Haftalık Hatıra Kartı Çerçevesi">
    <defs>
      <filter id="${u}_paper" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1080" height="1080" rx="46" fill="#FFFDF7" stroke="${CALM_INK}" stroke-width="6"/>
      <rect x="28" y="28" width="1024" height="1024" rx="34" fill="#FFF8EC" stroke="#81B29A" stroke-width="4.5"/>
      <!-- Header Banner Crest Slot -->
      <g data-slot="weekly-header-slot" data-rect="180,66,720,84">
        <rect x="180" y="66" width="720" height="84" rx="26" fill="#F2CC8F" fill-opacity="0.45" stroke="${CALM_INK}" stroke-width="3.8"/>
      </g>
      <!-- 4 Weekly Artwork Gallery Slots -->
      ${slots.map(([idx, x, y, w, h]) =>
        `<g data-slot="weekly-slot-${idx}" data-rect="${x},${y},${w},${h}">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#FFFFFF" stroke="${CALM_INK}" stroke-width="4.2"/>
        </g>`,
      ).join('')}
      <!-- Footer Kindness Ribbon -->
      <g data-slot="weekly-footer-slot" data-rect="180,934,720,86">
        <rect x="180" y="934" width="720" height="86" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
      </g>
      <!-- Botanical & Kindness Badges -->
      ${renderTreeOrnamentFragment('leaf', 102, 108, 1.35)}
      ${renderTreeOrnamentFragment('flower', 978, 108, 1.35)}
      ${renderTreeOrnamentFragment('fruit', 106, 976, 1.25)}
      ${renderTreeOrnamentFragment('bird', 972, 976, 1.25)}
      ${renderTreeOrnamentFragment('calm_drop', 540, 540, 1.15)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CALM_PACK06 = {
    TREE_ORNAMENTS_5,
    renderTreeOrnamentFragment,
    renderStandaloneOrnamentSvg,
    renderKindnessTreeSvg,
    renderBreathBalloonSvg,
    renderParentPostcardFrameSvg,
    renderWeeklyKeepsakeFrameSvg,
  };
}

})();
// ---- 09-magic-loop-teraryum (terrarium-v2-scenes.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 09: Magic Loop 2.0 (Canlı Teraryum & Bakım Araçları)
 * Dosya: src/assets-pack/studio-drops/09-magic-loop-teraryum/terrarium-v2-scenes.js
 *
 * Sanat İncili (ART_BIBLE.md) %100 uyumlu:
 * - Organik cubic bezier eğrileri, #3D322C round-cap/join konturlar, <filter> kâğıt greni
 * - 16:9 (1280×720) Gündüz ve Akşam Sakin Modu Teraryum sahneleri (sky | meadow | pond)
 * - 3 bağımsız bakım aracı (Sihirli Sulama Kabı, Meyve Sepeti, Rüzgâr Çanı)
 * - Umi Renk Zarı + Duyusal Parçacık Buketi mikro widget SVG'leri
 */

const TERRARIUM_V2_VIEWBOX = Object.freeze({
  width: 1280,
  height: 720,
});

const TERRARIUM_V2_MODES = Object.freeze([
  { id: 'day', trName: 'Güneşli Teraryum', enName: 'Sunny Terrarium' },
  { id: 'twilight', trName: 'Akşam Sakin Teraryum', enName: 'Twilight Terrarium' },
]);

/**
 * Legacy terrarium-config.js (800x500) ile %100 aynı bölge mantığında
 * 16:9 (1280x720) ölçeklenmiş 12 yaşam slotu.
 */
const TERRARIUM_V2_ZONES = Object.freeze({
  sky: {
    id: 'sky',
    trName: 'Gökyüzü',
    enName: 'Sunny Sky',
    allowedAnimTypes: ['fly', 'float'],
    slots: [
      { id: 'sky_1', x: 245, y: 158, xPct: 19.1, yPct: 21.9, scale: 0.34 },
      { id: 'sky_2', x: 540, y: 132, xPct: 42.2, yPct: 18.3, scale: 0.36 },
      { id: 'sky_3', x: 830, y: 168, xPct: 64.8, yPct: 23.3, scale: 0.33 },
      { id: 'sky_4', x: 1060, y: 205, xPct: 82.8, yPct: 28.5, scale: 0.31 },
    ],
  },
  meadow: {
    id: 'meadow',
    trName: 'Çayır ve Patika',
    enName: 'Meadow & Path',
    allowedAnimTypes: ['hop', 'sway'],
    slots: [
      { id: 'meadow_1', x: 225, y: 458, xPct: 17.6, yPct: 63.6, scale: 0.36 },
      { id: 'meadow_2', x: 455, y: 486, xPct: 35.5, yPct: 67.5, scale: 0.37 },
      { id: 'meadow_3', x: 695, y: 432, xPct: 54.3, yPct: 60.0, scale: 0.34 },
      { id: 'meadow_4', x: 968, y: 456, xPct: 75.6, yPct: 63.3, scale: 0.35 },
      { id: 'meadow_5', x: 328, y: 586, xPct: 25.6, yPct: 81.4, scale: 0.35 },
    ],
  },
  pond: {
    id: 'pond',
    trName: 'Sihirli Gölet',
    enName: 'Magic Pond',
    allowedAnimTypes: ['swim'],
    slots: [
      { id: 'pond_1', x: 778, y: 598, xPct: 60.8, yPct: 83.1, scale: 0.33 },
      { id: 'pond_2', x: 962, y: 616, xPct: 75.2, yPct: 85.6, scale: 0.34 },
      { id: 'pond_3', x: 874, y: 552, xPct: 68.3, yPct: 76.7, scale: 0.30 },
    ],
  },
});

const CARE_PROPS_3 = Object.freeze([
  {
    id: 'watering_can',
    trName: 'Sihirli Sulama Kabı',
    enName: 'Magic Watering Can',
    reactionType: 'water_bloom',
    targetZones: ['meadow'],
    xPct: 12,
    yPct: 82,
    wordEn: 'water',
    wordTr: 'sulamak',
  },
  {
    id: 'fruit_basket',
    trName: 'Meyve Sepeti',
    enName: 'Fruit Basket',
    reactionType: 'feed_bounce',
    targetZones: ['meadow', 'pond', 'sky'],
    xPct: 43,
    yPct: 86,
    wordEn: 'fruit',
    wordTr: 'meyve',
  },
  {
    id: 'wind_chime',
    trName: 'Rüzgâr Çanı',
    enName: 'Wind Chime',
    reactionType: 'chime_dance',
    targetZones: ['sky', 'meadow', 'pond'],
    xPct: 87,
    yPct: 26,
    wordEn: 'music',
    wordTr: 'müzik',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 16:9 (1280×720) Canlı Teraryum 2.0 sahnesi üretir.
 * @param {'day' | 'twilight'} [mode]
 * @param {{ animated?: boolean, showSlotGuides?: boolean, uid?: string }} [options]
 */
function renderTerrariumV2Svg(mode = 'day', { animated = true, showSlotGuides = false, uid = 'tv2' } = {}) {
  const isNight = mode === 'twilight';
  const u = `${uid}_${mode}`;

  const skyTop = isNight ? '#7E6BA8' : '#78B5D1';
  const skyMid = isNight ? '#9C87C2' : '#B9DFEC';
  const skyBot = isNight ? '#D9CBE4' : '#FFF8E8';
  const hillFar = isNight ? '#6B8B83' : '#9DC7A9';
  const hillMid = isNight ? '#5C8574' : '#81B29A';
  const hillNear = isNight ? '#4F7768' : '#6FA489';
  const pathCol = isNight ? '#E7DAC6' : '#F6E7CE';
  const pondTop = isNight ? '#5E88A8' : '#7EC0D8';
  const pondBot = isNight ? '#456A87' : '#5E9EBA';

  const animCss = animated
    ? `<style>
      .${u}_cloud { animation: ${u}_drift 22s ease-in-out infinite alternate; }
      .${u}_glow { animation: ${u}_pulse 5.2s ease-in-out infinite; }
      .${u}_ripple { animation: ${u}_wave 4.8s ease-in-out infinite; transform-origin: 880px 596px; }
      @keyframes ${u}_drift { from { transform: translateX(-14px); } to { transform: translateX(16px); } }
      @keyframes ${u}_pulse { 0%,100% { opacity: 0.62; } 50% { opacity: 0.98; } }
      @keyframes ${u}_wave { 0%,100% { transform: scaleX(0.98); opacity: 0.55; } 50% { transform: scaleX(1.03); opacity: 0.85; } }
      @media (prefers-reduced-motion: reduce) { .${u}_cloud, .${u}_glow, .${u}_ripple { animation: none; } }
    </style>`
    : '';

  const slotGuides = showSlotGuides
    ? `<g data-layer="slot-guides" opacity="0.72">
        ${Object.values(TERRARIUM_V2_ZONES)
          .flatMap((z) =>
            z.slots.map(
              (s) =>
                `<g data-slot-id="${s.id}" data-zone="${z.id}">
                  <circle cx="${s.x}" cy="${s.y}" r="26" fill="#FFFDF7" fill-opacity="0.38" stroke="#3D322C" stroke-width="2" stroke-dasharray="5 5"/>
                  <circle cx="${s.x}" cy="${s.y}" r="4" fill="#E07A5F"/>
                </g>`,
            ),
          )
          .join('')}
      </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${isNight ? 'Akşam Sakin Teraryum' : 'Güneşli Canlı Teraryum'}">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="56%" stop-color="${skyMid}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
      <radialGradient id="${u}_celestial" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5C8" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="#F2CC8F" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${u}_pond" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${pondTop}"/>
        <stop offset="100%" stop-color="${pondBot}"/>
      </linearGradient>
      <linearGradient id="${u}_trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#B07A56"/>
        <stop offset="100%" stop-color="#8C5B3C"/>
      </linearGradient>
    </defs>
    ${animCss}

    <!-- Sky backdrop -->
    <rect width="1280" height="720" fill="url(#${u}_sky)" filter="url(#${u}_paper)"/>

    <!-- Sun or Moon -->
    <g data-zone="sky" class="${u}_glow">
      <circle cx="${isNight ? 1055 : 196}" cy="${isNight ? 132 : 128}" r="112" fill="url(#${u}_celestial)"/>
      ${
        isNight
          ? `<path d="M1070 84 C1034 90 1014 128 1028 164 C1042 194 1082 204 1110 184 C1078 184 1056 164 1056 132 C1056 112 1062 96 1070 84 Z" fill="#FFF4C8" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="M196 76 C226 76 248 98 248 128 C248 158 226 180 196 180 C166 180 144 158 144 128 C144 98 166 76 196 76 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`
      }
    </g>

    <!-- Soft drifting storybook clouds -->
    <g class="${u}_cloud" opacity="${isNight ? '0.52' : '0.92'}">
      <path d="M312 142 C304 114 334 96 364 104 C382 82 426 84 440 110 C468 108 486 132 474 154 C464 168 336 170 318 158 C312 154 310 148 312 142 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M726 118 C720 94 748 78 776 86 C794 64 838 66 854 90 C882 88 900 112 888 132 C878 146 750 148 732 136 C726 132 724 124 726 118 Z" fill="${isNight ? '#EAE0F2' : '#FFFDF7'}" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow" fill="#FFF4C8">
            <path d="M242 96 Q246 84 250 96 Q262 100 250 104 Q246 116 242 104 Q230 100 242 96 Z"/>
            <path d="M518 74 Q521 65 524 74 Q533 77 524 80 Q521 89 518 80 Q509 77 518 74 Z"/>
            <path d="M920 156 Q923 148 926 156 Q934 159 926 162 Q923 170 920 162 Q912 159 920 156 Z"/>
            <path d="M134 198 Q137 190 140 198 Q148 201 140 204 Q137 212 134 204 Q126 201 134 198 Z"/>
          </g>`
        : ''
    }

    <!-- Distant rolling storybook hills -->
    <path d="M-20 412 C180 318 390 330 610 388 C840 442 1050 326 1300 378 L1300 720 L-20 720 Z" fill="${hillFar}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Midground meadow -->
    <path data-zone="meadow" d="M-20 468 C210 398 460 418 708 468 C928 512 1110 422 1300 458 L1300 720 L-20 720 Z" fill="${hillMid}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Storybook tree framing right-back (Wind chime perch) -->
    <g id="${u}_tree">
      <path d="M1126 462 C1132 374 1144 294 1140 218 C1154 218 1172 222 1184 222 C1176 306 1188 388 1204 466 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Hanging branch for wind chime -->
      <path d="M1142 262 C1086 246 1044 236 1004 244 C1048 256 1094 268 1142 284 Z" fill="url(#${u}_trunk)" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Lush leafy crown -->
      <path d="M1044 224 C1022 162 1068 106 1134 112 C1172 82 1244 96 1266 146 C1304 176 1296 244 1246 266 C1198 286 1068 278 1044 224 Z" fill="${isNight ? '#5C8A78' : '#70A88B'}" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1088 186 C1094 152 1138 134 1176 146 C1214 140 1246 172 1236 206" fill="none" stroke="${isNight ? '#81B29A' : '#A9D4B8'}" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    </g>

    <!-- Foreground gentle meadow & warm pebble path -->
    <path d="M-20 554 C240 500 500 526 730 564 C968 602 1138 548 1300 572 L1300 720 L-20 720 Z" fill="${hillNear}" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 720 C156 640 242 588 362 562 C474 538 552 518 632 478 C674 456 710 462 728 482 C666 534 558 584 446 624 C346 660 278 690 244 720 Z" fill="${pathCol}" stroke="#3D322C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Magic Pond (Sihirli Gölet) -->
    <g data-zone="pond">
      <path d="M642 604 C644 542 752 514 888 522 C1022 530 1136 566 1126 624 C1116 682 992 706 854 700 C724 694 640 660 642 604 Z" fill="url(#${u}_pond)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="${u}_ripple" d="M744 584 C796 572 864 574 918 584 M826 632 C886 622 962 626 1018 638" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
      <!-- Organic lily pads -->
      <path d="M708 622 C692 608 712 588 742 592 C768 596 778 616 762 628 C744 640 722 634 728 622 L718 616 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M1018 584 C1004 572 1022 556 1048 560 C1070 564 1078 580 1064 590 C1050 600 1032 594 1036 584 Z" fill="#81B29A" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tiny lotus blossom -->
      <path d="M736 592 C730 578 738 568 746 578 C752 566 762 574 756 592 Z" fill="#E89A84" stroke="#3D322C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>

    <!-- Meadow wildflowers & warm pebbles -->
    <g stroke="#3D322C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M142 592 C140 570 144 556 148 544" fill="none"/>
      <path d="M148 544 C138 534 156 524 158 538 C170 532 172 548 156 550 C162 560 144 562 148 544 Z" fill="#F2CC8F"/>
      <path d="M518 634 C516 614 522 600 526 588" fill="none"/>
      <path d="M526 588 C516 578 534 570 536 582 C548 576 550 592 534 594 C540 604 522 604 526 588 Z" fill="#E07A5F"/>
      <path d="M1176 626 C1174 606 1180 592 1184 580" fill="none"/>
      <path d="M1184 580 C1174 570 1192 562 1194 574 C1206 568 1208 584 1192 586 C1198 596 1180 596 1184 580 Z" fill="#B8A1D9"/>
    </g>

    ${
      isNight
        ? `<g class="${u}_glow">
            <circle cx="290" cy="492" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="290" cy="492" r="3.5" fill="#FFF4C8"/>
            <circle cx="628" cy="442" r="16" fill="url(#${u}_celestial)"/>
            <circle cx="628" cy="442" r="3.8" fill="#FFF4C8"/>
            <circle cx="1018" cy="412" r="14" fill="url(#${u}_celestial)"/>
            <circle cx="1018" cy="412" r="3.4" fill="#FFF4C8"/>
          </g>`
        : ''
    }

    ${slotGuides}
  </svg>`;
}

/**
 * 3 Teraryum Bakım Aracı SVG üretir (viewBox 0 0 240 240).
 * @param {'watering_can' | 'fruit_basket' | 'wind_chime'} propId
 * @param {{ uid?: string }} [options]
 */
function renderCarePropSvg(propId, { uid = 'care' } = {}) {
  const u = `${uid}_${propId}`;
  let body = '';
  let aria = 'Teraryum Bakım Aracı';

  if (propId === 'watering_can') {
    aria = 'Sihirli Sulama Kabı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#EE9478"/>
          <stop offset="100%" stop-color="#D46A4F"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Rear handle -->
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="8" stroke="#3D322C"/>
        <path d="M84 96 C46 92 38 156 76 168" fill="none" stroke-width="4" stroke="#F2CC8F"/>
        <!-- Spout -->
        <path d="M150 144 C178 128 194 106 206 90 L216 102 C198 126 180 150 152 166 Z" fill="url(#${u}_body)"/>
        <!-- Rose sprinkler head -->
        <path d="M202 82 C214 74 226 88 220 102 C212 110 198 96 202 82 Z" fill="#F2CC8F"/>
        <!-- Main rounded pitcher body -->
        <path d="M80 94 C104 86 138 86 154 94 C162 128 164 164 152 186 C132 196 98 196 78 186 C68 164 72 126 80 94 Z" fill="url(#${u}_body)"/>
        <!-- Top rim & flower crest -->
        <path d="M82 94 C104 104 134 104 152 94 C140 84 94 84 82 94 Z" fill="#FFFDF7"/>
        <path d="M116 128 C108 118 124 112 124 124 C134 120 136 134 124 136 C128 146 112 146 116 128 Z" fill="#F2CC8F" stroke-width="2.4"/>
        <!-- Water droplets -->
        <path d="M222 118 C226 126 226 134 220 134 C214 134 216 126 222 118 Z" fill="#6BA3BE" stroke-width="2.4"/>
        <path d="M206 136 C210 144 210 152 204 152 C198 152 200 144 206 136 Z" fill="#6BA3BE" stroke-width="2.4"/>
      </g>`;
  } else if (propId === 'fruit_basket') {
    aria = 'Meyve Sepeti';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_basket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F2CC8F"/>
          <stop offset="100%" stop-color="#D4A362"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Arched handle -->
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="9" stroke="#3D322C"/>
        <path d="M62 118 C64 46 176 46 178 118" fill="none" stroke-width="4.5" stroke="#D4A362"/>
        <!-- Fruits peeking out -->
        <path d="M82 116 C70 94 90 76 108 86 C122 80 132 102 118 120 Z" fill="#E07A5F"/>
        <path d="M124 114 C122 86 144 74 156 90 C170 94 166 116 146 122 Z" fill="#81B29A"/>
        <path d="M104 122 C96 100 120 92 132 104 C144 100 148 118 132 126 Z" fill="#F2CC8F"/>
        <!-- Leaf -->
        <path d="M108 84 C114 70 128 70 124 84 C118 88 112 88 108 84 Z" fill="#81B29A" stroke-width="2.6"/>
        <!-- Woven basket body -->
        <path d="M46 118 C82 112 158 112 194 118 C186 162 168 190 120 192 C72 190 54 162 46 118 Z" fill="url(#${u}_basket)"/>
        <path d="M56 142 C96 148 144 148 184 142 M66 168 C98 174 142 174 174 168" fill="none" stroke-width="2.6" opacity="0.65"/>
        <path d="M88 118 L94 188 M120 116 L120 192 M152 118 L146 188" fill="none" stroke-width="2.4" opacity="0.55"/>
      </g>`;
  } else {
    aria = 'Rüzgâr Çanı';
    body = `
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_hoop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E6B87A"/>
          <stop offset="100%" stop-color="#C89353"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <!-- Hanging loop -->
        <path d="M120 26 C106 38 106 54 120 62 C134 54 134 38 120 26 Z" fill="none"/>
        <path d="M120 62 L78 86 M120 62 L162 86 M120 62 L120 82" fill="none" stroke-width="2.6"/>
        <!-- Wooden ring -->
        <path d="M62 86 C86 74 154 74 178 86 C178 100 154 108 120 108 C86 108 62 100 62 86 Z" fill="url(#${u}_hoop)"/>
        <!-- Chime strings -->
        <path d="M82 104 L82 152 M106 108 L106 176 M134 108 L134 166 M158 104 L158 144" fill="none" stroke-width="2.4"/>
        <!-- Ceramic bells & stars -->
        <path d="M74 152 C74 138 90 138 90 152 L94 172 L70 172 Z" fill="#6BA3BE"/>
        <path d="M98 176 C98 162 114 162 114 176 L118 202 L94 202 Z" fill="#E07A5F"/>
        <path d="M126 166 C126 152 142 152 142 166 L146 190 L122 190 Z" fill="#81B29A"/>
        <path d="M158 140 Q162 128 166 140 Q178 144 166 148 Q162 160 158 148 Q146 144 158 140 Z" fill="#F2CC8F"/>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${aria}">${body}</svg>`;
}

/**
 * Umi Renk Zarı mikro widget SVG (240×240).
 * @param {{ uid?: string }} [options]
 */
function renderColorDiceSvg({ uid = 'dice' } = {}) {
  const u = `${uid}_color`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Umi Renk Zarı">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="100%" stop-color="#F6E9D2"/>
      </linearGradient>
      <linearGradient id="${u}_left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F4E2C6"/>
        <stop offset="100%" stop-color="#E5CBA6"/>
      </linearGradient>
      <linearGradient id="${u}_right" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E9D3B4"/>
        <stop offset="100%" stop-color="#D4B58D"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Sparkles around dice -->
      <path d="M44 64 Q48 52 52 64 Q64 68 52 72 Q48 84 44 72 Q32 68 44 64 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M192 54 Q195 44 198 54 Q208 57 198 60 Q195 70 192 60 Q182 57 192 54 Z" fill="#B8A1D9" stroke-width="2.4"/>
      <!-- Soft isometric wooden cube -->
      <path d="M120 46 C148 56 176 70 192 86 C172 104 146 118 120 128 C94 118 68 104 48 86 C64 70 92 56 120 46 Z" fill="url(#${u}_top)"/>
      <path d="M48 86 C72 104 96 118 120 128 C120 156 120 182 118 202 C90 192 64 176 50 156 C46 134 46 108 48 86 Z" fill="url(#${u}_left)"/>
      <path d="M120 128 C144 118 168 104 192 86 C194 108 194 134 190 156 C176 176 150 192 118 202 C120 182 120 156 120 128 Z" fill="url(#${u}_right)"/>
      <!-- Painterly color pips -->
      <path d="M114 78 C122 72 134 78 130 88 C124 96 108 90 114 78 Z" fill="#E07A5F" stroke-width="2.6"/>
      <path d="M72 122 C80 116 90 124 86 134 C80 142 66 134 72 122 Z" fill="#6BA3BE" stroke-width="2.6"/>
      <path d="M90 158 C98 152 108 160 104 170 C98 178 84 170 90 158 Z" fill="#81B29A" stroke-width="2.6"/>
      <path d="M142 138 C150 132 160 140 156 150 C150 158 136 150 142 138 Z" fill="#F2CC8F" stroke-width="2.6"/>
      <path d="M164 118 C172 112 180 120 176 130 C170 136 158 128 164 118 Z" fill="#B8A1D9" stroke-width="2.6"/>
      <path d="M156 164 C164 158 174 166 170 176 C164 182 150 174 156 164 Z" fill="#E07A5F" stroke-width="2.6"/>
    </g>
  </svg>`;
}

/**
 * Duyusal Parçacık Buketi SVG (240×240) — dokunma anında uçuşacak organik şekiller.
 * @param {{ uid?: string }} [options]
 */
function renderSensoryParticlesSvg({ uid = 'part' } = {}) {
  const u = `${uid}_sensory`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="Duyusal Parçacık Buketi">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
      <!-- Heart -->
      <path d="M74 96 C62 76 36 82 42 104 C48 124 74 138 74 138 C74 138 100 124 106 104 C112 82 86 76 74 96 Z" fill="#E07A5F"/>
      <!-- Star -->
      <path d="M156 54 Q166 84 196 92 Q166 100 156 130 Q146 100 116 92 Q146 84 156 54 Z" fill="#F2CC8F"/>
      <!-- Water drop -->
      <path d="M168 144 C184 168 188 192 168 196 C148 192 152 168 168 144 Z" fill="#6BA3BE"/>
      <!-- Sprout leaf -->
      <path d="M68 194 C64 168 88 152 114 158 C110 184 90 198 68 194 Z" fill="#81B29A"/>
      <path d="M74 190 C88 178 98 170 108 162" fill="none" stroke-width="2.4"/>
      <!-- Tiny sparkle dot -->
      <path d="M124 148 Q128 138 132 148 Q142 152 132 156 Q128 166 124 156 Q114 152 124 148 Z" fill="#B8A1D9" stroke-width="2.4"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TERRARIUM_V2_PACK09 = {
    TERRARIUM_V2_VIEWBOX,
    TERRARIUM_V2_MODES,
    TERRARIUM_V2_ZONES,
    CARE_PROPS_3,
    renderTerrariumV2Svg,
    renderCarePropSvg,
    renderColorDiceSvg,
    renderSensoryParticlesSvg,
  };
}

})();
// ---- 11-cikartma-albumu-ve-sozluk (bilingual-word-cards-12.js, sticker-album-24.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: 12 Çift Dilli Resimli Kelime Kartı (TR/EN Sözlük)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/bilingual-word-cards-12.js
 *
 * Sanat İncili %100 uyumlu:
 * - 12 adet 320×320 SVG illüstrasyon (görsel içinde metin YOK — TR/EN etiketleri arayüzde net tipografiyle gösterilir)
 * - 20 masal hotspot'ları ve 30 akşam sofrası kartlarıyla birebir uyumlu temel kelime hazinesi
 */

const WORD_CARDS_12 = Object.freeze([
  { id: 'apple', wordTr: 'Elma', wordEn: 'Apple', phraseEn: 'Let us share an apple!', accent: '#E07A5F' },
  { id: 'sun', wordTr: 'Güneş', wordEn: 'Sun', phraseEn: 'Good morning, warm sun!', accent: '#F2CC8F' },
  { id: 'moon', wordTr: 'Ay', wordEn: 'Moon', phraseEn: 'Good night, gentle moon!', accent: '#B8A1D9' },
  { id: 'star', wordTr: 'Yıldız', wordEn: 'Star', phraseEn: 'Look at the bright star!', accent: '#F2CC8F' },
  { id: 'tree', wordTr: 'Ağaç', wordEn: 'Tree', phraseEn: 'Love our kindness tree!', accent: '#81B29A' },
  { id: 'flower', wordTr: 'Çiçek', wordEn: 'Flower', phraseEn: 'The flower is blooming!', accent: '#E89A84' },
  { id: 'cloud', wordTr: 'Bulut', wordEn: 'Cloud', phraseEn: 'A soft fluffy cloud!', accent: '#6BA3BE' },
  { id: 'rainbow', wordTr: 'Gökkuşağı', wordEn: 'Rainbow', phraseEn: 'See the rainbow colors!', accent: '#E07A5F' },
  { id: 'butterfly', wordTr: 'Kelebek', wordEn: 'Butterfly', phraseEn: 'Fly, little butterfly!', accent: '#6BA3BE' },
  { id: 'bird', wordTr: 'Kuş', wordEn: 'Bird', phraseEn: 'Sing a happy song, bird!', accent: '#81B29A' },
  { id: 'rocket', wordTr: 'Roket', wordEn: 'Rocket', phraseEn: 'Up, up goes the rocket!', accent: '#6BA3BE' },
  { id: 'heart', wordTr: 'Kalp', wordEn: 'Heart', phraseEn: 'A gift from my heart!', accent: '#E07A5F' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 12 çift dilli resimli kelime kartı illüstrasyonundan birini 320×320 SVG olarak üretir.
 * @param {'apple'|'sun'|'moon'|'star'|'tree'|'flower'|'cloud'|'rainbow'|'butterfly'|'bird'|'rocket'|'heart'} wordId
 * @param {{ uid?: string }} [options]
 */
function renderWordCardIllustrationSvg(wordId, { uid = 'wcd' } = {}) {
  const meta = WORD_CARDS_12.find((w) => w.id === wordId) || WORD_CARDS_12[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'apple':
      art = `
        <path d="M160 110 C112 94 82 142 98 196 C112 232 146 236 160 224 C174 236 208 232 222 196 C238 142 208 94 160 110 Z" fill="#E07A5F"/>
        <path d="M160 108 C160 84 168 72 178 66" fill="none" stroke-width="5.5"/>
        <path d="M166 90 C186 68 214 78 202 98 C190 106 174 102 166 90 Z" fill="#81B29A"/>
        <path d="M122 138 C114 152 114 168 122 180" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.7"/>`;
      break;
    case 'sun':
      art = `
        <g stroke="#E07A5F" stroke-width="6"><path d="M160 56 L160 80 M160 240 L160 264 M56 160 L80 160 M240 160 L264 160 M86 86 L104 104 M216 216 L234 234 M234 86 L216 104 M104 216 L86 234"/></g>
        <circle cx="160" cy="160" r="62" fill="#F2CC8F"/>
        <circle cx="140" cy="152" r="5" fill="#3D322C"/><circle cx="180" cy="152" r="5" fill="#3D322C"/>
        <path d="M142 174 Q160 190 178 174" fill="none"/>`;
      break;
    case 'moon':
      art = `
        <path d="M184 78 C120 84 88 144 108 198 C130 238 194 244 228 212 C180 218 148 186 152 140 C154 112 166 92 184 78 Z" fill="#F2CC8F"/>
        <path d="M204 108 Q210 90 216 108 Q234 114 216 120 Q210 138 204 120 Q186 114 204 108 Z" fill="#B8A1D9"/>`;
      break;
    case 'star':
      art = `
        <path d="M160 66 L186 126 L252 134 L202 178 L216 242 L160 208 L104 242 L118 178 L68 134 L134 126 Z" fill="#F2CC8F"/>
        <circle cx="144" cy="156" r="5" fill="#3D322C"/><circle cx="176" cy="156" r="5" fill="#3D322C"/>
        <path d="M148 174 Q160 184 172 174" fill="none"/>`;
      break;
    case 'tree':
      art = `
        <path d="M142 252 L146 174 L174 174 L178 252 Z" fill="#B07A56"/>
        <path d="M88 174 C76 118 118 76 160 82 C202 76 244 118 232 174 C216 202 104 202 88 174 Z" fill="#81B29A"/>
        <circle cx="132" cy="134" r="10" fill="#E07A5F"/>
        <circle cx="188" cy="144" r="10" fill="#F2CC8F"/>
        <circle cx="160" cy="112" r="9" fill="#E07A5F"/>`;
      break;
    case 'flower':
      art = `
        <path d="M160 166 C158 206 162 232 160 256" fill="none" stroke="#81B29A" stroke-width="7"/>
        <path d="M160 218 C132 204 124 228 156 234 M160 212 C188 198 196 222 164 228" fill="#81B29A"/>
        <path d="M160 132 C132 84 188 84 160 132 C208 104 208 160 160 132 C188 180 132 180 160 132 C112 160 112 104 160 132 Z" fill="#E89A84"/>
        <circle cx="160" cy="132" r="22" fill="#F2CC8F"/>`;
      break;
    case 'cloud':
      art = `
        <path d="M74 196 C58 162 88 128 124 134 C144 96 202 96 222 132 C260 130 278 168 258 200 C238 218 96 220 74 196 Z" fill="#FFFDF7"/>
        <circle cx="142" cy="166" r="4.8" fill="#3D322C"/><circle cx="182" cy="166" r="4.8" fill="#3D322C"/>
        <path d="M150 184 Q162 194 174 184" fill="none"/>`;
      break;
    case 'rainbow':
      art = `
        <path d="M68 212 C78 112 242 112 252 212" fill="none" stroke="#E07A5F" stroke-width="18"/>
        <path d="M84 212 C94 132 226 132 236 212" fill="none" stroke="#F2CC8F" stroke-width="16"/>
        <path d="M100 212 C110 152 210 152 220 212" fill="none" stroke="#81B29A" stroke-width="15"/>
        <path d="M116 212 C124 172 196 172 204 212" fill="none" stroke="#6BA3BE" stroke-width="14"/>
        <path d="M58 214 C56 192 88 188 100 204 C112 218 64 228 58 214 Z M220 204 C232 188 264 192 262 214 C256 228 208 218 220 204 Z" fill="#FFFDF7"/>`;
      break;
    case 'butterfly':
      art = `
        <path d="M152 148 C110 82 64 98 76 154 C84 182 128 184 152 170 Z M168 148 C210 82 256 98 244 154 C236 182 192 184 168 170 Z" fill="#6BA3BE"/>
        <path d="M152 174 C110 176 90 210 110 232 C130 246 154 222 156 188 Z M168 174 C210 176 230 210 210 232 C190 246 166 222 164 188 Z" fill="#F2CC8F"/>
        <path d="M152 122 C160 118 168 122 168 208 C164 224 156 224 152 208 Z" fill="#3D322C"/>`;
      break;
    case 'bird':
      art = `
        <path d="M84 176 C88 122 142 98 196 112 C222 120 236 144 234 174 C228 206 188 222 142 220 C106 218 82 202 84 176 Z" fill="#6BA3BE"/>
        <path d="M126 166 C146 146 184 148 192 172 C176 190 144 188 126 166 Z" fill="#81B29A"/>
        <path d="M230 148 L254 156 L230 168 Z" fill="#F2CC8F"/>
        <circle cx="204" cy="144" r="5" fill="#3D322C"/>
        <path d="M148 220 L146 244 M174 220 L178 244" fill="none" stroke-width="4.5"/>`;
      break;
    case 'rocket':
      art = `
        <path d="M134 210 C130 236 146 254 160 264 C174 254 190 236 186 210 Z" fill="#F2CC8F"/>
        <path d="M126 176 L96 212 L124 214 Z M194 176 L224 212 L196 214 Z" fill="#E07A5F"/>
        <path d="M126 132 C136 92 150 74 160 64 C170 74 184 92 194 132 C204 166 200 198 190 214 L130 214 C120 198 116 166 126 132 Z" fill="#6BA3BE"/>
        <circle cx="160" cy="154" r="22" fill="#FFFDF7"/>`;
      break;
    case 'heart':
    default:
      art = `
        <path d="M160 116 C132 76 74 96 88 148 C102 196 160 242 160 242 C160 242 218 196 232 148 C246 96 188 76 160 116 Z" fill="#E07A5F"/>
        <path d="M118 134 C110 148 114 162 124 174" fill="none" stroke="#FFFDF7" stroke-width="7" opacity="0.72"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Kelime Kartı: ${meta.wordTr} / ${meta.wordEn}" data-word-id="${meta.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="16" y="16" width="288" height="288" rx="34" fill="#FFFDF7"/>
      <rect x="28" y="28" width="264" height="264" rx="26" fill="${meta.accent}" fill-opacity="0.14" stroke="${meta.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORD_CARDS_PACK11 = {
    WORD_CARDS_12,
    renderWordCardIllustrationSvg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: Umi'nin Çıkartma Albümü (24 Çıkartma + Pano)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/sticker-album-24.js
 *
 * Sanat İncili %100 uyumlu:
 * - 24 adet die-cut krem kenarlı koleksiyon çıkartması (200×200 SVG)
 * - 4 kategori (dostlar | doga | macera | iyilik) — rekabetsiz, merak ve koleksiyon odaklı
 * - 1 adet açık masal albümü çıkartma panosu (1200×800 SVG)
 */

const STICKER_CATEGORIES = Object.freeze([
  { id: 'dostlar', trName: 'Umi ve Dostları', enName: 'Umi & Friends', accent: '#E07A5F' },
  { id: 'doga', trName: 'Doğa ve Gökyüzü', enName: 'Nature & Sky', accent: '#81B29A' },
  { id: 'macera', trName: 'Macera Araçları', enName: 'Adventures', accent: '#6BA3BE' },
  { id: 'iyilik', trName: 'İyilik ve Sihir', enName: 'Kindness & Magic', accent: '#B8A1D9' },
]);

const STICKER_ALBUM_24 = Object.freeze([
  // Dostlar (6)
  { id: 'bobo_wave', category: 'dostlar', trName: 'El Sallayan Umi', enName: 'Waving Umi', unlockHintTr: 'İlk boyamanı tamamladığında açılır' },
  { id: 'pipo_berry', category: 'dostlar', trName: 'Kirpi Pipo', enName: 'Pipo the Hedgehog', unlockHintTr: 'Kasabada Pipo ile tanışınca açılır' },
  { id: 'lulu_brush', category: 'dostlar', trName: 'Ressam Baykuş Lulu', enName: 'Lulu the Owl', unlockHintTr: '3 farklı renk kullandığında açılır' },
  { id: 'toto_shell', category: 'dostlar', trName: 'Kaplumbağa Toto', enName: 'Toto the Turtle', unlockHintTr: 'Sihirli Gölet’i ziyaret edince açılır' },
  { id: 'bobo_sleep', category: 'dostlar', trName: 'Uykulu Umi', enName: 'Sleepy Umi', unlockHintTr: 'Bir uyku masalı dinleyince açılır' },
  { id: 'friend_hug', category: 'dostlar', trName: 'Dostluk Sarılması', enName: 'Warm Hug', unlockHintTr: 'Duygu pusulasında nefes alınca açılır' },
  // Doğa (6)
  { id: 'rainbow_arc', category: 'doga', trName: 'Gökkuşağı Kemeri', enName: 'Rainbow Arc', unlockHintTr: 'Öfke fırtınasını gökkuşağına çevirince açılır' },
  { id: 'smiling_sun', category: 'doga', trName: 'Gülümseyen Güneş', enName: 'Smiling Sun', unlockHintTr: 'Sabah atmosferinde kasabayı açınca açılır' },
  { id: 'crescent_moon', category: 'doga', trName: 'Ay Dede', enName: 'Crescent Moon', unlockHintTr: 'Akşam sakin modunu açınca açılır' },
  { id: 'blue_butterfly', category: 'doga', trName: 'Mavi Kelebek', enName: 'Blue Butterfly', unlockHintTr: 'Teraryumda bir canlı uçurunca açılır' },
  { id: 'clover_leaf', category: 'doga', trName: 'Şans Yoncası', enName: 'Clover Leaf', unlockHintTr: 'Teraryumu suladığında açılır' },
  { id: 'acorn_sprout', category: 'doga', trName: 'Meşe Filizi', enName: 'Acorn Sprout', unlockHintTr: 'İyilik ağacına ilk yaprağı ekleyince açılır' },
  // Macera (6)
  { id: 'red_firetruck', category: 'macera', trName: 'İtfaiye Kahramanı', enName: 'Hero Firetruck', unlockHintTr: 'Sihirli Garaj’da itfaiye yıkayınca açılır' },
  { id: 'star_rocket', category: 'macera', trName: 'Yıldız Roketi', enName: 'Star Rocket', unlockHintTr: 'Roketi boyayıp gökyüzüne yollayınca açılır' },
  { id: 'paper_boat', category: 'macera', trName: 'Kâğıt Gemi', enName: 'Paper Boat', unlockHintTr: 'Deniz Feneri masalını oynayınca açılır' },
  { id: 'hot_balloon', category: 'macera', trName: 'Masal Balonu', enName: 'Story Balloon', unlockHintTr: 'Gökkuşağı Köprüsü masalını açınca açılır' },
  { id: 'lighthouse_glow', category: 'macera', trName: 'Deniz Feneri', enName: 'Lighthouse', unlockHintTr: 'Koyda bir gizli sürpriz bulunca açılır' },
  { id: 'camping_tent', category: 'macera', trName: 'Fenerli Çadır', enName: 'Lantern Tent', unlockHintTr: 'Çadır uyku sahnesini açınca açılır' },
  // İyilik (6)
  { id: 'warm_heart', category: 'iyilik', trName: 'Sıcak Kalp', enName: 'Warm Heart', unlockHintTr: 'Bir akşam sofrası kartı konuşunca açılır' },
  { id: 'golden_star', category: 'iyilik', trName: 'Altın Yıldız', enName: 'Golden Star', unlockHintTr: 'Bir masalı sonuna kadar dinleyince açılır' },
  { id: 'kindness_apple', category: 'iyilik', trName: 'Paylaşılan Elma', enName: 'Shared Apple', unlockHintTr: 'Paylaşma pikniğine katılınca açılır' },
  { id: 'magic_lantern', category: 'iyilik', trName: 'Sihirli Fener', enName: 'Magic Lantern', unlockHintTr: 'Gece modunda fener yakınca açılır' },
  { id: 'music_note', category: 'iyilik', trName: 'Neşeli Nota', enName: 'Happy Note', unlockHintTr: 'Rüzgâr çanını çaldığında açılır' },
  { id: 'story_crown', category: 'iyilik', trName: 'Masal Tacı', enName: 'Story Crown', unlockHintTr: 'Masal Terzisi’nde kıyafet seçince açılır' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 24 die-cut koleksiyon çıkartmasından birini 200×200 SVG olarak üretir.
 * @param {string} stickerId
 * @param {{ uid?: string }} [options]
 */
function renderStickerSvg(stickerId, { uid = 'stk' } = {}) {
  const meta = STICKER_ALBUM_24.find((s) => s.id === stickerId) || STICKER_ALBUM_24[0];
  const cat = STICKER_CATEGORIES.find((c) => c.id === meta.category) || STICKER_CATEGORIES[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'bobo_wave':
      art = `
        <path d="M72 78 C60 44 76 34 88 64 M128 78 C140 44 124 34 112 64" fill="#E39B5A"/>
        <path d="M62 114 C60 76 140 76 138 114 C138 148 62 148 62 114 Z" fill="#E39B5A"/>
        <path d="M82 118 C88 104 112 104 118 118 C116 138 84 138 82 118 Z" fill="#FFF4E0"/>
        <circle cx="86" cy="106" r="4.5" fill="#3D322C"/><circle cx="114" cy="106" r="4.5" fill="#3D322C"/>
        <path d="M94 122 Q100 130 106 122" fill="none"/>
        <path d="M138 102 C154 88 164 98 152 114" fill="#E39B5A"/>`;
      break;
    case 'pipo_berry':
      art = `
        <path d="M52 126 C48 80 86 58 124 72 C148 82 154 116 144 136 C116 146 72 146 52 126 Z" fill="#8C6B54"/>
        <path d="M116 90 C138 88 156 106 148 132 C132 142 114 138 110 120 Z" fill="#F4DFC1"/>
        <circle cx="132" cy="112" r="4" fill="#3D322C"/>
        <circle cx="150" cy="118" r="4.5" fill="#3D322C"/>
        <circle cx="78" cy="76" r="10" fill="#E07A5F"/>
        <path d="M78 66 C82 58 90 60 86 68" fill="#81B29A"/>`;
      break;
    case 'lulu_brush':
      art = `
        <path d="M68 78 C64 56 84 56 92 70 C98 66 102 66 108 70 C116 56 136 56 132 78 C144 106 140 142 100 148 C60 142 56 106 68 78 Z" fill="#B8A1D9"/>
        <circle cx="86" cy="96" r="12" fill="#FFFDF7"/><circle cx="114" cy="96" r="12" fill="#FFFDF7"/>
        <circle cx="88" cy="96" r="4" fill="#3D322C"/><circle cx="112" cy="96" r="4" fill="#3D322C"/>
        <path d="M96 104 L104 104 L100 114 Z" fill="#F2CC8F"/>
        <path d="M132 124 L156 94" fill="none" stroke-width="5"/><circle cx="158" cy="90" r="7" fill="#E07A5F"/>`;
      break;
    case 'toto_shell':
      art = `
        <path d="M56 124 C56 76 92 60 116 66 C140 72 150 96 146 124 C122 134 78 134 56 124 Z" fill="#81B29A"/>
        <path d="M84 108 C82 86 102 78 116 84 C128 90 128 110 112 116 Z" fill="#F2CC8F"/>
        <path d="M142 106 C158 96 168 112 158 126 C150 132 138 126 142 106 Z" fill="#A9CFAF"/>
        <circle cx="154" cy="112" r="3.5" fill="#3D322C"/>`;
      break;
    case 'bobo_sleep':
      art = `
        <path d="M62 126 C56 108 74 96 92 102 C104 88 130 92 136 108 C154 110 156 132 138 140 C112 146 72 146 62 126 Z" fill="#FFFDF7"/>
        <path d="M80 100 C80 72 122 72 122 100 C122 118 80 118 80 100 Z" fill="#E39B5A"/>
        <path d="M88 94 Q92 98 96 94 M106 94 Q110 98 114 94" fill="none"/>
        <path d="M80 78 C92 56 116 56 128 74 Z" fill="#B8A1D9"/>
        <circle cx="132" cy="74" r="6" fill="#F2CC8F"/>`;
      break;
    case 'friend_hug':
      art = `
        <path d="M100 76 C84 52 50 64 58 92 C66 118 100 144 100 144 C100 144 134 118 142 92 C150 64 116 52 100 76 Z" fill="#E89A84"/>
        <circle cx="84" cy="98" r="14" fill="#E39B5A"/>
        <circle cx="116" cy="98" r="14" fill="#81B29A"/>
        <path d="M80 100 Q84 104 88 100 M112 100 Q116 104 120 100" fill="none"/>`;
      break;
    case 'rainbow_arc':
      art = `
        <path d="M50 132 C56 72 144 72 150 132" fill="none" stroke="#E07A5F" stroke-width="11"/>
        <path d="M60 132 C66 84 134 84 140 132" fill="none" stroke="#F2CC8F" stroke-width="10"/>
        <path d="M70 132 C76 96 124 96 130 132" fill="none" stroke="#81B29A" stroke-width="9"/>
        <path d="M80 132 C84 108 116 108 120 132" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M44 134 C44 120 64 118 72 128 C78 138 48 144 44 134 Z M128 128 C136 118 156 120 156 134 C152 144 122 138 128 128 Z" fill="#FFFDF7"/>`;
      break;
    case 'smiling_sun':
      art = `
        <g stroke="#E07A5F" stroke-width="5"><path d="M100 44 L100 58 M100 142 L100 156 M44 100 L58 100 M142 100 L156 100 M62 62 L72 72 M128 128 L138 138 M138 62 L128 72 M72 128 L62 138"/></g>
        <circle cx="100" cy="100" r="36" fill="#F2CC8F"/>
        <circle cx="88" cy="96" r="3.8" fill="#3D322C"/><circle cx="112" cy="96" r="3.8" fill="#3D322C"/>
        <path d="M88 110 Q100 120 112 110" fill="none"/>`;
      break;
    case 'crescent_moon':
      art = `
        <path d="M114 54 C74 58 54 96 68 128 C82 152 122 156 144 136 C114 140 94 120 96 92 C98 74 104 62 114 54 Z" fill="#F2CC8F"/>
        <path d="M128 74 Q132 62 136 74 Q148 78 136 82 Q132 94 128 82 Q116 78 128 74 Z" fill="#B8A1D9"/>`;
      break;
    case 'blue_butterfly':
      art = `
        <path d="M96 94 C70 54 44 64 52 98 C56 114 82 116 96 108 Z M104 94 C130 54 156 64 148 98 C144 114 118 116 104 108 Z" fill="#6BA3BE"/>
        <path d="M96 110 C70 112 58 132 70 144 C82 152 96 138 98 118 Z M104 110 C130 112 142 132 130 144 C118 152 104 138 102 118 Z" fill="#F2CC8F"/>
        <path d="M96 78 C100 76 104 78 104 128 C102 138 98 138 96 128 Z" fill="#3D322C"/>`;
      break;
    case 'clover_leaf':
      art = `
        <path d="M100 100 C82 70 118 70 100 100 C130 82 130 118 100 100 C118 130 82 130 100 100 C70 118 70 82 100 100 Z" fill="#81B29A"/>
        <path d="M100 102 C100 124 94 142 84 152" fill="none" stroke-width="5"/>`;
      break;
    case 'acorn_sprout':
      art = `
        <path d="M70 96 C74 134 90 150 100 154 C110 150 126 134 130 96 Z" fill="#E39B5A"/>
        <path d="M62 98 C66 72 134 72 138 98 C118 106 82 106 62 98 Z" fill="#8C6B54"/>
        <path d="M100 76 C98 62 112 50 126 56 C122 70 110 78 100 76 Z" fill="#81B29A"/>`;
      break;
    case 'red_firetruck':
      art = `
        <path d="M48 124 L48 92 C48 80 62 76 80 76 L128 76 C142 76 150 86 152 104 L152 124 Z" fill="#E07A5F"/>
        <rect x="114" y="86" width="26" height="18" rx="4" fill="#FFFDF7"/>
        <path d="M56 76 L112 64 L114 72 L58 84 Z" fill="#F2CC8F"/>
        <circle cx="72" cy="128" r="14" fill="#3D322C"/><circle cx="72" cy="128" r="6" fill="#F2CC8F"/>
        <circle cx="132" cy="128" r="14" fill="#3D322C"/><circle cx="132" cy="128" r="6" fill="#F2CC8F"/>`;
      break;
    case 'star_rocket':
      art = `
        <path d="M84 128 C82 144 92 154 100 160 C108 154 118 144 116 128 Z" fill="#F2CC8F"/>
        <path d="M80 108 L62 128 L78 130 Z M120 108 L138 128 L122 130 Z" fill="#E07A5F"/>
        <path d="M80 82 C86 58 94 48 100 42 C106 48 114 58 120 82 C126 102 124 122 118 132 L82 132 C76 122 74 102 80 82 Z" fill="#6BA3BE"/>
        <circle cx="100" cy="96" r="12" fill="#FFFDF7"/>`;
      break;
    case 'paper_boat':
      art = `
        <path d="M52 114 L148 114 L132 142 L68 142 Z" fill="#FFFDF7"/>
        <path d="M100 58 L72 114 L128 114 Z" fill="#6BA3BE"/>
        <path d="M50 144 C76 138 124 150 150 144" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'hot_balloon':
      art = `
        <path d="M68 92 C68 54 132 54 132 92 C132 114 118 124 112 130 L88 130 C82 124 68 114 68 92 Z" fill="#E07A5F"/>
        <path d="M86 58 C92 84 92 110 92 130 M114 58 C108 84 108 110 108 130" fill="none" stroke="#F2CC8F" stroke-width="5"/>
        <rect x="88" y="138" width="24" height="16" rx="4" fill="#F2CC8F"/>`;
      break;
    case 'lighthouse_glow':
      art = `
        <path d="M80 148 L88 76 L112 76 L120 148 Z" fill="#FFFDF7"/>
        <path d="M84 118 L116 118 L114 98 L86 98 Z" fill="#E07A5F"/>
        <path d="M84 76 L100 52 L116 76 Z" fill="#E07A5F"/>
        <circle cx="100" cy="70" r="8" fill="#F2CC8F"/>`;
      break;
    case 'camping_tent':
      art = `
        <path d="M50 142 L100 62 L150 142 Z" fill="#81B29A"/>
        <path d="M86 142 L100 100 L114 142 Z" fill="#F2CC8F"/>
        <path d="M132 62 Q135 52 138 62 Q148 65 138 68 Q135 78 132 68 Q122 65 132 62 Z" fill="#F2CC8F"/>`;
      break;
    case 'warm_heart':
      art = `
        <path d="M100 76 C84 52 50 64 58 94 C66 122 100 148 100 148 C100 148 134 122 142 94 C150 64 116 52 100 76 Z" fill="#E07A5F"/>
        <path d="M76 86 C72 94 74 102 80 108" fill="none" stroke="#FFFDF7" stroke-width="5"/>`;
      break;
    case 'golden_star':
      art = `
        <path d="M100 46 L115 82 L154 86 L124 112 L133 150 L100 130 L67 150 L76 112 L46 86 L85 82 Z" fill="#F2CC8F"/>
        <circle cx="92" cy="98" r="3.5" fill="#3D322C"/><circle cx="108" cy="98" r="3.5" fill="#3D322C"/>
        <path d="M94 108 Q100 114 106 108" fill="none"/>`;
      break;
    case 'kindness_apple':
      art = `
        <path d="M100 78 C72 68 56 96 66 126 C74 146 92 148 100 142 C108 148 126 146 134 126 C144 96 128 68 100 78 Z" fill="#E07A5F"/>
        <path d="M100 76 C100 62 104 54 110 50" fill="none" stroke-width="4.5"/>
        <path d="M104 66 C116 52 132 58 126 70 C118 74 108 72 104 66 Z" fill="#81B29A"/>`;
      break;
    case 'magic_lantern':
      art = `
        <path d="M88 64 C94 52 106 52 112 64" fill="none" stroke-width="4"/>
        <path d="M74 72 C88 64 112 64 126 72 L132 134 C114 146 86 146 68 134 Z" fill="#F2CC8F"/>
        <path d="M100 88 C110 100 110 116 100 124 C90 116 90 100 100 88 Z" fill="#FFFDF7"/>`;
      break;
    case 'music_note':
      art = `
        <path d="M84 126 L84 68 L134 58 L134 114" fill="none" stroke-width="6"/>
        <path d="M84 78 L134 68" fill="none" stroke-width="6"/>
        <circle cx="72" cy="130" r="14" fill="#B8A1D9"/>
        <circle cx="122" cy="118" r="14" fill="#6BA3BE"/>`;
      break;
    case 'story_crown':
    default:
      art = `
        <path d="M56 134 L50 78 L78 102 L100 66 L122 102 L150 78 L144 134 C116 142 84 142 56 134 Z" fill="#F2CC8F"/>
        <circle cx="100" cy="112" r="7" fill="#E07A5F"/>
        <circle cx="74" cy="116" r="5" fill="#6BA3BE"/>
        <circle cx="126" cy="116" r="5" fill="#81B29A"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Çıkartma: ${meta.trName}" data-sticker-id="${meta.id}" data-category="${meta.category}">
    <defs>${paperFilter(u)}</defs>
    <!-- Die-cut cream sticker backing -->
    <g filter="url(#${u}_paper)">
      <path d="M100 14 C152 14 186 48 186 100 C186 152 152 186 100 186 C48 186 14 152 14 100 C14 48 48 14 100 14 Z" fill="#FFFDF7" stroke="#EADBC7" stroke-width="4"/>
      <path d="M100 24 C146 24 176 54 176 100 C176 146 146 176 100 176 C54 176 24 146 24 100 C24 54 54 24 100 24 Z" fill="${cat.accent}" fill-opacity="0.14" stroke="${cat.accent}" stroke-width="2" stroke-dasharray="6 5"/>
      <g stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        ${art}
      </g>
    </g>
  </svg>`;
}

/**
 * Umi'nin Çıkartma Albümü açık sayfa panosu (1200×800 SVG).
 * @param {{ uid?: string }} [options]
 */
function renderStickerBoardSvg({ uid = 'sboard' } = {}) {
  const u = `${uid}_album`;
  const slots = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col;
      const isRight = col >= 3;
      const x = isRight ? 660 + (col - 3) * 165 : 135 + col * 165;
      const y = 165 + row * 160;
      const st = STICKER_ALBUM_24[idx];
      slots.push(
        `<g data-sticker-slot="${st.id}" transform="translate(${x}, ${y})">
          <circle cx="0" cy="0" r="56" fill="#FFFDF7" fill-opacity="0.7" stroke="#D8C5AE" stroke-width="2.6" stroke-dasharray="7 6"/>
        </g>`,
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Umi Çıkartma Albümü Panosu" data-sticker-board="true">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Warm wooden table mat -->
      <rect width="1200" height="800" rx="34" fill="#F3E6D3" stroke="none"/>
      <!-- Open storybook hardcover -->
      <rect x="28" y="34" width="1144" height="732" rx="28" fill="#E07A5F"/>
      <!-- Left & right cream pages -->
      <path d="M48 54 C240 44 450 48 600 68 L600 744 C450 726 240 724 48 736 Z" fill="#FFFDF7"/>
      <path d="M1152 54 C960 44 750 48 600 68 L600 744 C750 726 960 724 1152 736 Z" fill="#FFFDF7"/>
      <!-- Soft center spine shadow -->
      <path d="M600 68 L600 744" fill="none" stroke="#CBB59B" stroke-width="4"/>
      <!-- Corner decorative motifs -->
      <path d="M88 94 Q92 80 96 94 Q110 98 96 102 Q92 116 88 102 Q74 98 88 94 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M1112 94 Q1116 80 1120 94 Q1134 98 1120 102 Q1116 116 1112 102 Q1098 98 1112 94 Z" fill="#81B29A" stroke-width="2.4"/>
      ${slots.join('\n      ')}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_STICKERS_PACK11 = {
    STICKER_CATEGORIES,
    STICKER_ALBUM_24,
    renderStickerSvg,
    renderStickerBoardSvg,
  };
}

})();
// ---- 13-bobo-meslekler-dunyasi (profession-workshops-4.js, professions-costumes-8.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: 4 Etkileşimli Meslek Atölyesi Sahnesi (16:9)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/profession-workshops-4.js
 *
 * 1280×720 resimli kitap atölye sahneleri (`bobo-slot`, `friend-slot` ve dokunulabilir neşeli hotspot'lar).
 */

const WORKSHOPS_4 = Object.freeze([
  {
    id: 'cozy_clinic',
    trName: 'Sevimli Hayvan Kliniği',
    enName: 'Cozy Animal Clinic',
    hotspots: [
      { id: 'bandage_jar', xPct: 22, yPct: 48, wordEn: 'bandage', wordTr: 'yara bandı', funTr: 'Yıldızlı yara bandı pırıldadı!' },
      { id: 'happy_scale', xPct: 78, yPct: 74, wordEn: 'heart', wordTr: 'kalp', funTr: 'Klinik terazisi neşeyle zıpladı!' },
    ],
  },
  {
    id: 'warm_bakery',
    trName: 'Sıcak Masal Fırını',
    enName: 'Warm Storybook Bakery',
    hotspots: [
      { id: 'magic_oven', xPct: 24, yPct: 58, wordEn: 'cake', wordTr: 'pasta', funTr: 'Fırından mis gibi çilek kokusu çıktı!' },
      { id: 'berry_jars', xPct: 80, yPct: 38, wordEn: 'berry', wordTr: 'çilek', funTr: 'Kavanozdaki çilekler kıkırdadı!' },
    ],
  },
  {
    id: 'star_station',
    trName: 'Yıldızlı Uzay İstasyonu',
    enName: 'Starlight Space Station',
    hotspots: [
      { id: 'cheese_moon', xPct: 50, yPct: 32, wordEn: 'moon', wordTr: 'ay', funTr: 'Peynir Ay göz kırptı!' },
      { id: 'control_buttons', xPct: 20, yPct: 72, wordEn: 'rocket', wordTr: 'roket', funTr: 'Bip bop! Yıldız ışıkları dans etti!' },
    ],
  },
  {
    id: 'captain_deck',
    trName: 'Kaptan Köprüsü & Gökkuşağı Denizi',
    enName: 'Captain Deck & Rainbow Sea',
    hotspots: [
      { id: 'ship_wheel', xPct: 26, yPct: 72, wordEn: 'ship', wordTr: 'gemi', funTr: 'Dümen döndü, dalgalar şarkı söyledi!' },
      { id: 'happy_dolphin', xPct: 76, yPct: 48, wordEn: 'dolphin', wordTr: 'yunus', funTr: 'Neşeli yunus gökkuşağına sıçradı!' },
    ],
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 4 adet 16:9 (1280×720) Meslek Atölyesi sahnesinden birini üretir.
 * @param {'cozy_clinic'|'warm_bakery'|'star_station'|'captain_deck'} workshopId
 * @param {{ uid?: string }} [options]
 */
function renderWorkshopSceneSvg(workshopId = 'cozy_clinic', { uid = 'wrk' } = {}) {
  const ws = WORKSHOPS_4.find((w) => w.id === workshopId) || WORKSHOPS_4[0];
  const u = `${uid}_${ws.id}`;
  let scene = '';

  if (ws.id === 'cozy_clinic') {
    scene = `
      <rect width="1280" height="720" fill="#F4F8F6" stroke="none"/>
      <rect x="0" y="510" width="1280" height="210" fill="#E8DAC6" stroke="none"/>
      <path d="M0 510 L1280 510" fill="none"/>
      <!-- Sunny arched window -->
      <path d="M480 420 L480 180 C480 100 800 100 800 180 L800 420 Z" fill="#BFE2EE"/>
      <path d="M480 280 L800 280 M640 120 L640 420" fill="none" stroke-width="5"/>
      <!-- Rainbow shelves with bandage jars -->
      <rect x="110" y="210" width="260" height="24" rx="10" fill="#F2CC8F"/>
      <rect x="144" y="140" width="54" height="70" rx="14" fill="#FFFDF7"/>
      <path d="M171 162 L171 188 M158 175 L184 175" fill="none" stroke="#E07A5F" stroke-width="6"/>
      <rect x="236" y="150" width="58" height="60" rx="14" fill="#E89A84"/>
      <!-- Cozy pastel checkup table -->
      <rect x="850" y="420" width="320" height="44" rx="16" fill="#81B29A"/>
      <rect x="886" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <rect x="1110" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <path d="M900 420 C900 390 1120 390 1120 420 Z" fill="#FFFDF7"/>`;
  } else if (ws.id === 'warm_bakery') {
    scene = `
      <rect width="1280" height="720" fill="#FFF6E6" stroke="none"/>
      <rect x="0" y="516" width="1280" height="204" fill="#E5CEAF" stroke="none"/>
      <path d="M0 516 L1280 516" fill="none"/>
      <!-- Warm arched storybook oven -->
      <path d="M110 546 L110 296 C110 190 410 190 410 296 L410 546 Z" fill="#E07A5F"/>
      <path d="M176 476 L176 346 C176 286 344 286 344 346 L344 476 Z" fill="#F2CC8F"/>
      <path d="M210 476 C210 426 310 426 310 476 Z" fill="#FFFDF7"/>
      <!-- Pastel bunting flags -->
      <path d="M440 120 C680 184 940 184 1180 110" fill="none" stroke-width="3.6"/>
      <path d="M510 140 L544 190 L578 148 Z" fill="#E07A5F"/>
      <path d="M640 158 L674 208 L708 160 Z" fill="#81B29A"/>
      <path d="M770 160 L804 210 L838 156 Z" fill="#F2CC8F"/>
      <path d="M900 150 L934 200 L968 144 Z" fill="#B8A1D9"/>
      <!-- Bakery wooden island & berry jars -->
      <rect x="860" y="260" width="300" height="22" rx="10" fill="#D4A362"/>
      <circle cx="930" cy="232" r="28" fill="#E07A5F"/>
      <circle cx="1010" cy="232" r="28" fill="#81B29A"/>
      <circle cx="1090" cy="232" r="28" fill="#F2CC8F"/>
      <rect x="840" y="454" width="340" height="166" rx="18" fill="#FFFDF7"/>`;
  } else if (ws.id === 'star_station') {
    scene = `
      <rect width="1280" height="720" fill="#5D517A" stroke="none"/>
      <rect x="0" y="530" width="1280" height="190" fill="#9C87C2" stroke="none"/>
      <path d="M0 530 L1280 530" fill="none"/>
      <!-- Giant panoramic space dome window -->
      <circle cx="640" cy="290" r="228" fill="#3D3659" stroke="#F2CC8F" stroke-width="14"/>
      <!-- Smiling cheese moon & ringed pastel planet -->
      <circle cx="590" cy="226" r="68" fill="#F2CC8F"/>
      <circle cx="566" cy="206" r="14" fill="#E3B46C" stroke="none"/>
      <circle cx="622" cy="242" r="10" fill="#E3B46C" stroke="none"/>
      <circle cx="754" cy="316" r="42" fill="#E07A5F"/>
      <ellipse cx="754" cy="316" rx="78" ry="18" fill="none" stroke="#81B29A" stroke-width="8"/>
      <!-- Control console with playful glowing buttons -->
      <path d="M80 620 L130 468 L370 468 L410 620 Z" fill="#EAE2F5"/>
      <circle cx="182" cy="524" r="20" fill="#E07A5F"/>
      <circle cx="248" cy="524" r="20" fill="#F2CC8F"/>
      <circle cx="314" cy="524" r="20" fill="#81B29A"/>
      <!-- Stars inside dome -->
      <path d="M476 234 Q482 218 488 234 Q504 240 488 246 Q482 262 476 246 Q460 240 476 234 Z" fill="#FFF4C8" stroke="none"/>`;
  } else {
    scene = `
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7EB8D4"/><stop offset="100%" stop-color="#FFF7E6"/>
      </linearGradient>
      <rect width="1280" height="720" fill="url(#${u}_sky)" stroke="none"/>
      <!-- Rainbow over calm ocean -->
      <path d="M420 420 C520 140 1040 140 1160 420" fill="none" stroke="#E07A5F" stroke-width="20" opacity="0.72"/>
      <path d="M452 420 C544 182 1016 182 1128 420" fill="none" stroke="#F2CC8F" stroke-width="18" opacity="0.78"/>
      <path d="M484 420 C568 222 992 222 1096 420" fill="none" stroke="#81B29A" stroke-width="16" opacity="0.78"/>
      <!-- Rolling sea waves -->
      <path d="M0 400 C180 374 360 428 560 400 C760 374 980 428 1280 392 L1280 720 L0 720 Z" fill="#6BA3BE"/>
      <!-- Friendly jumping dolphin -->
      <path d="M900 398 C918 320 1010 318 1036 392 C1000 380 946 382 900 398 Z" fill="#9BC9DE"/>
      <circle cx="998" cy="356" r="4.5" fill="#3D322C"/>
      <!-- Warm wooden ship deck & captain wheel -->
      <path d="M0 510 C320 472 960 472 1280 510 L1280 720 L0 720 Z" fill="#D9A874"/>
      <circle cx="320" cy="520" r="88" fill="none" stroke="#8C5B3C" stroke-width="14"/>
      <circle cx="320" cy="520" r="24" fill="#F2CC8F"/>
      <path d="M320 412 L320 628 M212 520 L428 520 M244 444 L396 596 M396 444 L244 596" fill="none" stroke="#8C5B3C" stroke-width="8"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Meslek Atölyesi: ${ws.trName}" data-workshop-id="${ws.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      ${scene}
      <!-- Umi & Friend live stage slots -->
      <g data-slot="bobo-slot" data-anchor="480,580"><ellipse cx="480" cy="602" rx="92" ry="16" fill="#3D322C" opacity="0.12" stroke="none"/></g>
      <g data-slot="friend-slot" data-anchor="780,580"><ellipse cx="780" cy="602" rx="78" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/></g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORKSHOPS_PACK13 = {
    WORKSHOPS_4,
    renderWorkshopSceneSvg,
  };
}

/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: Umi'nin Meslekler Dünyası (8 Meslek + 8 Alet)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/professions-costumes-8.js
 *
 * Sanat İncili %100 uyumlu:
 * - Cinsiyet kalıplarından uzak, sıcak ve eğlenceli 8 tam meslek Umi SVG'si (400×400)
 * - Her SVG'de Paket 14 Canlı Hareket Motoruyla uyumlu `data-rig` grupları (`head`, `ear-l`, `ear-r`, `eyes`, `tail`, `arm-l`, `arm-r`, `tool`, `body`)
 * - 8 bağımsız meslek aleti / rozeti (200×200 SVG)
 */

const PROFESSIONS_8 = Object.freeze([
  {
    id: 'vet_doctor',
    trName: 'Veteriner Umi',
    enName: 'Doctor Umi',
    toolTr: 'Sihirli Stetoskop',
    toolEn: 'Magic Stethoscope',
    workshopId: 'cozy_clinic',
    phraseTr: 'Tık tık! Kalbin çok güzel atıyor!',
    phraseEn: 'Lub-dub! Your heart is happy!',
    accent: '#6BA3BE',
  },
  {
    id: 'chef_baker',
    trName: 'Pastacı Umi',
    enName: 'Chef Umi',
    toolTr: 'Çırpıcı ve Çilekli Kek',
    toolEn: 'Whisk & Berry Cake',
    workshopId: 'warm_bakery',
    phraseTr: 'Karıştır, karıştır! Kekimiz kabarıyor!',
    phraseEn: 'Mix, mix! The cake is rising!',
    accent: '#E07A5F',
  },
  {
    id: 'firefighter',
    trName: 'İtfaiyeci Umi',
    enName: 'Firefighter Umi',
    toolTr: 'Gökkuşağı Su Hortumu',
    toolEn: 'Rainbow Water Hose',
    workshopId: 'captain_deck',
    phraseTr: 'Fışşş! Gökkuşağı köpükleriyle yardıma geldim!',
    phraseEn: 'Whoosh! Rainbow bubbles to the rescue!',
    accent: '#E07A5F',
  },
  {
    id: 'astronaut',
    trName: 'Astronot Umi',
    enName: 'Astronaut Umi',
    toolTr: 'Yıldız Roket Çantası',
    toolEn: 'Star Rocket Pack',
    workshopId: 'star_station',
    phraseTr: '3, 2, 1… Yıldızların arasında süzülüyoruz!',
    phraseEn: '3, 2, 1… Floating among the stars!',
    accent: '#B8A1D9',
  },
  {
    id: 'gardener',
    trName: 'Bahçıvan Umi',
    enName: 'Gardener Umi',
    toolTr: 'Filizli Bahçe Küreği',
    toolEn: 'Sprout Trowel',
    workshopId: 'warm_bakery',
    phraseTr: 'Minik tohum, şarkı söyleyince kocaman açar!',
    phraseEn: 'Little seed, grow tall and bright!',
    accent: '#81B29A',
  },
  {
    id: 'captain',
    trName: 'Kaptan Umi',
    enName: 'Captain Umi',
    toolTr: 'Kâşif Dürbünü',
    toolEn: 'Explorer Spyglass',
    workshopId: 'captain_deck',
    phraseTr: 'Dürbünden bak! İleride neşeli yunuslar var!',
    phraseEn: 'Look ahead! Friendly dolphins are jumping!',
    accent: '#6BA3BE',
  },
  {
    id: 'musician',
    trName: 'Orkestra Şefi Umi',
    enName: 'Conductor Umi',
    toolTr: 'Sihirli Müzik Bageti',
    toolEn: 'Magic Baton',
    workshopId: 'cozy_clinic',
    phraseTr: 'Bir, iki, üç! Orman orkestrası başlasın!',
    phraseEn: 'One, two, three! Let the music play!',
    accent: '#F2CC8F',
  },
  {
    id: 'architect',
    trName: 'Mimar & Mucit Umi',
    enName: 'Inventor Umi',
    toolTr: 'Plan Rulosu & Bloklar',
    toolEn: 'Blueprints & Blocks',
    workshopId: 'star_station',
    phraseTr: 'Ölçelim, çizelim, en sağlam kuleyi kuralım!',
    phraseEn: 'Measure and build a tall, happy tower!',
    accent: '#F2CC8F',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * Seçili mesleğe göre giyinmiş, tam rig'li (harekete hazır) Umi SVG üretir (400×400).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string, animated?: boolean }} [options]
 */
function renderProfessionBoboSvg(professionId = 'vet_doctor', { uid = 'pbobo', animated = true } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;

  let hat = '';
  let outfit = '';
  let handTool = '';

  switch (prof.id) {
    case 'vet_doctor':
      hat = `
        <path d="M148 118 C178 106 222 106 252 118" fill="none" stroke="#6BA3BE" stroke-width="7"/>
        <circle cx="200" cy="106" r="16" fill="#FFFDF7"/><circle cx="200" cy="106" r="7" fill="#6BA3BE"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L268 318 C226 330 174 330 132 318 Z" fill="#FFFDF7"/>
        <path d="M200 214 L200 322" fill="none" stroke-width="2.6"/>
        <path d="M170 212 C164 252 182 268 200 268 C218 268 236 252 230 212" fill="none" stroke="#6BA3BE" stroke-width="5"/>
        <circle cx="200" cy="276" r="10" fill="#F2CC8F"/>
        <path d="M226 266 C220 256 208 262 212 272 C216 280 226 286 226 286 C226 286 236 280 240 272 C244 262 232 256 226 266 Z" fill="#E07A5F" stroke-width="2.4"/>`;
      handTool = `
        <rect x="86" y="242" width="52" height="40" rx="10" fill="#FFFDF7"/>
        <path d="M102 242 C102 230 122 230 122 242" fill="none"/>
        <path d="M112 254 L112 272 M103 263 L121 263" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      break;

    case 'chef_baker':
      hat = `
        <path d="M152 114 C132 82 156 54 182 64 C192 44 214 44 222 64 C248 54 270 82 248 114 Z" fill="#FFFDF7"/>
        <rect x="156" y="106" width="88" height="18" rx="6" fill="#FFFDF7"/>
        <path d="M158 116 L242 116" fill="none" stroke="#E07A5F" stroke-width="3.5"/>`;
      outfit = `
        <path d="M156 222 C180 216 220 216 244 222 L256 318 C220 328 180 328 144 318 Z" fill="#FFFDF7"/>
        <path d="M156 250 L244 250" fill="none" stroke="#E07A5F" stroke-width="4"/>
        <path d="M180 268 L220 268 L216 296 L184 296 Z" fill="#F2CC8F" stroke-width="2.6"/>`;
      handTool = `
        <path d="M116 256 L92 204" fill="none" stroke="#8C5B3C" stroke-width="6"/>
        <path d="M84 184 C74 196 86 212 96 204 C106 196 98 176 84 184 Z" fill="none" stroke="#6BA3BE" stroke-width="3"/>
        <path d="M276 244 C276 226 308 226 308 244 L302 268 L282 268 Z" fill="#E89A84"/>
        <circle cx="292" cy="226" r="6" fill="#E07A5F"/>`;
      break;

    case 'firefighter':
      hat = `
        <path d="M138 122 C148 72 252 72 262 122 C226 130 174 130 138 122 Z" fill="#F2CC8F"/>
        <path d="M188 94 L212 94 L208 114 L192 114 Z" fill="#E07A5F"/>`;
      outfit = `
        <path d="M142 214 C174 206 226 206 258 214 L270 318 C226 330 174 330 130 318 Z" fill="#E07A5F"/>
        <rect x="138" y="256" width="124" height="14" rx="4" fill="#F2CC8F"/>
        <rect x="134" y="294" width="132" height="12" rx="4" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M124 252 C104 252 94 236 84 226" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M86 224 L68 212 L76 202 L94 214 Z" fill="#F2CC8F"/>
        <path d="M62 204 C44 192 42 176 58 176 M56 214 C36 210 34 198 48 192" fill="none" stroke="#6BA3BE" stroke-width="4"/>`;
      break;

    case 'astronaut':
      hat = `
        <circle cx="200" cy="154" r="68" fill="#6BA3BE" fill-opacity="0.22" stroke="#6BA3BE" stroke-width="4.5"/>
        <path d="M158 120 C168 104 186 98 202 98" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.8"/>`;
      outfit = `
        <path d="M140 214 C174 206 226 206 260 214 L272 318 C226 330 174 330 128 318 Z" fill="#FFFDF7"/>
        <rect x="174" y="242" width="52" height="36" rx="8" fill="#B8A1D9"/>
        <circle cx="188" cy="260" r="5" fill="#F2CC8F"/><circle cx="212" cy="260" r="5" fill="#E07A5F"/>`;
      handTool = `
        <path d="M96 226 Q104 206 112 226 Q132 234 112 242 Q104 262 96 242 Q76 234 96 226 Z" fill="#F2CC8F"/>`;
      break;

    case 'gardener':
      hat = `
        <path d="M126 122 C164 110 236 110 274 122 C244 134 156 134 126 122 Z" fill="#F2CC8F"/>
        <path d="M156 118 C164 82 236 82 244 118 Z" fill="#F2CC8F"/>
        <path d="M158 112 L242 112" fill="none" stroke="#81B29A" stroke-width="6"/>
        <circle cx="232" cy="104" r="8" fill="#FFFDF7"/><circle cx="232" cy="104" r="3.5" fill="#E07A5F"/>`;
      outfit = `
        <path d="M150 220 L250 220 L262 320 C222 330 178 330 138 320 Z" fill="#81B29A"/>
        <path d="M164 208 L168 232 M236 208 L232 232" fill="none" stroke="#81B29A" stroke-width="8"/>
        <path d="M180 264 L220 264 L216 294 L184 294 Z" fill="#F2CC8F"/>
        <path d="M200 264 C194 248 206 244 200 264 C214 252 216 264 200 264 Z" fill="#6FA489"/>`;
      handTool = `
        <path d="M114 252 L92 226" fill="none" stroke="#B07A56" stroke-width="6"/>
        <path d="M92 226 L70 202 C62 214 68 230 82 234 Z" fill="#6BA3BE"/>`;
      break;

    case 'captain':
      hat = `
        <path d="M154 116 C160 80 240 80 246 116 Z" fill="#FFFDF7"/>
        <path d="M148 116 L252 116 L246 126 L154 126 Z" fill="#3D322C"/>
        <circle cx="200" cy="98" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L266 318 C224 330 176 330 134 318 Z" fill="#6BA3BE"/>
        <path d="M168 214 L200 250 L232 214 Z" fill="#FFFDF7"/>
        <path d="M186 236 L200 254 L214 236" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      handTool = `
        <path d="M126 246 L76 216 L84 202 L134 232 Z" fill="#F2CC8F"/>
        <circle cx="78" cy="208" r="8" fill="#6BA3BE"/>`;
      break;

    case 'musician':
      hat = `
        <path d="M174 96 L174 68 L224 60 L224 88" fill="none" stroke="#B8A1D9" stroke-width="4.5"/>
        <circle cx="168" cy="98" r="7" fill="#B8A1D9"/><circle cx="218" cy="90" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M146 214 C174 206 226 206 254 214 L264 318 C222 330 178 330 136 318 Z" fill="#B8A1D9"/>
        <path d="M180 218 L200 230 L220 218 L220 238 L200 228 L180 238 Z" fill="#E07A5F"/>
        <circle cx="200" cy="228" r="5" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M126 248 L72 192" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M68 184 Q72 170 76 184 Q90 188 76 192 Q72 206 68 192 Q54 188 68 184 Z" fill="#F2CC8F"/>`;
      break;

    case 'architect':
    default:
      hat = `
        <rect x="160" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <rect x="208" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <path d="M192 106 L208 106 M148 112 L160 108 M240 108 L252 112" fill="none" stroke="#3D322C" stroke-width="4"/>`;
      outfit = `
        <path d="M148 214 C174 206 226 206 252 214 L264 318 C222 330 178 330 136 318 Z" fill="#F2CC8F"/>
        <rect x="162" y="266" width="76" height="32" rx="8" fill="#E07A5F"/>
        <path d="M180 266 L180 298 M220 266 L220 298" fill="none" stroke-width="2.6"/>`;
      handTool = `
        <path d="M84 224 L128 210 L134 234 L90 248 Z" fill="#6BA3BE"/>
        <ellipse cx="87" cy="236" rx="6" ry="12" fill="#FFFDF7"/>`;
      break;
  }

  const animCss = animated
    ? `<style>
      .${u}_bob { animation: ${u}_idle 3.4s ease-in-out infinite; transform-origin: 200px 350px; }
      .${u}_tail { animation: ${u}_wag 2.2s ease-in-out infinite; transform-origin: 256px 294px; }
      .${u}_tool { animation: ${u}_wave 2.6s ease-in-out infinite; transform-origin: 136px 248px; }
      @keyframes ${u}_idle { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-4px) scaleY(1.015); } }
      @keyframes ${u}_wag { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(9deg); } }
      @keyframes ${u}_wave { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(8deg); } }
      @media (prefers-reduced-motion: reduce) { .${u}_bob, .${u}_tail, .${u}_tool { animation: none; } }
    </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${prof.trName}" data-profession-id="${prof.id}" data-rigged="true">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7A262"/>
        <stop offset="100%" stop-color="#C97A3D"/>
      </linearGradient>
    </defs>
    ${animCss}
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Ground shadow -->
      <ellipse cx="200" cy="354" rx="76" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/>
      <g data-rig="body" class="${u}_bob">
        <!-- Wagging kangaroo tail -->
        <g data-rig="tail" class="${u}_tail">
          <path d="M254 292 C298 294 334 274 342 246 C348 278 318 320 256 318 Z" fill="url(#${u}_fur)"/>
        </g>
        <!-- Feet -->
        <path d="M150 326 C142 348 164 358 184 352 C192 346 188 330 182 324 Z" fill="url(#${u}_fur)"/>
        <path d="M250 326 C258 348 236 358 216 352 C208 346 212 330 218 324 Z" fill="url(#${u}_fur)"/>
        <!-- Body + profession outfit -->
        <path d="M142 216 C132 254 134 304 150 328 C180 338 220 338 250 328 C266 304 268 254 258 216 Z" fill="url(#${u}_fur)"/>
        <g data-slot="outfit" data-anchor="200,255">${outfit}</g>
        <!-- Arms & profession tool -->
        <g data-rig="arm-l" class="${u}_tool">
          <path d="M146 232 C122 238 112 256 126 268 C138 272 152 260 156 246" fill="url(#${u}_fur)"/>
          <g data-rig="tool" data-slot="hand" data-anchor="136,246">${handTool}</g>
        </g>
        <g data-rig="arm-r">
          <path d="M254 232 C278 238 286 258 272 268 C260 272 248 260 244 246" fill="url(#${u}_fur)"/>
        </g>
        <!-- Head, ears & eyes -->
        <g data-rig="head" style="transform-origin: 200px 206px;">
          <g data-rig="ear-l" style="transform-origin: 168px 124px;">
            <path d="M162 128 C142 74 166 56 186 106 Z" fill="url(#${u}_fur)"/>
            <path d="M166 122 C154 88 168 78 180 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <g data-rig="ear-r" style="transform-origin: 232px 124px;">
            <path d="M238 128 C258 74 234 56 214 106 Z" fill="url(#${u}_fur)"/>
            <path d="M234 122 C246 88 232 78 220 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <path d="M144 160 C144 108 256 108 256 160 C256 202 230 218 200 218 C170 218 144 202 144 160 Z" fill="url(#${u}_fur)"/>
          <path d="M172 176 C180 158 220 158 228 176 C230 198 214 208 200 208 C186 208 170 198 172 176 Z" fill="#FFF4E0" stroke-width="2.6"/>
          <g data-rig="eyes">
            <circle cx="176" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="173" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
            <circle cx="224" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="221" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
          </g>
          <ellipse cx="160" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <ellipse cx="240" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <path d="M194 172 C198 168 202 168 206 172 C204 178 196 178 194 172 Z" fill="#3D322C" stroke="none"/>
          <path d="M188 188 Q200 200 212 188" fill="none" stroke-width="3.2"/>
          <g data-slot="head" data-anchor="200,118">${hat}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 8 Meslek Aleti / Etkileşim Rozeti SVG (200×200).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string }} [options]
 */
function renderProfessionToolSvg(professionId = 'vet_doctor', { uid = 'ptool' } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;
  let art = '';

  switch (prof.id) {
    case 'vet_doctor':
      art = `
        <path d="M68 62 C64 114 92 132 114 128 C134 124 142 98 136 62" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <circle cx="68" cy="58" r="8" fill="#3D322C"/><circle cx="136" cy="58" r="8" fill="#3D322C"/>
        <path d="M104 128 C104 150 124 154 134 144" fill="none" stroke="#6BA3BE" stroke-width="6"/>
        <circle cx="140" cy="138" r="16" fill="#F2CC8F"/>`;
      break;
    case 'chef_baker':
      art = `
        <path d="M56 126 C56 96 144 96 144 126 L136 154 L64 154 Z" fill="#E89A84"/>
        <path d="M52 122 C64 102 82 114 100 102 C118 114 136 102 148 122 C136 134 64 134 52 122 Z" fill="#FFFDF7"/>
        <circle cx="100" cy="86" r="14" fill="#E07A5F"/>
        <path d="M100 72 C104 62 114 64 110 74" fill="#81B29A"/>`;
      break;
    case 'firefighter':
      art = `
        <path d="M52 144 C78 138 96 116 108 98" fill="none" stroke="#E07A5F" stroke-width="12"/>
        <path d="M98 92 L124 72 L134 86 L108 106 Z" fill="#F2CC8F"/>
        <path d="M132 68 C148 56 164 60 156 76 M140 82 C158 78 168 88 154 96" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'astronaut':
      art = `
        <path d="M78 130 C76 148 88 158 100 164 C112 158 124 148 122 130 Z" fill="#F2CC8F"/>
        <path d="M74 88 C82 58 92 48 100 42 C108 48 118 58 126 88 C132 108 130 124 122 134 L78 134 C70 124 68 108 74 88 Z" fill="#B8A1D9"/>
        <circle cx="100" cy="96" r="14" fill="#FFFDF7"/>`;
      break;
    case 'gardener':
      art = `
        <path d="M68 148 L104 112" fill="none" stroke="#B07A56" stroke-width="10"/>
        <path d="M104 112 L144 62 C154 84 142 114 116 122 Z" fill="#81B29A"/>
        <path d="M126 134 C122 114 142 106 152 120 C144 134 134 138 126 134 Z" fill="#81B29A"/>`;
      break;
    case 'captain':
      art = `
        <path d="M56 124 L132 76 L146 98 L70 146 Z" fill="#F2CC8F"/>
        <circle cx="140" cy="86" r="14" fill="#6BA3BE"/>
        <path d="M88 104 L102 126 M112 88 L126 110" fill="none" stroke-width="3.6"/>`;
      break;
    case 'musician':
      art = `
        <path d="M56 146 L138 64" fill="none" stroke="#3D322C" stroke-width="6"/>
        <path d="M140 52 Q146 36 152 52 Q168 58 152 64 Q146 80 140 64 Q124 58 140 52 Z" fill="#F2CC8F"/>
        <circle cx="82" cy="82" r="10" fill="#B8A1D9"/>
        <path d="M90 80 L90 50 L114 44" fill="none" stroke="#B8A1D9" stroke-width="5"/>`;
      break;
    case 'architect':
    default:
      art = `
        <rect x="52" y="106" width="44" height="44" rx="8" fill="#E07A5F"/>
        <rect x="104" y="106" width="44" height="44" rx="8" fill="#6BA3BE"/>
        <path d="M76 106 L100 62 L124 106 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${prof.toolTr}" data-tool-id="${prof.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="84" fill="#FFFDF7"/>
      <circle cx="100" cy="100" r="74" fill="${prof.accent}" fill-opacity="0.16" stroke="${prof.accent}" stroke-width="2.4" stroke-dasharray="7 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSIONS_PACK13 = {
    PROFESSIONS_8,
    renderProfessionBoboSvg,
    renderProfessionToolSvg,
  };
}

})();
// ---- 15-neseli-meslek-hikayeleri (profession-tales-8.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 15: 8 Yeni Neşeli Umi & Dostları Meslek Hikâyesi
 * Dosya: src/assets-pack/studio-drops/15-neseli-meslek-hikayeleri/profession-tales-8.js
 *
 * Her hikâye:
 * - Umi (Paket 13 meslek kostümüyle) + Kirpi Pipo / Baykuş Lulu / Kaplumbağa Toto iş birliği
 * - 4 komik, sıcak ve sürprizli sahne + Paket 14 canlı karakter hareketi (`boboMotion`, `friendMotion`)
 * - Her sahnede çocuğun dokunup yapacağı eğlenceli mini-eylem (`interactiveActionTr`)
 * - 2 komik çocuk seçimi (`choices`) + doğal çift dilli (TR/EN) neşeli kalıplar
 */

const PROFESSION_TALES_8 = Object.freeze([
  {
    id: 'chef_bouncing_cake',
    professionId: 'chef_baker',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Pastacı Umi’nin Zıplayan Çilekli Pastası',
    titleEn: 'Chef Umi’s Bouncing Berry Cake',
    taglineTr: 'Fırındaki pasta kahkaha atıp zıplamaya başlarsa ne olur?',
    valueTr: 'Birlikte Üretme ve Neşe',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi & Lulu',
        age34Tr: 'Pastacı Umi kocaman bir çilekli pasta karıştırıyor! Çırp, çırp!',
        age34En: 'Chef Umi mixes a berry cake! Mix, mix!',
        age57Tr: 'Sıcak Masal Fırını’nda Pastacı Umi ile Baykuş Lulu doğum günü pastası yapıyor; derken Lulu yanlışlıkla kâseye bir kaşık “gülme tozu” döküyor!',
        age57En: 'Chef Umi and Lulu bake a berry cake, and Lulu accidentally adds a spoon of giggle powder!',
        interactiveActionTr: 'Çırpıcıya dokun ve hamuru köpürt!',
        funnyTwistTr: 'Bloop! Hamur baloncuk çıkarıp şarkı mırıldandı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Lulu',
        age34Tr: 'Aaa! Pasta fırından çıkınca trambolin gibi zıpladı! Boing, boing!',
        age34En: 'Whoa! The cake jumps like a ball! Boing, boing!',
        age57Tr: 'Fırın kapağı açılır açılmaz pembe çilekli pasta “Boing! Boing!” diye mutfakta sekip durmaya başladı!',
        age57En: 'Pop! The strawberry cake bounces around the bakery going boing, boing!',
        interactiveActionTr: 'Zıplayan pastayı havada yakala!',
        funnyTwistTr: 'Pasta Umi’nin aşçı şapkasının üstüne yumuşacık kondu!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'clap_dance',
        speaker: 'Umi',
        age34Tr: 'Pastamız dans etmek istiyor! Hadi alkışlayalım!',
        age34En: 'Our cake wants to dance! Clap, clap!',
        age57Tr: 'Umi kahkahayla güldü: “Meğer bu pasta sadece dans şarkısı duyunca duruyormuş!”',
        age57En: 'Umi laughs: “This silly cake calms down when we sing a happy song!”',
        interactiveActionTr: 'Pastaya çilek süsü koy ve alkışla!',
        funnyTwistTr: 'Çilekleri takınca pasta pırıl pırıl gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Herkes',
        age34Tr: 'Yaşasın! Dünyanın en komik çilekli pastasını paylaştık!',
        age34En: 'Hooray! Yummy berry cake for everyone!',
        age57Tr: 'Bütün kasaba dostları masaya oturdu; her dilimde minik bir kıkırdama saklıymış!',
        age57En: 'Everyone shares a slice of the giggliest, yummiest berry cake ever!',
        interactiveActionTr: 'Kutlama dansını başlat!',
        funnyTwistTr: 'Umi ve Lulu fırında alkışlarla dans etti!',
      },
    ],
    choices: [
      { id: 'more_berries', labelTr: 'Üstüne çilek ve yıldız serp!', labelEn: 'Add berries and stars!', replyTr: 'Vay canına! Pasta gökkuşağı gibi parladı!', replyEn: 'Sparkly berry cake! Delicious!' },
      { id: 'sing_cake', labelTr: 'Pastaya komik bir ninni söyle!', labelEn: 'Sing a silly song!', replyTr: 'Hihihi! Pasta müziği duyunca usulca tabağa oturdu!', replyEn: 'Hehe! The cake loves your song!' },
    ],
  },
  {
    id: 'vet_sneezing_pipo',
    professionId: 'vet_doctor',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Veteriner Umi ve Hapşıran Kirpi Pipo',
    titleEn: 'Doctor Umi & Sneezing Pipo',
    taglineTr: 'Pipo her “Hapşu!” dediğinde klinikte rengârenk çiçekler uçuşuyor!',
    valueTr: 'Şefkat ve İyileştirme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'Kirpi Pipo’nun burnu gıdıklandı… Haaap-şuuu!',
        age34En: 'Pipo has a tickly nose… Achoo!',
        age57Tr: 'Meraklı Kirpi Pipo çiçek koklarken burnuna polen kaçmış; kliniğe gelip kocaman bir “Haaap-şuuu!” dedi.',
        age57En: 'Curious Pipo sniffed a giant dandelion and let out a funny “Achoo!” at the clinic.',
        interactiveActionTr: 'Pipo’ya yumuşak mendil uzat!',
        funnyTwistTr: 'Hapşırıkla birlikte havaya 5 sarı karahindiba uçtu!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'idle_alive',
        speaker: 'Umi',
        age34Tr: 'Veteriner Umi stetoskopla dinliyor: Tık-tık, tık-tık!',
        age34En: 'Doctor Umi listens: Lub-dub, lub-dub!',
        age57Tr: 'Umi sıcak stetoskopunu Pipo’nun minik kalbine dokundurdu; kalbi neşeli bir davul gibi ritim tutuyordu!',
        age57En: 'Doctor Umi listens with her magic stethoscope—Pipo’s heart beats like a happy drum!',
        interactiveActionTr: 'Stetoskopla kalp ritmini dinle!',
        funnyTwistTr: 'Stetoskop gıdıklayınca Pipo kıkır kıkır güldü!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Bir kaşık ılık bal ve yıldızlı yara bandı! İşte geçti!',
        age34En: 'Warm honey tea and a star sticker! All better!',
        age57Tr: 'Ilık ıhlamur çayı ve burnuna minik bir yıldızlı cesaret bandı yapışınca hapşırık hemen uçup gitti.',
        age57En: 'With warm honey tea and a sparkly star badge, Pipo’s tickly sneeze vanished!',
        interactiveActionTr: 'Yıldızlı cesaret bandını yapıştır!',
        funnyTwistTr: 'Pipo’nun dikenleri neşeyle pırıldadı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Pipo & Umi',
        age34Tr: 'Yaşasın! Pipo iyileşti, şimdi oyun zamanı!',
        age34En: 'Yay! Pipo feels great now!',
        age57Tr: 'Pipo “Teşekkürler Doktor Umi!” deyip zıpladı; klinikte kimse korkmaz, herkes gülümsermiş!',
        age57En: '“Thank you, Doctor Umi!” cheers Pipo. The cozy clinic is full of smiles!',
        interactiveActionTr: 'İyileşme alkışı yap!',
        funnyTwistTr: 'İki arkadaş sıcacık kucaklaştı!',
      },
    ],
    choices: [
      { id: 'star_bandage', labelTr: 'Yıldızlı yara bandı seç!', labelEn: 'Pick the star sticker!', replyTr: 'Parlak yıldız bandı Pipo’ya süper yakıştı!', replyEn: 'A bright star for brave Pipo!' },
      { id: 'honey_tea', labelTr: 'Ballı papatya çayı ikram et!', labelEn: 'Serve warm honey tea!', replyTr: 'Mmmm! Sıcak çay boğazını yumuşacık yaptı!', replyEn: 'Mmm! Warm tea feels so cozy!' },
    ],
  },
  {
    id: 'astronaut_cheese_moon',
    professionId: 'astronaut',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Astronot Umi ve Peynir Ay’ı Arayan Toto',
    titleEn: 'Astronaut Umi & Toto’s Cheese Moon',
    taglineTr: 'Kaplumbağa Toto Ay’ı dev bir ballı peynir sanırsa uzayda neler yaşanır?',
    valueTr: 'Merak ve Keşif',
    accent: '#B8A1D9',
    scenes: [
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: '3, 2, 1… Roket havalandı! Umi ve Toto uzayda uçuyor!',
        age34En: '3, 2, 1… Blast off! Up to the stars!',
        age57Tr: 'Kaplumbağa Toto elinde minik bir kaşıkla geldi: “Umi, Ay gerçekten ballı peynirden mi?” Astronot Umi gülerek kaskını taktı: “Gidip bakalım!”',
        age57En: 'Toto brings a tiny spoon: “Is the Moon made of honey cheese?” Astronaut Umi smiles: “Let us go check!”',
        interactiveActionTr: 'Roket düğmesine bas ve fırlat!',
        funnyTwistTr: 'Vuuuş! Pencereden kayan yıldızlar el salladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        speaker: 'Umi & Toto',
        age34Tr: 'Havada yüzüyoruz! Toto kabuğuyla havada takla attı!',
        age34En: 'We are floating! Wheee!',
        age57Tr: 'Uzay istasyonunda yerçekimi yokmuş! Toto bir anda havada balon gibi süzülüp yavaşça döndü.',
        age57En: 'Zero gravity! Toto floats gently like a happy green balloon and spins in slow motion!',
        interactiveActionTr: 'Süzülen yıldızları yakala!',
        funnyTwistTr: 'Toto’nun kaşığı bile havada vals yaptı!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi',
        age34Tr: 'Ay peynir değilmiş ama yumuşacık parlak kumluymuş!',
        age34En: 'The Moon is shiny and sparkly!',
        age57Tr: 'Ay yüzeyine konunca Toto gülümseyerek baktı: “Peynir değilmiş ama ay tozunda dev ayak izleri bırakmak çok eğlenceli!”',
        age57En: 'No cheese—but bouncing in sparkly moon dust and making giant footprints is even better!',
        interactiveActionTr: 'Ay’da dev bir zıplayış yap!',
        funnyTwistTr: 'Umi zıplayınca bulut kadar yükseğe çıktı!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'clap_dance',
        speaker: 'Toto',
        age34Tr: 'Evimize dönelim, akşam sofrasında bu macerayı anlatalım!',
        age34En: 'Time to fly home, space heroes!',
        age57Tr: 'Umi çantasından gerçek peynirli kraker çıkardı; uzay penceresinden Dünya’ya el sallayarak piknik yaptılar.',
        age57En: 'Umi pulls out real cheese crackers from her pack—a space picnic waving at Earth!',
        interactiveActionTr: 'Dünya’ya el salla!',
        funnyTwistTr: 'Ay Dede onlara kocaman göz kırptı!',
      },
    ],
    choices: [
      { id: 'moon_bounce', labelTr: 'Ay’da dev zıplayış yarışı yap!', labelEn: 'Do a giant Moon bounce!', replyTr: 'Hoppala! Gökyüzüne kadar zıpladınız!', replyEn: 'Boing! Highest jump in space!' },
      { id: 'star_picnic', labelTr: 'Yıldızların altında kraker paylaş!', labelEn: 'Share a star picnic!', replyTr: 'Kıtır kıtır! Uzayda en tatlı piknik!', replyEn: 'Yum! Best picnic in the galaxy!' },
    ],
  },
  {
    id: 'firefighter_rainbow_hose',
    professionId: 'firefighter',
    workshopId: 'captain_deck',
    coStarFriendId: 'pipo',
    titleTr: 'İtfaiyeci Umi’nin Gökkuşağı Hortumu',
    titleEn: 'Firefighter Umi’s Rainbow Hose',
    taglineTr: 'Yüksek ağaçta gıdıklanan uçurtmayı köpük gökkuşağıyla kurtaralım!',
    valueTr: 'Cesaret ve Yardımlaşma',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Viiiuuu! Rüzgâr uçurtmayı yüksek ağaca çıkardı!',
        age34En: 'Whoosh! The kite is up in the tall tree!',
        age57Tr: 'Pipo’nun renkli uçurtması dev çınar ağacının en üst dalına takıldı; ama hiç korkmaya gerek yok, İtfaiyeci Umi geldi!',
        age57En: 'Pipo’s colorful kite got stuck on the tallest branch—never fear, Firefighter Umi is here!',
        interactiveActionTr: 'İtfaiye zilini çal: Dıngır dıngır!',
        funnyTwistTr: 'Ağaç dalları rüzgârla kıkırdayıp yaprak salladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Sarı kaskım tamam! Gökkuşağı köpük hortumu hazır!',
        age34En: 'Yellow helmet on! Rainbow bubbles ready!',
        age57Tr: 'Umi hortumu açınca sıradan su yerine yumuşacık gökkuşağı sabun baloncukları göğe yükseldi!',
        age57En: 'Umi turns on her hose and gentle rainbow soap bubbles float right up to the kite!',
        interactiveActionTr: 'Hortuma dokun, gökkuşağı köpüğü püskürt!',
        funnyTwistTr: 'Köpükler uçurtmayı yastık gibi havalandırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'İşte iniyor! Uçurtma yumuşacık Pipo’nun eline kondu!',
        age34En: 'Hooray! The kite floats safely down!',
        age57Tr: 'Köpüklerin üstünde süzülen uçurtma hiç yırtılmadan usulca Pipo’nun patilerine indi.',
        age57En: 'Riding the rainbow bubbles, the kite glides gently right back into Pipo’s paws!',
        interactiveActionTr: 'Uçurtmayı yakala!',
        funnyTwistTr: 'Bir köpük Umi’nin burnuna konup “pıt!” diye patladı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Teşekkürler Cesur İtfaiyeci Umi!',
        age34En: 'Thank you, Brave Firefighter Umi!',
        age57Tr: 'Gökyüzünde hem uçurtma hem de gerçek bir gökkuşağı açtı; birlikte başarmak harikaymış!',
        age57En: 'Both the kite and a real rainbow shine in the sky—teamwork saves the day!',
        interactiveActionTr: 'Kahraman alkışı yap!',
        funnyTwistTr: 'Umi kaskını kaldırıp neşeyle selam verdi!',
      },
    ],
    choices: [
      { id: 'big_bubbles', labelTr: 'Dev gökkuşağı baloncukları yap!', labelEn: 'Make giant rainbow bubbles!', replyTr: 'Pıt, pıt! Her yer gökkuşağı rengi oldu!', replyEn: 'Pop, pop! Colorful bubbles everywhere!' },
      { id: 'fly_kite', labelTr: 'Uçurtmayı birlikte uçur!', labelEn: 'Fly the kite together!', replyTr: 'Vuuuş! Uçurtma bulutlara selam verdi!', replyEn: 'Whoosh! Up, up goes the kite!' },
    ],
  },
  {
    id: 'captain_giggle_island',
    professionId: 'captain',
    workshopId: 'captain_deck',
    coStarFriendId: 'toto',
    titleTr: 'Kaptan Umi ve Kıkırdak Adası',
    titleEn: 'Captain Umi & Giggle Island',
    taglineTr: 'Deniz kabuklarının şarkı mırıldandığı gizemli adaya yelken açıyoruz!',
    valueTr: 'Keşif ve Dinleme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Kaptan Umi dürbünden baktı: İleride bir yunus zıplıyor!',
        age34En: 'Captain Umi looks ahead: A jumping dolphin!',
        age57Tr: 'Gökkuşağı Denizi’nde Kaptan Umi dürbününü uzattı; neşeli bir yunus gemilerine yol gösteriyordu.',
        age57En: 'On the Rainbow Sea, Captain Umi spots a playful dolphin guiding their wooden ship!',
        interactiveActionTr: 'Dürbüne dokun ve adayı bul!',
        funnyTwistTr: 'Yunus havada takla atıp su damlalarıyla gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Dümeni sağa çevir, sola çevir! Dalgalar şarkı söylüyor!',
        age34En: 'Turn the wheel! The waves are singing!',
        age57Tr: 'Toto kaptan dümenini çevirdikçe gemi yumuşak dalgalarda beşik gibi sallanıyordu.',
        age57En: 'Toto steers the big wheel while gentle waves rock the boat in a happy rhythm.',
        interactiveActionTr: 'Gemi dümenini çevir!',
        funnyTwistTr: 'Yelken rüzgârla şişip “Pufff!” diye gülümsedi!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi & Toto',
        age34Tr: 'Kıkırdak Adası’ndayız! Deniz kabuğu kulağımıza şarkı fısıldadı!',
        age34En: 'Giggle Island! The seashell sings a song!',
        age57Tr: 'Altın kumlu adada kulağa yaklaştırılan her deniz kabuğu komik bir melodi mırıldanıyormuş!',
        age57En: 'On Giggle Island, every seashell hums a silly, cheerful tune when you listen closely!',
        interactiveActionTr: 'Deniz kabuğunu dinle!',
        funnyTwistTr: 'Kabuktan çıkan melodi Toto’yu dansa kaldırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'En güzel hazine müzik ve dostlukmuş!',
        age34En: 'The best treasure is friendship!',
        age57Tr: 'Kaptan Umi haritaya kalp çizdi: Kıkırdak Adası’nın hazinesi altın değil, kahkahaymış!',
        age57En: 'Captain Umi draws a heart on the map: the real treasure is laughter with friends!',
        interactiveActionTr: 'Kaptan selamı ver!',
        funnyTwistTr: 'Yunus geminin yanında alkış tuttu!',
      },
    ],
    choices: [
      { id: 'follow_dolphin', labelTr: 'Neşeli yunusu takip et!', labelEn: 'Follow the happy dolphin!', replyTr: 'Yunus bizi doğrudan gökkuşağı koyuna götürdü!', replyEn: 'Straight to Rainbow Cove!' },
      { id: 'shell_song', labelTr: 'Deniz kabuğu korosu kur!', labelEn: 'Start a seashell choir!', replyTr: 'La la la! Bütün plaj şarkı söylüyor!', replyEn: 'La la la! Musical seashells!' },
    ],
  },
  {
    id: 'gardener_giant_sunflower',
    professionId: 'gardener',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Bahçıvan Umi’nin Göğe Uzanan Ayçiçeği',
    titleEn: 'Gardener Umi’s Giant Sunflower',
    taglineTr: 'Minik bir tohuma şarkı söylersen ne kadar büyüyebilir?',
    valueTr: 'Sabır ve Doğa Sevgisi',
    accent: '#81B29A',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Bahçıvan Umi toprağa minik bir tohum ekti. Şırıl şırıl su!',
        age34En: 'Gardener Umi plants a tiny seed! Splash, water!',
        age57Tr: 'Umi hasır şapkasını taktı, küçücük bir ayçiçeği tohumunu toprağa sevgiyle yerleştirdi.',
        age57En: 'Wearing her straw hat, Gardener Umi tucks a tiny sunflower seed into the warm soil.',
        interactiveActionTr: 'Tohumu sula!',
        funnyTwistTr: 'Topraktan minicik bir yeşil filiz “Merhaba!” diye kafasını uzattı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Lulu',
        age34Tr: 'Şarkı söyledikçe çiçek büyüdü, büyüdü, bulutlara uzandı!',
        age34En: 'Sing a song! Grow, grow, tall flower!',
        age57Tr: 'Baykuş Lulu kanat çırpıp şarkı söyledikçe ayçiçeği “Büyüdü, büyüdü…” fırının çatısını bile geçti!',
        age57En: 'As Lulu sings, the sunflower grows taller and taller—right past the bakery roof!',
        interactiveActionTr: 'Çiçeğe güneş ışığı gönder!',
        funnyTwistTr: 'Ayçiçeğinin yaprakları neşeyle alkış çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi & Lulu',
        age34Tr: 'Kocaman sarı çiçek açtı! Kelebekler dansa geldi!',
        age34En: 'A giant yellow flower! Butterflies are dancing!',
        age57Tr: 'Güneş gibi parlayan dev ayçiçeğinin yapraklarında mavi kelebekler ve uğur böcekleri piknik kurdu.',
        age57En: 'Butterflies and ladybugs gather for a joyful sunny picnic on the giant golden petals!',
        interactiveActionTr: 'Kelebekleri selamla!',
        funnyTwistTr: 'Bir kelebek Umi’nin hasır şapkasına kondu!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Sabırla bakınca en küçük tohum bile mucize olur!',
        age34En: 'Little seeds grow with love and patience!',
        age57Tr: 'Umi gülümsedi: “Su, güneş, sabır ve biraz da şarkı — doğanın en güzel tarifi!”',
        age57En: '“Water, sunshine, patience, and a song—nature’s best recipe!” smiles Umi.',
        interactiveActionTr: 'Doğa kalbini parlat!',
        funnyTwistTr: 'Ayçiçeği güneşe bakıp kocaman gülümsedi!',
      },
    ],
    choices: [
      { id: 'sing_louder', labelTr: 'Tohuma neşeli bir şarkı söyle!', labelEn: 'Sing a happy song!', replyTr: 'Filiz müziği duyunca iki kat hızlı büyüdü!', replyEn: 'The sprout loves your music!' },
      { id: 'butterfly_party', labelTr: 'Kelebekleri bahçeye davet et!', labelEn: 'Invite the butterflies!', replyTr: 'Pır pır! Bahçe rengârenk kanatlarla doldu!', replyEn: 'Flutter, flutter! Colorful garden!' },
    ],
  },
  {
    id: 'musician_forest_band',
    professionId: 'musician',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Şef Umi ve Orman Ritim Orkestrası',
    titleEn: 'Conductor Umi’s Forest Band',
    taglineTr: 'Tencere kapağı, yağmur damlası ve Toto’nun kabuğuyla en komik konser!',
    valueTr: 'İş Birliği ve Ritim',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Umi',
        age34Tr: 'Şef Umi bagetini salladı: Bir, iki, üç… Müzik başlasın!',
        age34En: 'Conductor Umi waves the baton: One, two, three!',
        age57Tr: 'Konser başlamak üzereydi ama enstrüman sandığı kayıptı! Şef Umi gülümsedi: “Etrafımızdaki her şey müzik yapabilir!”',
        age57En: 'Oh no, the instrument box is missing! Conductor Umi grins: “Everything around us can make music!”',
        interactiveActionTr: 'Sihirli bageti salla!',
        funnyTwistTr: 'Bagetin ucundan altın müzik notaları fışkırdı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Pipo tahta kaşıkla ritim tuttu: Tık-tak, tık-tak!',
        age34En: 'Pipo taps wooden spoons: Tap-tap, tap-tap!',
        age57Tr: 'Pipo iki tahta kaşıkla “Tık-tak!”, Toto kabuğuna yumuşacık vurup “Dum-dum!”, Lulu ise “Cik-cik!” korosunu başlattı.',
        age57En: 'Pipo taps spoons “Click-clack!”, Toto drums “Boom-boom!”, and Lulu sings the melody!',
        interactiveActionTr: 'Ritim tut: Alkış, alkış!',
        funnyTwistTr: 'Ağaçtaki sincaplar bile ritme uyup zıpladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Herkes aynı anda çalınca orman dans pistine döndü!',
        age34En: 'The whole forest is dancing!',
        age57Tr: 'Şef Umi hızlanınca hepsi kıkırdayarak hızlandı, yavaşlayınca fısıltı gibi tatlı bir ninni çaldılar.',
        age57En: 'Fast and giggly, then slow and gentle—the funniest, sweetest forest concert ever!',
        interactiveActionTr: 'Konseri hızlandır!',
        funnyTwistTr: 'Rüzgâr çanı kendi kendine alkış melodisi çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Umi',
        age34Tr: 'Bravo orkestra! Birlikte müzik yapmak harika!',
        age34En: 'Bravo, band! Music is better together!',
        age57Tr: 'Konser sonunda herkes eğilip selam verdi; en güzel orkestra birlikte gülen dostlarmış!',
        age57En: 'They take a big bow—the best orchestra is friends making music together!',
        interactiveActionTr: 'Büyük final selamı ver!',
        funnyTwistTr: 'Gökyüzünden renkli konfeti yıldızları yağdı!',
      },
    ],
    choices: [
      { id: 'fast_beat', labelTr: 'Hızlı ve zıplatan ritim çal!', labelEn: 'Play a fast bouncy beat!', replyTr: 'Hoppala! Herkes gülerek zıplıyor!', replyEn: 'Bouncy beat! Everyone is jumping!' },
      { id: 'soft_lullaby', labelTr: 'Yumuşacık yıldız melodisi çal!', labelEn: 'Play a gentle star tune!', replyTr: 'Pırıl pırıl, ne kadar huzurlu bir melodi!', replyEn: 'So calm and sparkly!' },
    ],
  },
  {
    id: 'architect_pillow_tower',
    professionId: 'architect',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Mimar Umi’nin Bulut Köprüsü',
    titleEn: 'Inventor Umi’s Cloud Bridge',
    taglineTr: 'Toto’yu Baykuş Lulu’nun ağaç evine çıkaracak en eğlenceli köprü!',
    valueTr: 'Azim ve Problem Çözme',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: 'Toto ağaç evine çıkmak istiyor ama merdiven çok yüksek!',
        age34En: 'Toto wants to visit the treehouse!',
        age57Tr: 'Baykuş Lulu resim sergisi açmış ama Kaplumbağa Toto yüksek ağaç evine çıkamıyor. Mimar Umi plan rulosunu açtı!',
        age57En: 'Lulu’s art show is up in the treehouse, and Toto needs a clever way up. Inventor Umi unrolls her blueprint!',
        interactiveActionTr: 'Plan rulosunu aç ve çiz!',
        funnyTwistTr: 'Plan kâğıdında yıldızlı bir kaydırak parladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'giggle_wiggle',
        speaker: 'Umi',
        age34Tr: 'Blokları üst üste dizelim… Eyvah, sallandı! Tekrar deneyelim!',
        age34En: 'Stack the blocks… Oops, wobbly! Try again!',
        age57Tr: 'İlk kule biraz yamuk olup “Löp!” diye yumuşacık minderlere devrildi; Umi ile Toto gülüp “Daha sağlamını yaparız!” dedi.',
        age57En: 'The first tower wobbles and tumbles onto soft pillows! Umi and Toto laugh: “Let us try again!”',
        interactiveActionTr: 'Geniş taban bloğunu yerleştir!',
        funnyTwistTr: 'Altı geniş olunca köprü kaya gibi sağlam durdu!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Başardık! Gökkuşağı rampasından Toto rahatça çıktı!',
        age34En: 'We did it! Up goes happy Toto!',
        age57Tr: 'Yumuşak eğimli gökkuşağı rampası bitince Toto ağır ağır ama gururla yukarı çıktı; Lulu kapıda alkışlıyordu!',
        age57En: 'With a gentle rainbow ramp, Toto walks right up to the treehouse while Lulu cheers!',
        interactiveActionTr: 'Toto’yu rampadan yürüt!',
        funnyTwistTr: 'Köprüden geçerken her basamak “Do-Re-Mi!” diye ses çıkardı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Harika Mimar Umi! Deneyince her şeyi başarırız!',
        age34En: 'Great job, Inventor Umi! Try, try again!',
        age57Tr: 'Lulu’nun sergisini birlikte gezdiler; hata yapınca gülüp yeniden denemek en büyük mucit sırrıymış!',
        age57En: 'Laughing at wobbly tries and building again is the greatest inventor secret!',
        interactiveActionTr: 'Mucit alkışı yap!',
        funnyTwistTr: 'Toto aşağı inerken gökkuşağı kaydırağından kaydı!',
      },
    ],
    choices: [
      { id: 'musical_ramp', labelTr: 'Müzikli gökkuşağı rampası yap!', labelEn: 'Build a musical rainbow ramp!', replyTr: 'Do-Re-Mi! Her adımda şarkı çalan köprü!', replyEn: 'A singing rainbow bridge!' },
      { id: 'bubble_lift', labelTr: 'Yumuşak bulut asansörü kur!', labelEn: 'Build a soft cloud lift!', replyTr: 'Vuuuş! Bulut asansörü Toto’yu puf diye çıkardı!', replyEn: 'Floating up on a cozy cloud!' },
    ],
  },
]);

/**
 * ID ile meslek hikâyesi getirir.
 * @param {string} id
 */
function getProfessionTaleById(id) {
  return PROFESSION_TALES_8.find((t) => t.id === id) || PROFESSION_TALES_8[0];
}

/**
 * 8 meslek hikâyesinin her biri için 320×240 kitap kapağı madalyonu SVG üretir (görsel içi metin yok).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderTaleIllustrationBadgeSvg(taleId, { uid = 'tcover' } = {}) {
  const tale = getProfessionTaleById(taleId);
  const u = `${uid}_${tale.id}`;

  let motif = '';
  switch (tale.id) {
    case 'chef_bouncing_cake':
      motif = `<path d="M108 156 C108 118 212 118 212 156 L202 190 L118 190 Z" fill="#E89A84"/><path d="M102 150 C118 128 140 142 160 128 C180 142 202 128 218 150 C200 164 120 164 102 150 Z" fill="#FFFDF7"/><circle cx="160" cy="108" r="16" fill="#E07A5F"/>`;
      break;
    case 'vet_sneezing_pipo':
      motif = `<path d="M112 168 C108 120 156 96 196 112 C220 122 228 152 216 176 C182 188 134 188 112 168 Z" fill="#8C6B54"/><path d="M180 128 C206 126 226 146 218 172 C200 182 180 176 174 158 Z" fill="#F4DFC1"/><circle cx="222" cy="158" r="5" fill="#3D322C"/><path d="M242 116 Q246 102 250 116 Q264 120 250 124 Q246 138 242 124 Q228 120 242 116 Z" fill="#F2CC8F"/>`;
      break;
    case 'astronaut_cheese_moon':
      motif = `<circle cx="160" cy="122" r="58" fill="#F2CC8F"/><circle cx="138" cy="104" r="12" fill="#E3B46C" stroke="none"/><circle cx="184" cy="136" r="9" fill="#E3B46C" stroke="none"/><path d="M72 86 Q76 74 80 86 Q92 90 80 94 Q76 106 72 94 Q60 90 72 86 Z" fill="#B8A1D9"/>`;
      break;
    case 'firefighter_rainbow_hose':
      motif = `<path d="M88 168 C98 96 222 96 232 168" fill="none" stroke="#E07A5F" stroke-width="14"/><path d="M104 168 C112 112 208 112 216 168" fill="none" stroke="#F2CC8F" stroke-width="13"/><path d="M120 168 C126 128 194 128 200 168" fill="none" stroke="#6BA3BE" stroke-width="12"/><path d="M160 64 L182 92 L160 120 L138 92 Z" fill="#81B29A"/>`;
      break;
    case 'captain_giggle_island':
      motif = `<path d="M88 144 L232 144 L208 180 L112 180 Z" fill="#FFFDF7"/><path d="M160 66 L122 144 L198 144 Z" fill="#6BA3BE"/><path d="M76 184 C120 172 200 194 244 182" fill="none" stroke="#6BA3BE" stroke-width="6"/>`;
      break;
    case 'gardener_giant_sunflower':
      motif = `<path d="M160 124 L160 194" fill="none" stroke="#81B29A" stroke-width="8"/><path d="M160 108 C132 62 188 62 160 108 C206 80 206 136 160 108 C188 154 132 154 160 108 C114 136 114 80 160 108 Z" fill="#F2CC8F"/><circle cx="160" cy="108" r="22" fill="#8C5B3C"/>`;
      break;
    case 'musician_forest_band':
      motif = `<path d="M126 160 L126 88 L200 72 L200 144" fill="none" stroke-width="7"/><path d="M126 102 L200 86" fill="none" stroke-width="7"/><circle cx="110" cy="164" r="18" fill="#B8A1D9"/><circle cx="184" cy="148" r="18" fill="#E07A5F"/>`;
      break;
    case 'architect_pillow_tower':
    default:
      motif = `<rect x="100" y="144" width="56" height="44" rx="8" fill="#E07A5F"/><rect x="164" y="144" width="56" height="44" rx="8" fill="#6BA3BE"/><rect x="128" y="102" width="64" height="42" rx="8" fill="#81B29A"/><path d="M132 102 L160 62 L188 102 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Hikâye Kapağı: ${tale.titleTr}" data-tale-id="${tale.id}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="12" y="12" width="296" height="216" rx="28" fill="#FFFDF7"/>
      <rect x="24" y="24" width="272" height="192" rx="20" fill="${tale.accent}" fill-opacity="0.16" stroke="${tale.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSION_TALES_PACK15 = {
    PROFESSION_TALES_8,
    getProfessionTaleById,
    renderTaleIllustrationBadgeSvg,
  };
}

})();
