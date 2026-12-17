/**
 * Boya · Duy · Söyle — Studio Drop Paket 23: Bobo'nun Eğlenceli Şekil, Sayı & Hafıza Oyun Parkı
 * Dosya: src/assets-pack/studio-drops/23-eglenceli-sekil-sayi-zeka-oyunlari/shapes-numbers-play-kit.js
 *
 * - 6 Gülümseyen Şekil Arkadaşı (240×240 SVG — TR/EN şekil eşleştirme oyunu)
 * - 10 Sayılabilir Noktalı Sayı Balonu (1–10 · 220×220 SVG — görsel içi metin olmadan organik nokta grupları + artan nota skalası)
 * - 2 adet 16:9 Oyun Parkı & Ahşap Yapboz Masası Sahnesi (1280×720 SVG)
 */

export const SHAPE_FRIENDS_6 = Object.freeze([
  { id: 'circle', fileName: 'shape-circle.svg', trName: 'Daire', enName: 'Circle', color: '#E07A5F', clueTr: 'Güneş ve tekerlek gibi yuvarlacık!' },
  { id: 'square', fileName: 'shape-square.svg', trName: 'Kare', enName: 'Square', color: '#6BA3BE', clueTr: 'Dört kenarı da eşit, pencere gibi!' },
  { id: 'triangle', fileName: 'shape-triangle.svg', trName: 'Üçgen', enName: 'Triangle', color: '#81B29A', clueTr: 'Çatı ve parti şapkası gibi üç köşeli!' },
  { id: 'star', fileName: 'shape-star.svg', trName: 'Yıldız', enName: 'Star', color: '#F2CC8F', clueTr: 'Gece gökyüzünde pırıl pırıl parlar!' },
  { id: 'heart', fileName: 'shape-heart.svg', trName: 'Kalp', enName: 'Heart', color: '#E07A5F', clueTr: 'Sevgi ve sarılma şeklimiz!' },
  { id: 'crescent', fileName: 'shape-crescent.svg', trName: 'Hilal', enName: 'Crescent', color: '#B8A1D9', clueTr: 'Gülümseyen Ay Dede gibi kıvrımlı!' },
]);

export const NUMBER_BALLOONS_10 = Object.freeze([
  { n: 1, fileName: 'num-01.svg', trName: 'Bir', enName: 'One', color: '#E07A5F', freqHz: 261.63 },
  { n: 2, fileName: 'num-02.svg', trName: 'İki', enName: 'Two', color: '#F2CC8F', freqHz: 293.66 },
  { n: 3, fileName: 'num-03.svg', trName: 'Üç', enName: 'Three', color: '#81B29A', freqHz: 329.63 },
  { n: 4, fileName: 'num-04.svg', trName: 'Dört', enName: 'Four', color: '#6BA3BE', freqHz: 349.23 },
  { n: 5, fileName: 'num-05.svg', trName: 'Beş', enName: 'Five', color: '#B8A1D9', freqHz: 392.0 },
  { n: 6, fileName: 'num-06.svg', trName: 'Altı', enName: 'Six', color: '#E07A5F', freqHz: 440.0 },
  { n: 7, fileName: 'num-07.svg', trName: 'Yedi', enName: 'Seven', color: '#F2CC8F', freqHz: 493.88 },
  { n: 8, fileName: 'num-08.svg', trName: 'Sekiz', enName: 'Eight', color: '#81B29A', freqHz: 523.25 },
  { n: 9, fileName: 'num-09.svg', trName: 'Dokuz', enName: 'Nine', color: '#6BA3BE', freqHz: 587.33 },
  { n: 10, fileName: 'num-10.svg', trName: 'On', enName: 'Ten', color: '#B8A1D9', freqHz: 659.25 },
]);

export const PLAY_SCENES_2 = Object.freeze([
  { id: 'treehouse_park', fileName: 'play-treehouse-park.svg', trName: 'Ağaç Evli Oyun Parkı', enName: 'Treehouse Play Park' },
  { id: 'wooden_puzzle', fileName: 'play-wooden-puzzle.svg', trName: 'Ahşap Şekil & Sayı Masası', enName: 'Wooden Puzzle Table' },
]);

let playAudioCtx = null;

/**
 * Sayı balonlarına veya şekillere dokununca tatlı ksilofon notası çalar.
 * @param {number} [freqHz]
 */
export function playCountNote(freqHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!playAudioCtx) playAudioCtx = new Ctx();
  if (playAudioCtx.state === 'suspended') playAudioCtx.resume().catch(() => {});

  const now = playAudioCtx.currentTime;
  const osc = playAudioCtx.createOscillator();
  const gain = playAudioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freqHz, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
  osc.connect(gain);
  gain.connect(playAudioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.36);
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
 * 6 Gülümseyen Şekil Arkadaşı SVG üreticisi (240×240).
 * @param {'circle'|'square'|'triangle'|'star'|'heart'|'crescent'} shapeId
 * @param {{ uid?: string }} [options]
 */
