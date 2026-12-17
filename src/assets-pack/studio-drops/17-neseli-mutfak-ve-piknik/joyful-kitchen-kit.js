/**
 * Boya · Duy · Söyle — Studio Drop Paket 17: Bobo'nun Neşeli Mutfağı & Piknik Sofrası
 * Dosya: src/assets-pack/studio-drops/17-neseli-mutfak-ve-piknik/joyful-kitchen-kit.js
 *
 * 3–7 yaş için kahkaha garantili yemek yapma ve karakterlere yedirme oyunu:
 * - 12 sevimli resimli kitap malzemesi (240×240 SVG, tat kategorisi + TR/EN kelime)
 * - 4 etkileşimli mutfak aracı (280×280 SVG: Karıştırma Kâsesi, Neşeli Fırın, Meyve Sıkacağı, Süsleme Kreması)
 * - 2 adet 16:9 Mutfak & Bahçe Piknik Sahnesi (1280×720 SVG)
 * - 4 komik tadım tepkisi (Bayıldı / Ekşi! / Sürpriz Sıcak! / Uykusu Geldi!) — Paket 14 hareket motoruyla tam uyumlu
 */

export const INGREDIENTS_12 = Object.freeze([
  { id: 'strawberry', fileName: 'ing-strawberry.svg', trName: 'Çilek', enName: 'Strawberry', taste: 'sweet', wordTr: 'Tatlı', wordEn: 'Sweet' },
  { id: 'banana', fileName: 'ing-banana.svg', trName: 'Muz', enName: 'Banana', taste: 'sweet', wordTr: 'Yumuşak', wordEn: 'Soft' },
  { id: 'lemon', fileName: 'ing-lemon.svg', trName: 'Limon', enName: 'Lemon', taste: 'sour', wordTr: 'Ekşi', wordEn: 'Sour' },
  { id: 'broccoli', fileName: 'ing-broccoli.svg', trName: 'Brokoli', enName: 'Broccoli', taste: 'crunchy', wordTr: 'Çıtır', wordEn: 'Crunchy' },
  { id: 'cheese', fileName: 'ing-cheese.svg', trName: 'Peynir', enName: 'Cheese', taste: 'savory', wordTr: 'Leziz', wordEn: 'Yummy' },
  { id: 'dough', fileName: 'ing-dough.svg', trName: 'Hamur', enName: 'Dough', taste: 'cozy', wordTr: 'Puf Puf', wordEn: 'Fluffy' },
  { id: 'honey', fileName: 'ing-honey.svg', trName: 'Bal', enName: 'Honey', taste: 'sweet', wordTr: 'Ballı', wordEn: 'Honeyed' },
  { id: 'icecream', fileName: 'ing-icecream.svg', trName: 'Dondurma', enName: 'Ice Cream', taste: 'sweet', wordTr: 'Serin', wordEn: 'Cool' },
  { id: 'blueberry', fileName: 'ing-blueberry.svg', trName: 'Yaban Mersini', enName: 'Blueberry', taste: 'sour', wordTr: 'Mayhoş', wordEn: 'Tangy' },
  { id: 'carrot', fileName: 'ing-carrot.svg', trName: 'Havuç', enName: 'Carrot', taste: 'crunchy', wordTr: 'Kıtır', wordEn: 'Crispy' },
  { id: 'warm_milk', fileName: 'ing-warm-milk.svg', trName: 'Ilık Süt', enName: 'Warm Milk', taste: 'sleepy', wordTr: 'Sıcacık', wordEn: 'Warm' },
  { id: 'cocoa_drop', fileName: 'ing-cocoa-drop.svg', trName: 'Kakao Damlası', enName: 'Cocoa Drop', taste: 'warm_surprise', wordTr: 'Sürpriz', wordEn: 'Surprise' },
]);

