/**
 * Boya · Duy · Söyle — Studio Drop Paket 19: Bobo'nun Güneşli Çiftliği & 8 Sevimli Hayvan
 * Dosya: src/assets-pack/studio-drops/19-gunesli-ciftlik-ve-hayvanlar/sunny-farm-kit.js
 *
 * Faz 5 (Büyük Keşif Gezisi):
 * - 8 gülümseyen resimli kitap çiftlik hayvanı (300×300 SVG + ses taklitleri + Web Audio API tınıları)
 * - 2 adet 16:9 Çiftlik Sahnesi (Güneşli Kırmızı Ahır & Ördek Göleti)
 * - 4 adet etkileşimli bakım aracı (Saman, Elma Sepeti, Tımar Fırçası, Su Kovası)
 */

export const FARM_ANIMALS_8 = Object.freeze([
  { id: 'cow', fileName: 'animal-cow.svg', trName: 'Benekli İnek', enName: 'Spotted Cow', soundTr: 'Mööö!', soundEn: 'Mooo!', favCare: 'hay_bundle', factTr: 'Taze otları ve sıcak sütü çok sever!', freqHz: 155 },
  { id: 'sheep', fileName: 'animal-sheep.svg', trName: 'Puf Koyun', enName: 'Fluffy Sheep', soundTr: 'Meee!', soundEn: 'Baaa!', favCare: 'soft_brush', factTr: 'Bulut gibi yumuşacık yünleri vardır!', freqHz: 330 },
  { id: 'duck', fileName: 'animal-duck.svg', trName: 'Sarı Ördek', enName: 'Yellow Duck', soundTr: 'Vak-vak!', soundEn: 'Quack-quack!', favCare: 'water_bucket', factTr: 'Gölette şıp-şıp yüzmeye bayılır!', freqHz: 466 },
  { id: 'chick', fileName: 'animal-chick.svg', trName: 'Minik Civciv', enName: 'Little Chick', soundTr: 'Cik-cik!', soundEn: 'Peep-peep!', favCare: 'apple_basket', factTr: 'Minik kanatlarını çırpıp zıplar!', freqHz: 988 },
  { id: 'pony', fileName: 'animal-pony.svg', trName: 'Neşeli Midilli', enName: 'Happy Pony', soundTr: 'İhaaa!', soundEn: 'Neigh!', favCare: 'apple_basket', factTr: 'Kıtır kırmızı elmalara bayılır!', freqHz: 415 },
  { id: 'goat', fileName: 'animal-goat.svg', trName: 'Zıplayan Keçi', enName: 'Bouncy Goat', soundTr: 'Meee-he!', soundEn: 'Maa-haa!', favCare: 'hay_bundle', factTr: 'Tepelere hop-hop tırmanmayı sever!', freqHz: 370 },
  { id: 'bunny', fileName: 'animal-bunny.svg', trName: 'Pamuk Tavşan', enName: 'Cotton Bunny', soundTr: 'Pıt-pıt!', soundEn: 'Hop-hop!', favCare: 'soft_brush', factTr: 'Uzun kulaklarını neşeyle oynatır!', freqHz: 622 },
  { id: 'bee', fileName: 'animal-bee.svg', trName: 'Bal Arısı', enName: 'Honey Bee', soundTr: 'Vızzz!', soundEn: 'Bzzzz!', favCare: 'water_bucket', factTr: 'Çiçeklerden altın gibi tatlı bal toplar!', freqHz: 523 },
]);

export const FARM_SCENES_2 = Object.freeze([
  {
    id: 'morning_barn',
    fileName: 'farm-morning-barn.svg',
    trName: 'Güneşli Kırmızı Ahır',
    enName: 'Sunny Red Barn',
    hotspots: [
      { id: 'windmill', xPercent: 84, yPercent: 26, wordTr: 'Yel Değirmeni', wordEn: 'Windmill', funTr: 'Fır-fır! Değirmen rüzgârla döndü!' },
      { id: 'barn_door', xPercent: 22, yPercent: 52, wordTr: 'Ahır Kapısı', wordEn: 'Barn Door', funTr: 'Kapı açıldı, samanlıktan mis koku geldi!' },
    ],
  },
  {
    id: 'duck_pond',
    fileName: 'farm-duck-pond.svg',
    trName: 'Ördek Göleti & Elma Bahçesi',
    enName: 'Duck Pond & Orchard',
    hotspots: [
      { id: 'apple_tree', xPercent: 18, yPercent: 34, wordTr: 'Elma Ağacı', wordEn: 'Apple Tree', funTr: 'Pıt! Sepete iki kıtır elma düştü!' },
      { id: 'lily_pad', xPercent: 68, yPercent: 72, wordTr: 'Nilüfer Yaprağı', wordEn: 'Lily Pad', funTr: 'Gölette minik su halkaları oluştu!' },
    ],
  },
]);

