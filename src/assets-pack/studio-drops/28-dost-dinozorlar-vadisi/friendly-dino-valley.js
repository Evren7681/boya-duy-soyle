/**
 * Boya · Duy · Söyle — Studio Drop Paket 28: Bobo'nun Dost Dinozorlar Vadisi
 * Dosya: src/assets-pack/studio-drops/28-dost-dinozorlar-vadisi/friendly-dino-valley.js
 *
 * 3–7 yaş için yumuşak, gülümseyen ve korkusuz masal dinozorları:
 * - 6 Gülümseyen Dost Dinozor (240×240 SVG + Web Audio dost canlısı melodi)
 * - 6 Fosil & Yumurta Keşif Öğesi (220×220 SVG)
 * - 2 Dinozor Besleme Öğesi (220×220 SVG)
 * - 2 adet 16:9 Dinozor Vadisi & Fosil Kazı Alanı Sahnesi (1280×720 SVG)
 */

export const FRIENDLY_DINOS_6 = Object.freeze([
  { id: 'bronto', fileName: 'dino-bronto.svg', trName: 'Uzun Boyun Bronto', enName: 'Gentle Bronto', soundTr: 'Huu-huu!', factTr: 'Uzun boynuyla en yüksek dallardaki taze yapraklara uzanır!', favTreat: 'leaf_bunch', freqHz: 261.63 },
  { id: 'trice', fileName: 'dino-trice.svg', trName: 'Üç Boynuz Tiri', enName: 'Friendly Trike', soundTr: 'Tıp-tıp!', factTr: 'Kocaman yaka kalkanıyla arkadaşlarını korur!', favTreat: 'leaf_bunch', freqHz: 293.66 },
  { id: 'stego', fileName: 'dino-stego.svg', trName: 'Yaprak Sırt Stego', enName: 'Sunny Stego', soundTr: 'Mır-mır!', factTr: 'Sırtındaki güneş plakalarıyla ısınmayı çok sever!', favTreat: 'berry_bowl', freqHz: 329.63 },
  { id: 'ptero', fileName: 'dino-ptero.svg', trName: 'Kanatlı Piter', enName: 'Soaring Ptero', soundTr: 'Fiuuu!', factTr: 'Geniş kanatlarıyla bulutların arasında süzülür!', favTreat: 'berry_bowl', freqHz: 392.0 },
  { id: 'ankylo', fileName: 'dino-ankylo.svg', trName: 'Zırhlı Anki', enName: 'Cozy Anky', soundTr: 'Tak-tuk!', factTr: 'Yuvarlak kuyruğuyla ritim tutup oyun oynar!', favTreat: 'leaf_bunch', freqHz: 349.23 },
  { id: 'baby_rex', fileName: 'dino-baby-rex.svg', trName: 'Minik Pıtır', enName: 'Baby Dino', soundTr: 'Pıt-pıt! Hihihi!', factTr: 'Yumurtadan yeni çıktı ve saklambaç oynamaya bayılıyor!', favTreat: 'berry_bowl', freqHz: 523.25 },
]);

export const DINO_FINDS_6 = Object.freeze([
  { id: 'spotted_egg', fileName: 'find-spotted-egg.svg', trName: 'Benekli Yumurta', enName: 'Spotted Egg', funTr: 'Tık-tık! İçinden minik bir gülümseme geliyor!' },
  { id: 'ammonite', fileName: 'find-ammonite.svg', trName: 'Sarmal Fosil', enName: 'Spiral Fossil', funTr: 'Çok eski denizlerden kalma spiral bir deniz kabuğu!' },
  { id: 'fern_leaf', fileName: 'find-fern-leaf.svg', trName: 'Eğrelti Yaprağı', enName: 'Ancient Fern', funTr: 'Dinozorların en sevdiği kıtır yeşil yaprak!' },
  { id: 'footprint', fileName: 'find-footprint.svg', trName: 'Dino Ayak İzi', enName: 'Dino Footprint', funTr: 'Kocaman üç parmaklı iz vadideki yolu gösteriyor!' },
  { id: 'dino_brush', fileName: 'find-dino-brush.svg', trName: 'Fosil Fırçası', enName: 'Fossil Brush', funTr: 'Kumları nazikçe süpürüp gizli fosilleri çıkarır!' },
  { id: 'amber_gem', fileName: 'find-amber-gem.svg', trName: 'Bal Kehribar', enName: 'Golden Amber', funTr: 'Güneş gibi parlayan sıcacık doğal ağaç damlası!' },
]);

export const DINO_TREATS_2 = Object.freeze([
  { id: 'leaf_bunch', fileName: 'treat-leaf-bunch.svg', trName: 'Taze Yaprak Demeti', enName: 'Fresh Leaves', verbTr: 'Yaprak Ver!' },
  { id: 'berry_bowl', fileName: 'treat-berry-bowl.svg', trName: 'Orman Meyvesi', enName: 'Berry Bowl', verbTr: 'Meyve İkram Et!' },
]);