export const KITCHEN_TOOLS_4 = Object.freeze([
  { id: 'mixing_bowl', fileName: 'ktool-mixing-bowl.svg', trName: 'Karıştırma Kâsesi', enName: 'Mixing Bowl', verbTr: 'Karıştır!', verbEn: 'Mix it!' },
  { id: 'cozy_oven', fileName: 'ktool-cozy-oven.svg', trName: 'Neşeli Fırın', enName: 'Cozy Oven', verbTr: 'Fırınla!', verbEn: 'Bake it!' },
  { id: 'fruit_blender', fileName: 'ktool-fruit-blender.svg', trName: 'Meyve Sıkacağı', enName: 'Fruit Blender', verbTr: 'Bızz Çırp!', verbEn: 'Blend it!' },
  { id: 'frosting_bag', fileName: 'ktool-frosting-bag.svg', trName: 'Süsleme Kreması', enName: 'Frosting Bag', verbTr: 'Süsle!', verbEn: 'Decorate!' },
]);

export const TASTE_REACTIONS_4 = Object.freeze([
  {
    id: 'loved_hearts',
    trLabel: 'Bayıldı!',
    enLabel: 'Yummy Love!',
    motion: 'joy_bounce',
    replyTr: 'Mmm! Hayatımın en nefis ikramı! Bir dilim daha alabilir miyim?',
    replyEn: 'Mmm! Best treat ever! May I have one more bite?',
    particle: 'hearts',
  },
  {
    id: 'sour_giggle',
    trLabel: 'Ekşi Kahkaha!',
    enLabel: 'Sour Giggle!',
    motion: 'giggle_wiggle',
    replyTr: 'Brrr! Çok ekşi ama çok komik! Yüzüm buruştu, hihihi!',
    replyEn: 'Brrr! So sour and so funny! My face scrunched up, hehehe!',
    particle: 'stars',
  },
  {
    id: 'spicy_puff',
    trLabel: 'Sıcak Sürpriz!',
    enLabel: 'Warm Surprise!',
    motion: 'curious_lean',
    replyTr: 'Püf püf! Dumanı tütüyor, birlikte üfleyip soğutalım!',
    replyEn: 'Puff puff! It is steamy warm, let us blow on it together!',
    particle: 'steam',
  },
  {
    id: 'sleepy_warm',
    trLabel: 'Sıcacık Uyku!',
    enLabel: 'Cozy Sleepy!',
    motion: 'sleepy_yawn',
    replyTr: 'Ohhh... Sıcacık süt ve puf kurabiye gözlerimi tatlı tatlı kapattı.',
    replyEn: 'Ahhh... Warm milk and fluffy treats made me cozy and sleepy.',
    particle: 'zzz',
  },
]);

export const KITCHEN_SCENES_2 = Object.freeze([
  {
    id: 'cozy_kitchen',
    fileName: 'scene-cozy-kitchen.svg',
    trName: 'Sıcak Kasaba Mutfağı',
    enName: 'Cozy Town Kitchen',
    hotspots: [
      { id: 'kettle', xPercent: 22, yPercent: 48, wordTr: 'Çaydanlık', wordEn: 'Kettle', funTr: 'Fıss-fıss! Çaydanlık ıslık çaldı!' },
      { id: 'window_herb', xPercent: 52, yPercent: 26, wordTr: 'Fesleğen Saksısı', wordEn: 'Herb Pot', funTr: 'Mis gibi fesleğen kokusu yayıldı!' },
    ],
  },
  {
    id: 'garden_picnic',
    fileName: 'scene-garden-picnic.svg',
    trName: 'Bahçe Piknik Sofrası',
    enName: 'Garden Picnic Blanket',
    hotspots: [
      { id: 'picnic_basket', xPercent: 20, yPercent: 62, wordTr: 'Piknik Sepeti', wordEn: 'Picnic Basket', funTr: 'Sepetten rengârenk peçeteler çıktı!' },
      { id: 'butterfly_visit', xPercent: 80, yPercent: 28, wordTr: 'Misafir Kelebek', wordEn: 'Friendly Butterfly', funTr: 'Kelebek de çilek kokusuna geldi!' },
    ],
  },
]);