export const FARM_CARE_PROPS_4 = Object.freeze([
  { id: 'hay_bundle', fileName: 'care-hay-bundle.svg', trName: 'Altın Saman', enName: 'Hay Bundle', verbTr: 'Besle!' },
  { id: 'apple_basket', fileName: 'care-apple-basket.svg', trName: 'Elma Sepeti', enName: 'Apple Basket', verbTr: 'İkram Et!' },
  { id: 'soft_brush', fileName: 'care-soft-brush.svg', trName: 'Yumuşak Fırça', enName: 'Soft Brush', verbTr: 'Sev & Tara!' },
  { id: 'water_bucket', fileName: 'care-water-bucket.svg', trName: 'Serin Su', enName: 'Fresh Water', verbTr: 'Su Ver!' },
]);

let farmAudioCtx = null;

/**
 * Çocuk dostu çiftlik hayvanı tını sentezi (Web Audio API).
 * @param {string} animalId
 */
export function playFarmAnimalCue(animalId) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!farmAudioCtx) farmAudioCtx = new Ctx();
  if (farmAudioCtx.state === 'suspended') farmAudioCtx.resume().catch(() => {});

  const animal = FARM_ANIMALS_8.find((a) => a.id === animalId) || FARM_ANIMALS_8[0];
  const now = farmAudioCtx.currentTime;
  const osc = farmAudioCtx.createOscillator();
  const gain = farmAudioCtx.createGain();
  osc.type = animal.id === 'cow' || animal.id === 'bee' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(animal.freqHz, now);
  osc.frequency.exponentialRampToValueAtTime(
    animal.id === 'cow' ? animal.freqHz * 0.8 : animal.freqHz * 1.28,
    now + 0.16,
  );
  osc.frequency.exponentialRampToValueAtTime(animal.freqHz * 0.95, now + 0.34);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(gain);
  gain.connect(farmAudioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.4);
  return true;
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 8 Sevimli Çiftlik Hayvanı SVG üreticisi (300×300).
 * @param {'cow'|'sheep'|'duck'|'chick'|'pony'|'goat'|'bunny'|'bee'} animalId
 * @param {{ uid?: string }} [options]
 */