export const DINO_SCENES_2 = Object.freeze([
  { id: 'sunny_valley', fileName: 'dino-sunny-valley.svg', trName: 'Güneşli Dinozor Vadisi', enName: 'Sunny Dino Valley' },
  { id: 'fossil_camp', fileName: 'dino-fossil-camp.svg', trName: 'Fosil Kazı & Keşif Alanı', enName: 'Fossil Discovery Camp' },
]);

let dinoAudioCtx = null;

/**
 * Dost dinozor & fosil keşfi neşeli marimba tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
export function playDinoCheerCue(baseHz = 329.63) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!dinoAudioCtx) dinoAudioCtx = new Ctx();
  if (dinoAudioCtx.state === 'suspended') dinoAudioCtx.resume().catch(() => {});

  const now = dinoAudioCtx.currentTime;
  [1, 1.25, 1.5].forEach((m, idx) => {
    const osc = dinoAudioCtx.createOscillator();
    const gain = dinoAudioCtx.createGain();
    const st = now + idx * 0.08;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
    osc.connect(gain);
    gain.connect(dinoAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.32);
  });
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
 * 6 Gülümseyen Dost Dinozor SVG üreticisi (240×240).
 * @param {'bronto'|'trice'|'stego'|'ptero'|'ankylo'|'baby_rex'} dinoId
 * @param {{ uid?: string }} [options]
 */