export function renderShapeFriendSvg(shapeId = 'circle', { uid = 'p23s' } = {}) {
  const u = `${uid}_${shapeId}`;
  const face = (cy = 122) => `
    <circle cx="106" cy="${cy}" r="4.6" fill="#3D322C"/><circle cx="134" cy="${cy}" r="4.6" fill="#3D322C"/>
    <path d="M112 ${cy + 12} C118 ${cy + 20} 124 ${cy + 20} 130 ${cy + 12}" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  let body = '';
  if (shapeId === 'circle') {
    body = `<circle cx="120" cy="120" r="68" fill="#E07A5F" stroke="#3D322C" stroke-width="4.4"/>${face(118)}`;
  } else if (shapeId === 'square') {
    body = `<rect x="56" y="56" width="128" height="128" rx="22" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.4"/>${face(118)}`;
  } else if (shapeId === 'triangle') {
    body = `<path d="M120 46 L192 178 C196 186 190 192 182 192 L58 192 C50 192 44 186 48 178 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>${face(144)}`;
  } else if (shapeId === 'star') {
    body = `<path d="M120 40 L142 94 L198 100 L156 138 L168 194 L120 164 L72 194 L84 138 L42 100 L98 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>${face(122)}`;
  } else if (shapeId === 'heart') {
    body = `<path d="M120 190 C70 156 46 120 56 88 C66 56 102 58 120 84 C138 58 174 56 184 88 C194 120 170 156 120 190 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>${face(118)}`;
  } else {
    body = `<path d="M148 52 C98 56 64 96 68 138 C72 178 118 202 166 182 C132 178 112 152 114 118 C116 86 130 66 148 52 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
            <circle cx="92" cy="122" r="4.4" fill="#3D322C"/><path d="M88 136 C94 142 102 142 106 136" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${shapeId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 16 C184 16 224 56 224 120 C224 184 184 224 120 224 C56 224 16 184 16 120 C16 56 56 16 120 16 Z" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${body}
  </g>
</svg>`;
}

/**
 * 1–10 Sayılabilir Noktalı Balon SVG üreticisi (220×220 — görsel içi metin olmadan saf sayma noktaları).
 * @param {number} n
 * @param {{ uid?: string }} [options]
 */
export function renderNumberBalloonSvg(n = 1, { uid = 'p23n' } = {}) {
  const item = NUMBER_BALLOONS_10.find((x) => x.n === n) || NUMBER_BALLOONS_10[0];
  const u = `${uid}_${item.n}`;
  const cols = item.n <= 3 ? item.n : item.n <= 6 ? 3 : item.n <= 8 ? 4 : 5;
  const rows = Math.ceil(item.n / cols);
  let dots = '';
  for (let i = 0; i < item.n; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const itemsInRow = r === rows - 1 ? item.n - r * cols : cols;
    const cx = 110 + (c - (itemsInRow - 1) / 2) * 22;
    const cy = 96 + (r - (rows - 1) / 2) * 24;
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="count_${item.n}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M110 172 C106 188 118 196 110 212" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M110 26 C160 26 186 60 184 102 C182 142 146 168 110 172 C74 168 38 142 36 102 C34 60 60 26 110 26 Z" fill="${item.color}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M102 170 L118 170 L114 180 L106 180 Z" fill="${item.color}" stroke="#3D322C" stroke-width="3"/>
    ${dots}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Oyun Parkı & Ahşap Yapboz Masası Sahnesi SVG üreticisi (1280×720).
 * @param {'treehouse_park'|'wooden_puzzle'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderPlaySceneSvg(sceneId = 'treehouse_park', { uid = 'p23p' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'wooden_puzzle') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="wooden_puzzle">
      <defs>${paperFilter(u)}</defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="#FFF8EC"/>
        <rect x="64" y="64" width="1152" height="592" rx="44" fill="#E6BE8A" stroke="#3D322C" stroke-width="5"/>
        <rect x="104" y="104" width="1072" height="512" rx="30" fill="#F5DFC0" stroke="#3D322C" stroke-width="3.6"/>
        <!-- Subtle recessed puzzle cutouts -->
        <circle cx="290" cy="360" r="88" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
        <rect x="552" y="272" width="176" height="176" rx="28" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
        <path d="M990 272 L1076 446 L904 446 Z" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="treehouse_park">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <path d="M0 440 C320 384 960 384 1280 440 L1280 720 L0 720 Z" fill="#8CC0A4" stroke="#3D322C" stroke-width="4.2"/>
      <!-- Cozy treehouse left -->
      <path d="M230 270 L230 560" stroke="#8C5A3C" stroke-width="46" stroke-linecap="round"/>
      <path d="M110 218 L230 130 L350 218 L350 326 L110 326 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
      <circle cx="230" cy="248" r="30" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
      <!-- Rainbow slide right -->
      <path d="M840 310 C910 310 950 480 1120 536" fill="none" stroke="#E07A5F" stroke-width="28" stroke-linecap="round"/>
      <path d="M840 310 C910 310 950 480 1120 536" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
      <path d="M812 308 L812 536 M864 308 L864 536" stroke="#C98A51" stroke-width="10" stroke-linecap="round"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PLAY_PARK_PACK23 = {
    SHAPE_FRIENDS_6,
    NUMBER_BALLOONS_10,
    PLAY_SCENES_2,
    playCountNote,
    renderShapeFriendSvg,
    renderNumberBalloonSvg,
    renderPlaySceneSvg,
  };
}