export function renderFarmAnimalSvg(animalId = 'cow', { uid = 'p19a' } = {}) {
  const u = `${uid}_${animalId}`;
  let art = '';
  const eyesSmile = (cx = 150, cy = 148) => `
    <circle cx="${cx - 18}" cy="${cy}" r="5.5" fill="#3D322C"/><circle cx="${cx - 20}" cy="${cy - 2}" r="1.8" fill="#FFFDF7"/>
    <circle cx="${cx + 18}" cy="${cy}" r="5.5" fill="#3D322C"/><circle cx="${cx + 16}" cy="${cy - 2}" r="1.8" fill="#FFFDF7"/>
    <circle cx="${cx - 28}" cy="${cy + 10}" r="6.5" fill="#EE9A82" opacity="0.45"/>
    <circle cx="${cx + 28}" cy="${cy + 10}" r="6.5" fill="#EE9A82" opacity="0.45"/>
    <path d="M${cx - 9} ${cy + 14} C${cx - 2} ${cy + 22} ${cx + 6} ${cy + 22} ${cx + 11} ${cy + 14}" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>`;

  switch (animalId) {
    case 'cow':
      art = `
        <path d="M98 86 C86 64 106 54 114 74 M202 86 C214 64 194 54 186 74" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
        <path d="M84 112 C56 106 54 134 80 134 M216 112 C244 106 246 134 220 134" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
        <path d="M84 128 C78 86 114 72 150 72 C186 72 222 86 216 128 L218 206 C218 232 82 232 82 206 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M90 102 C112 94 126 116 110 134 C96 144 82 132 90 102 Z M184 176 C202 164 218 184 206 208 C190 218 174 202 184 176 Z" fill="#6E5A4F"/>
        <path d="M104 166 C104 146 196 146 196 166 C196 194 104 194 104 166 Z" fill="#F6C8B8" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="132" cy="166" r="4" fill="#3D322C"/><circle cx="168" cy="166" r="4" fill="#3D322C"/>
        ${eyesSmile(150, 128)}`;
      break;
    case 'sheep':
      art = `
        <path d="M74 174 C56 144 74 104 104 102 C114 74 150 68 172 86 C204 78 234 108 222 142 C242 168 222 214 188 214 C168 234 124 234 108 214 C78 214 62 194 74 174 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M104 148 C102 118 124 104 150 104 C176 104 198 118 196 148 C194 180 106 180 104 148 Z" fill="#F2D9BE" stroke="#3D322C" stroke-width="4"/>
        <path d="M118 106 C126 88 152 84 166 96 C178 90 190 102 184 114 C164 118 134 118 118 106 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
        ${eyesSmile(150, 140)}`;
      break;
    case 'duck':
      art = `
        <path d="M84 186 C74 144 108 128 148 130 C196 132 232 152 224 192 C216 226 94 228 84 186 Z" fill="#F4D57A" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M104 122 C104 82 140 68 168 78 C194 88 200 124 180 144 C158 160 104 152 104 122 Z" fill="#F4D57A" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M182 110 C210 106 224 116 218 128 C210 138 184 134 178 126 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M116 172 C142 158 176 164 186 184 C166 202 126 198 116 172 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
        <circle cx="158" cy="108" r="5.5" fill="#3D322C"/><circle cx="156" cy="106" r="1.8" fill="#FFFDF7"/>`;
      break;
    case 'chick':
      art = `
        <path d="M138 78 C144 58 158 60 156 80 M154 80 C166 64 176 74 164 86" fill="none" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 154 C84 102 118 78 150 78 C182 78 216 102 210 154 C204 206 96 206 90 154 Z" fill="#F6DC86" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M84 148 C62 138 62 172 90 174 M216 148 C238 138 238 172 210 174" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M138 150 L162 150 L150 168 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M132 204 L126 228 M168 204 L174 228" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>
        ${eyesSmile(150, 130)}`;
      break;
    case 'pony':
      art = `
        <path d="M104 88 L118 60 L132 88 M168 88 L182 60 L196 88" fill="#D59A62" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
        <path d="M92 140 C88 94 120 76 150 76 C180 76 212 94 208 140 L204 214 C202 232 98 232 96 214 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M126 76 C138 56 172 56 178 86 C166 96 138 98 126 76 Z" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.6"/>
        <path d="M110 172 C110 152 190 152 190 172 C190 202 110 202 110 172 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.6"/>
        ${eyesSmile(150, 134)}`;
      break;
    case 'goat':
      art = `
        <path d="M114 84 C102 58 118 52 128 76 M186 84 C198 58 182 52 172 76" fill="#EADBC7" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
        <path d="M94 140 C88 92 120 76 150 76 C180 76 212 92 206 140 L198 212 C194 228 106 228 102 212 Z" fill="#EFE4D6" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M140 214 L150 236 L160 214 Z" fill="#D5C4B0" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M104 188 L196 188" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
        ${eyesSmile(150, 136)}`;
      break;
    case 'bunny':
      art = `
        <path d="M116 116 C100 56 124 44 138 96 M184 116 C200 56 176 44 162 96" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M118 106 C110 68 124 62 132 94 M182 106 C190 68 176 62 168 94" fill="#F4C7BA"/>
        <path d="M92 166 C86 118 118 96 150 96 C182 96 214 118 208 166 C202 220 98 220 92 166 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <circle cx="150" cy="156" r="5" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/>
        ${eyesSmile(150, 144)}`;
      break;
    default:
      art = `
        <path d="M126 112 C98 72 64 94 94 128 M174 112 C202 72 236 94 206 128" fill="#E6F4FA" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M84 158 C84 112 118 94 150 94 C182 94 216 112 216 158 C216 202 182 218 150 218 C118 218 84 202 84 158 Z" fill="#F4D26B" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M90 144 C126 154 174 154 210 144 M94 176 C128 186 172 186 206 176" fill="none" stroke="#3D322C" stroke-width="11" stroke-linecap="round"/>
        ${eyesSmile(150, 126)}`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="${animalId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F5E8D3"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M150 20 C228 20 280 72 280 150 C280 228 228 280 150 280 C72 280 20 228 20 150 C20 72 72 20 150 20 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Güneşli Çiftlik Sahnesi SVG üreticisi (1280×720).
 * @param {'morning_barn'|'duck_pond'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderFarmSceneSvg(sceneId = 'morning_barn', { uid = 'p19s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'duck_pond') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="duck_pond">
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BCE0EE"/><stop offset="100%" stop-color="#FFFDF7"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="url(#${u}_sky)"/>
        <path d="M0 374 C320 318 680 370 1000 328 C1130 312 1220 336 1280 352 L1280 720 L0 720 Z" fill="#8CC0A4" stroke="#3D322C" stroke-width="4"/>
        <!-- Cozy blue duck pond -->
        <path d="M360 544 C380 460 940 454 1024 548 C1080 618 900 688 680 684 C450 680 340 614 360 544 Z" fill="#7FB8D0" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M460 564 C520 554 580 574 640 564 M760 598 C820 588 880 606 930 594" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
        <!-- Apple tree left -->
        <path d="M174 320 L174 510" stroke="#8C5A3C" stroke-width="28" stroke-linecap="round"/>
        <path d="M72 288 C52 214 126 154 196 184 C256 164 314 224 284 294 C298 352 222 384 168 368 C108 380 58 338 72 288 Z" fill="#73A88C" stroke="#3D322C" stroke-width="4.2"/>
        <circle cx="136" cy="248" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
        <circle cx="218" cy="236" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
        <circle cx="182" cy="306" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="morning_barn">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <circle cx="640" cy="116" r="44" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M0 398 C280 342 620 374 960 346 C1100 334 1200 356 1280 374 L1280 720 L0 720 Z" fill="#92C4A8" stroke="#3D322C" stroke-width="4"/>
      <!-- Cozy red storybook barn left -->
      <path d="M98 334 L244 214 L390 334 L390 494 L98 494 Z" fill="#D96B52" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M84 342 L244 202 L404 342" fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M188 380 L300 380 L300 494 L188 494 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="4"/>
      <path d="M188 380 L300 494 M300 380 L188 494" stroke="#D96B52" stroke-width="5"/>
      <!-- Wooden fence & windmill right -->
      <path d="M1066 254 L1116 254 L1132 454 L1050 454 Z" fill="#E3B37A" stroke="#3D322C" stroke-width="4"/>
      <path d="M1091 254 L1026 184 M1091 254 L1156 184 M1091 254 L1026 324 M1091 254 L1156 324" stroke="#3D322C" stroke-width="8" stroke-linecap="round"/>
      <circle cx="1091" cy="254" r="14" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M410 478 L1260 478 M410 518 L1260 518" stroke="#C98A51" stroke-width="10" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/**
 * 4 Çiftlik Bakım Aracı SVG üreticisi (240×240).
 * @param {'hay_bundle'|'apple_basket'|'soft_brush'|'water_bucket'} propId
 * @param {{ uid?: string }} [options]
 */
export function renderFarmCarePropSvg(propId = 'hay_bundle', { uid = 'p19p' } = {}) {
  const u = `${uid}_${propId}`;
  let art = '';
  if (propId === 'hay_bundle') {
    art = `<path d="M56 96 L184 96 L184 176 L56 176 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M96 96 L96 176 M144 96 L144 176" stroke="#E07A5F" stroke-width="7"/>`;
  } else if (propId === 'apple_basket') {
    art = `<circle cx="94" cy="112" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="144" cy="112" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="120" cy="96" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <path d="M64 126 L176 126 L162 186 L78 186 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>`;
  } else if (propId === 'soft_brush') {
    art = `<path d="M74 114 C74 86 166 86 166 114 C166 138 74 138 74 114 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 134 L156 134 L162 174 L78 174 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
           <path d="M98 138 L96 172 M120 138 L120 172 M142 138 L144 172" stroke="#3D322C" stroke-width="3"/>`;
  } else {
    art = `<path d="M76 96 L164 96 L154 186 L86 186 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M82 96 C82 54 158 54 158 96" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
           <path d="M84 114 C106 106 134 122 156 112" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${propId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_FARM_PACK19 = {
    FARM_ANIMALS_8,
    FARM_SCENES_2,
    FARM_CARE_PROPS_4,
    playFarmAnimalCue,
    renderFarmAnimalSvg,
    renderFarmSceneSvg,
    renderFarmCarePropSvg,
  };
}