export function renderFriendlyDinoSvg(dinoId = 'bronto', { uid = 'p28d' } = {}) {
  const u = `${uid}_${dinoId}`;
  let art = '';
  switch (dinoId) {
    case 'bronto':
      art = `<path d="M160 156 C188 156 202 146 208 134" fill="none" stroke="#81B29A" stroke-width="18" stroke-linecap="round"/>
             <path d="M88 186 L88 148 C70 144 64 118 70 84 C74 58 98 54 114 68 C124 76 118 94 102 98 C100 112 104 126 122 126 C158 126 172 142 172 164 L172 186 L152 186 L152 168 L108 168 L108 186 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="96" cy="76" r="4.2" fill="#3D322C"/>
             <path d="M98 86 C104 92 110 90 114 86" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
             <circle cx="136" cy="146" r="7" fill="#F2CC8F"/><circle cx="154" cy="154" r="5" fill="#F2CC8F"/>`;
      break;
    case 'trice':
      art = `<circle cx="92" cy="108" r="38" fill="#E39B5A" stroke="#3D322C" stroke-width="4"/>
             <path d="M92 134 C110 116 168 116 184 148 L196 158 L178 168 L172 186 L150 186 L150 168 L108 168 L108 186 L88 186 L88 146 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="76" cy="118" r="24" fill="#E39B5A" stroke="#3D322C" stroke-width="4"/>
             <path d="M58 104 L46 90 M68 96 L62 78" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round"/>
             <path d="M58 104 L46 90 M68 96 L62 78" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
             <circle cx="72" cy="114" r="4.2" fill="#3D322C"/>
             <path d="M62 126 C68 132 76 132 82 126" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case 'stego':
      art = `<g fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round">
               <path d="M84 114 L96 86 L108 114 Z"/><path d="M110 108 L124 78 L138 108 Z"/><path d="M138 116 L152 90 L164 118 Z"/>
             </g>
             <path d="M58 146 C62 124 88 110 124 110 C162 110 184 134 198 156 L176 168 L170 186 L148 186 L148 168 L104 168 L104 186 L84 186 L84 162 C68 162 56 156 58 146 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="72" cy="144" r="4" fill="#3D322C"/>
             <path d="M66 154 C72 158 78 158 82 154" fill="none" stroke="#3D322C" stroke-width="2.8" stroke-linecap="round"/>`;
      break;
    case 'ptero':
      art = `<path d="M44 108 C72 74 104 92 120 116 C136 92 168 74 196 108 C170 132 146 136 120 144 C94 136 70 132 44 108 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="120" cy="116" r="22" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
             <path d="M114 124 L126 124 L120 144 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <circle cx="112" cy="112" r="4" fill="#3D322C"/><circle cx="128" cy="112" r="4" fill="#3D322C"/>`;
      break;
    case 'ankylo':
      art = `<path d="M174 148 L198 148" stroke="#3D322C" stroke-width="7" stroke-linecap="round"/>
             <circle cx="200" cy="148" r="12" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M56 156 C58 106 96 94 128 94 C160 94 182 118 182 156 L176 184 L154 184 L154 166 L96 166 L96 184 L74 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="76" cy="138" r="4.2" fill="#3D322C"/>
             <path d="M68 150 C74 156 80 156 86 150" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
             <circle cx="116" cy="122" r="8" fill="#F2CC8F"/><circle cx="144" cy="126" r="8" fill="#F2CC8F"/>`;
      break;
    default:
      art = `<path d="M74 146 C74 102 96 72 122 72 C148 72 164 96 160 124 C174 134 176 164 156 176 L150 190 L132 190 L132 174 L106 174 L106 190 L88 190 L88 174 C76 168 74 156 74 146 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <ellipse cx="120" cy="144" rx="22" ry="26" fill="#F2CC8F"/>
             <circle cx="108" cy="100" r="4.5" fill="#3D322C"/><circle cx="134" cy="100" r="4.5" fill="#3D322C"/>
             <path d="M112 112 C118 120 124 120 130 112" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${dinoId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Fosil & Yumurta Keşif Öğesi SVG üreticisi (220×220).
 * @param {'spotted_egg'|'ammonite'|'fern_leaf'|'footprint'|'dino_brush'|'amber_gem'} findId
 * @param {{ uid?: string }} [options]
 */
export function renderDinoFindSvg(findId = 'spotted_egg', { uid = 'p28f' } = {}) {
  const u = `${uid}_${findId}`;
  let art = '';
  switch (findId) {
    case 'spotted_egg':
      art = `<path d="M110 48 C144 48 162 96 158 134 C154 166 136 176 110 176 C84 176 66 166 62 134 C58 96 76 48 110 48 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="94" cy="104" r="11" fill="#81B29A"/><circle cx="128" cy="126" r="13" fill="#E07A5F"/><circle cx="96" cy="146" r="9" fill="#F2CC8F"/>`;
      break;
    case 'ammonite':
      art = `<circle cx="110" cy="112" r="52" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M110 112 C110 98 128 98 128 112 C128 132 94 134 90 112 C86 82 136 74 146 112" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'fern_leaf':
      art = `<path d="M110 176 L110 56" stroke="#3D322C" stroke-width="4.4" stroke-linecap="round"/>
             <g fill="#81B29A" stroke="#3D322C" stroke-width="3.2">
               <ellipse cx="86" cy="142" rx="22" ry="10"/><ellipse cx="134" cy="142" rx="22" ry="10"/>
               <ellipse cx="88" cy="112" rx="20" ry="9"/><ellipse cx="132" cy="112" rx="20" ry="9"/>
               <ellipse cx="94" cy="84" rx="15" ry="8"/><ellipse cx="126" cy="84" rx="15" ry="8"/>
             </g>`;
      break;
    case 'footprint':
      art = `<ellipse cx="110" cy="134" rx="34" ry="30" fill="#D59A62" stroke="#3D322C" stroke-width="4"/>
             <ellipse cx="76" cy="88" rx="12" ry="20" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
             <ellipse cx="110" cy="76" rx="12" ry="22" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
             <ellipse cx="144" cy="88" rx="12" ry="20" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>`;
      break;
    case 'dino_brush':
      art = `<path d="M62 164 L132 94" stroke="#E07A5F" stroke-width="18" stroke-linecap="round"/>
             <path d="M62 164 L132 94" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
             <path d="M120 82 L144 106 L168 78 L148 58 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>`;
      break;
    default:
      art = `<path d="M110 52 C146 62 162 96 154 134 C146 164 128 176 110 176 C92 176 74 164 66 134 C58 96 74 62 110 52 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2"/>
             <ellipse cx="96" cy="96" rx="10" ry="18" fill="#F2CC8F" opacity="0.8"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${findId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 Dinozor Besleme Öğesi SVG üreticisi (220×220).
 * @param {'leaf_bunch'|'berry_bowl'} treatId
 * @param {{ uid?: string }} [options]
 */
export function renderDinoTreatSvg(treatId = 'leaf_bunch', { uid = 'p28t' } = {}) {
  const u = `${uid}_${treatId}`;
  const art =
    treatId === 'leaf_bunch'
      ? `<path d="M110 168 L110 74" stroke="#3D322C" stroke-width="4.6" stroke-linecap="round"/>
         <path d="M110 74 C146 74 156 122 110 144 C64 122 74 74 110 74 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>`
      : `<path d="M56 116 L164 116 C158 164 138 174 110 174 C82 174 62 164 56 116 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2"/>
         <circle cx="88" cy="108" r="16" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
         <circle cx="116" cy="102" r="16" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.4"/>
         <circle cx="138" cy="110" r="15" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${treatId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Dinozor Vadisi Sahnesi SVG üreticisi (1280×720).
 * @param {'sunny_valley'|'fossil_camp'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderDinoSceneSvg(sceneId = 'sunny_valley', { uid = 'p28s' } = {}) {
  const isCamp = sceneId === 'fossil_camp';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isCamp ? '#F4D8B8' : '#BCE2F0'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <circle cx="1050" cy="128" r="54" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
    <!-- Gentle prehistoric rounded hills -->
    <path d="M0 440 C280 310 600 350 860 410 C1060 350 1180 380 1280 420 L1280 720 L0 720 Z" fill="${isCamp ? '#E3BA8A' : '#8CC0A4'}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M0 510 C420 458 860 472 1280 518 L1280 720 L0 720 Z" fill="${isCamp ? '#F2D8B3' : '#A6D1B5'}" stroke="#3D322C" stroke-width="4"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_DINO_PACK28 = {
    FRIENDLY_DINOS_6,
    DINO_FINDS_6,
    DINO_TREATS_2,
    DINO_SCENES_2,
    playDinoCheerCue,
    renderFriendlyDinoSvg,
    renderDinoFindSvg,
    renderDinoTreatSvg,
    renderDinoSceneSvg,
  };
}