/**
 * Seçilen malzemeler ve mutfak aracına göre karakterin vereceği komik tadım tepkisini belirler.
 * @param {string[]} ingredientIds
 * @param {string} toolId
 */
export function evaluateRecipeTaste(ingredientIds = [], toolId = 'mixing_bowl') {
  const list = ingredientIds.map((id) => INGREDIENTS_12.find((i) => i.id === id)).filter(Boolean);
  if (list.some((i) => i.taste === 'sour')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'sour_giggle');
  }
  if (list.some((i) => i.taste === 'sleepy')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'sleepy_warm');
  }
  if (toolId === 'cozy_oven' || list.some((i) => i.taste === 'warm_surprise')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'spicy_puff');
  }
  return TASTE_REACTIONS_4.find((r) => r.id === 'loved_hearts');
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 12 Sevimli Mutfak Malzemesi SVG üreticisi (240×240).
 * @param {'strawberry'|'banana'|'lemon'|'broccoli'|'cheese'|'dough'|'honey'|'icecream'|'blueberry'|'carrot'|'warm_milk'|'cocoa_drop'} ingId
 * @param {{ uid?: string }} [options]
 */
export function renderIngredientSvg(ingId = 'strawberry', { uid = 'p17i' } = {}) {
  const u = `${uid}_${ingId}`;
  let art = '';
  const cuteFace = (cx = 120, cy = 128) => `
    <circle cx="${cx - 14}" cy="${cy}" r="4.2" fill="#3D322C"/>
    <circle cx="${cx + 14}" cy="${cy}" r="4.2" fill="#3D322C"/>
    <path d="M${cx - 8} ${cy + 10} C${cx - 2} ${cy + 18} ${cx + 6} ${cy + 18} ${cx + 10} ${cy + 10}" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="${cx - 22}" cy="${cy + 7}" r="5" fill="#EE9A82" opacity="0.45"/>
    <circle cx="${cx + 22}" cy="${cy + 7}" r="5" fill="#EE9A82" opacity="0.45"/>`;

  switch (ingId) {
    case 'strawberry':
      art = `<path d="M120 198 C82 194 58 144 68 104 C76 74 164 74 172 104 C182 144 158 194 120 198 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
             <path d="M90 82 C104 62 114 70 120 56 C126 70 136 62 150 82 C136 92 104 92 90 82 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
             <circle cx="92" cy="116" r="2.6" fill="#F2CC8F"/><circle cx="148" cy="118" r="2.6" fill="#F2CC8F"/><circle cx="120" cy="172" r="2.6" fill="#F2CC8F"/>
             ${cuteFace(120, 134)}`;
      break;
    case 'banana':
      art = `<path d="M62 156 C86 196 164 192 184 124 C192 98 182 72 172 64 C168 88 156 138 118 152 C94 160 76 154 62 156 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M170 64 L182 54" stroke="#8C5A3C" stroke-width="6" stroke-linecap="round"/>
             ${cuteFace(138, 148)}`;
      break;
    case 'lemon':
      art = `<path d="M54 124 C66 78 174 78 186 124 C174 172 66 172 54 124 Z" fill="#F4D77B" stroke="#3D322C" stroke-width="4"/>
             <path d="M126 84 C138 62 166 64 164 84 C150 92 136 92 126 84 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <path d="M100 116 L112 124 L100 132 M140 116 L128 124 L140 132" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
             <path d="M112 142 C118 136 122 136 128 142" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    case 'broccoli':
      art = `<path d="M104 142 L136 142 L144 196 C132 204 108 204 96 196 Z" fill="#9DC9AF" stroke="#3D322C" stroke-width="4"/>
             <path d="M64 126 C54 96 84 72 108 82 C122 60 162 66 164 92 C190 96 192 134 166 146 C148 156 84 156 64 126 Z" fill="#6F9F85" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 118)}`;
      break;
    case 'cheese':
      art = `<path d="M56 168 L184 168 L174 88 C134 78 86 106 56 168 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <circle cx="152" cy="116" r="10" fill="#E3B368" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="96" cy="148" r="8" fill="#E3B368" stroke="#3D322C" stroke-width="2.6"/>
             ${cuteFace(128, 140)}`;
      break;
    case 'dough':
      art = `<path d="M56 154 C48 112 88 82 124 84 C164 86 194 114 184 156 C176 184 64 184 56 154 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 132)}`;
      break;
    case 'honey':
      art = `<path d="M74 104 C66 132 70 184 94 194 L146 194 C170 184 174 132 166 104 Z" fill="#E9B45B" stroke="#3D322C" stroke-width="4"/>
             <path d="M84 76 L156 76 L160 100 L80 100 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
             <path d="M82 100 C94 120 110 106 122 118 C136 104 150 116 158 100" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>
             ${cuteFace(120, 148)}`;
      break;
    case 'icecream':
      art = `<path d="M90 134 L150 134 L120 206 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M72 126 C68 86 98 64 120 64 C142 64 172 86 168 126 C158 142 82 142 72 126 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 104)}`;
      break;
    case 'blueberry':
      art = `<path d="M120 68 C164 68 184 102 184 134 C184 170 156 194 120 194 C84 194 56 170 56 134 C56 102 76 68 120 68 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
             <path d="M104 70 L114 58 L120 68 L126 58 L136 70" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
             ${cuteFace(120, 134)}`;
      break;
    case 'carrot':
      art = `<path d="M86 84 C112 72 134 72 154 84 L126 198 C122 206 118 206 114 198 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M120 76 C106 54 92 58 98 76 M120 76 C120 48 134 52 128 76 M120 76 C138 56 150 62 138 78" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
             ${cuteFace(120, 122)}`;
      break;
    case 'warm_milk':
      art = `<path d="M78 96 L162 96 L154 190 C152 200 88 200 86 190 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M160 114 C186 114 186 160 156 160" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
             <path d="M104 78 C100 66 110 60 106 50 M132 78 C128 66 138 60 134 50" fill="none" stroke="#B8A1D9" stroke-width="3.6" stroke-linecap="round"/>
             ${cuteFace(120, 144)}`;
      break;
    default:
      art = `<path d="M120 58 C146 92 174 128 170 162 C166 192 74 192 70 162 C66 128 94 92 120 58 Z" fill="#7B5542" stroke="#3D322C" stroke-width="4"/>
             <circle cx="106" cy="144" r="4.2" fill="#FFFDF7"/><circle cx="134" cy="144" r="4.2" fill="#FFFDF7"/>
             <path d="M112 156 C118 164 122 164 128 156" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${ingId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F6E9D5"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="3.6"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 4 Etkileşimli Mutfak Aracı SVG üreticisi (280×280).
 * @param {'mixing_bowl'|'cozy_oven'|'fruit_blender'|'frosting_bag'} toolId
 * @param {{ uid?: string }} [options]
 */
export function renderKitchenToolSvg(toolId = 'mixing_bowl', { uid = 'p17t' } = {}) {
  const u = `${uid}_${toolId}`;
  let art = '';
  if (toolId === 'mixing_bowl') {
    art = `
      <path d="M168 62 L198 134" stroke="#8C5A3C" stroke-width="9" stroke-linecap="round"/>
      <path d="M54 134 L226 134 C222 198 186 226 140 226 C94 226 58 198 54 134 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M62 158 C108 172 172 172 218 158" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round"/>`;
  } else if (toolId === 'cozy_oven') {
    art = `
      <path d="M56 76 C56 64 68 58 80 58 L200 58 C212 58 224 64 224 76 L224 212 C224 222 214 228 202 228 L78 228 C66 228 56 222 56 212 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M78 106 L202 106 L202 204 L78 204 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="96" cy="82" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.8"/>
      <circle cx="122" cy="82" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.8"/>
      <circle cx="184" cy="82" r="7" fill="#81B29A" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M108 178 C114 148 166 148 172 178 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (toolId === 'fruit_blender') {
    art = `
      <path d="M88 76 L192 76 L178 164 L102 164 Z" fill="#E6F4F9" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M98 118 C120 108 160 124 184 114 L178 162 L102 162 Z" fill="#E07A5F" opacity="0.82"/>
      <path d="M82 64 L198 64 L192 76 L88 76 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M86 164 L194 164 L204 222 C204 228 76 228 76 222 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
      <circle cx="140" cy="194" r="10" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>`;
  } else {
    art = `
      <path d="M82 68 C108 58 154 78 176 112 L198 186 L156 198 L108 140 C86 114 70 86 82 68 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M168 194 L192 188 L194 218 L174 214 Z" fill="#EADBC7" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M148 228 C164 216 202 214 216 228 C200 242 160 242 148 228 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" width="280" height="280" role="img" aria-label="${toolId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F7EAD6"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M140 20 C214 20 260 66 260 140 C260 214 214 260 140 260 C66 260 20 214 20 140 C20 66 66 20 140 20 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 16:9 Mutfak & Piknik Sahnesi SVG üreticisi (1280×720).
 * @param {'cozy_kitchen'|'garden_picnic'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderKitchenSceneSvg(sceneId = 'cozy_kitchen', { uid = 'p17s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'garden_picnic') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="garden_picnic">
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BBE0EE"/><stop offset="100%" stop-color="#FFFDF7"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="url(#${u}_sky)"/>
        <path d="M0 368 C310 310 640 358 960 324 C1120 308 1220 330 1280 350 L1280 720 L0 720 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
        <path d="M196 520 L1084 520 L1180 688 L100 688 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M196 520 L1084 520 L1106 560 L174 560 Z M152 602 L1128 602 L1152 646 L128 646 Z" fill="#E07A5F" opacity="0.28"/>
        <path d="M168 456 L296 456 L284 532 L180 532 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
        <path d="M194 456 C194 402 270 402 270 456" fill="none" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
        <path d="M982 184 C968 158 1004 146 1018 166 C1032 146 1066 158 1052 184 C1038 202 1000 202 982 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="cozy_kitchen">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF7E8"/><stop offset="100%" stop-color="#F6E5CB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_wall)"/>
      <!-- Sunny kitchen window -->
      <path d="M446 66 L834 66 L834 328 L446 328 Z" fill="#C9E6F2" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M640 66 L640 328 M446 198 L834 198" stroke="#FFFDF7" stroke-width="9"/>
      <path d="M640 66 L640 328 M446 198 L834 198" stroke="#3D322C" stroke-width="3"/>
      <!-- Hanging wooden shelves -->
      <path d="M96 184 L366 184 L366 206 L96 206 Z M914 184 L1184 184 L1184 206 L914 206 Z" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M148 124 L208 124 L202 184 L154 184 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M242 134 L298 134 L294 184 L246 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M968 128 L1026 128 L1022 184 L972 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
      <!-- Warm wooden counter -->
      <path d="M0 478 L1280 478 L1280 720 L0 720 Z" fill="#E5B784" stroke="#3D322C" stroke-width="4.5"/>
      <path d="M0 478 L1280 478 L1280 518 L0 518 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <!-- Kettle on left counter -->
      <path d="M168 412 C164 364 252 364 248 412 L256 476 L160 476 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
      <path d="M180 374 C180 342 236 342 236 374" fill="none" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/>
      <!-- Serving plate mat center -->
      <path d="M460 598 C460 568 820 568 820 598 C820 628 460 628 460 598 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.8"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_KITCHEN_PACK17 = {
    INGREDIENTS_12,
    KITCHEN_TOOLS_4,
    TASTE_REACTIONS_4,
    KITCHEN_SCENES_2,
    evaluateRecipeTaste,
    renderIngredientSvg,
    renderKitchenToolSvg,
    renderKitchenSceneSvg,
  };
}
