/**
 * Boya · Duy · Söyle — Studio Drop Paket 25: Bobo'nun Doğa Kampı & Yıldızlı Çadırı
 * Dosya: src/assets-pack/studio-drops/25-doga-kampi-ve-orman-kesfi/nature-camp-kit.js
 *
 * 3–7 yaş için doğa sevgisi ve orman keşfi paketi:
 * - 8 Etkileşimli Kamp & Doğa Aracı (240×240 SVG + Web Audio doğa/marimba tınısı)
 * - 6 Orman Keşif Hazinesi (220×220 SVG — kozalak, palamut, uğur böceği, mantar, tüy, çınar yaprağı)
 * - 2 adet 16:9 Doğa Kampı Sahnesi (Güneşli Çamlık Kampı & Yıldızlı Kamp Ateşi)
 */

export const CAMP_GEAR_8 = Object.freeze([
  { id: 'tent', fileName: 'camp-tent.svg', trName: 'Üçgen Çadır', enName: 'Cozy Tent', actionTr: 'Çadır Kur!', cheerTr: 'Tık-tık! Yumuşacık orman çadırımız hazır!', motion: 'clap_dance', freqHz: 392.0 },
  { id: 'lantern', fileName: 'camp-lantern.svg', trName: 'Kamp Feneri', enName: 'Camp Lantern', actionTr: 'Feneri Yak!', cheerTr: 'Sıcacık altın ışık çadırın önünü aydınlattı!', motion: 'curious_lean', freqHz: 440.0 },
  { id: 'binoculars', fileName: 'camp-binoculars.svg', trName: 'Ahşap Dürbün', enName: 'Binoculars', actionTr: 'Kuşları Gözle!', cheerTr: 'Bak! Çam dalında mavi bir serçe şarkı söylüyor!', motion: 'curious_lean', freqHz: 523.25 },
  { id: 'compass', fileName: 'camp-compass.svg', trName: 'Doğa Pusulası', enName: 'Nature Compass', actionTr: 'Yönünü Bul!', cheerTr: 'İbre kuzeyi gösteriyor, macera patikası burası!', motion: 'tool_action', freqHz: 587.33 },
  { id: 'campfire', fileName: 'camp-campfire.svg', trName: 'Kamp Ateşi', enName: 'Campfire', actionTr: 'Marshmallow Kızart!', cheerTr: 'Çıtır çıtır ateş! Pamuk gibi sıcak marshmallow hazır!', motion: 'joy_bounce', freqHz: 329.63 },
  { id: 'magnifying_glass', fileName: 'camp-magnifying-glass.svg', trName: 'Kâşif Büyüteci', enName: 'Explorer Glass', actionTr: 'Yaprağı İncele!', cheerTr: 'Vay canına! Yaprağın üstünde minik bir uğur böceği var!', motion: 'curious_lean', freqHz: 659.25 },
  { id: 'backpack', fileName: 'camp-backpack.svg', trName: 'Kâşif Çantası', enName: 'Explorer Pack', actionTr: 'Çantanı Hazırla!', cheerTr: 'Matara, harita ve elma tamam; yürüyüşe hazırız!', motion: 'joy_bounce', freqHz: 493.88 },
  { id: 'firefly_jar', fileName: 'camp-firefly-jar.svg', trName: 'Ateşböceği Feneri', enName: 'Firefly Glow', actionTr: 'Özgür Bırak!', cheerTr: 'Pır-pır! Ateşböceklerine teşekkür edip gökyüzüne uğurladık!', motion: 'warm_hug', freqHz: 783.99 },
]);

export const WOODLAND_FINDS_6 = Object.freeze([
  { id: 'pinecone', fileName: 'find-pinecone.svg', trName: 'Çam Kozalağı', enName: 'Pinecone', factTr: 'Sincapların en sevdiği orman hazinesi!' },
  { id: 'acorn', fileName: 'find-acorn.svg', trName: 'Meşe Palamudu', enName: 'Acorn', factTr: 'Şapkalı minik tohumdan dev meşe ağacı büyür!' },
  { id: 'ladybug', fileName: 'find-ladybug.svg', trName: 'Uğur Böceği', enName: 'Ladybug', factTr: 'Benekli kanatlarıyla bahçedeki çiçekleri korur!' },
  { id: 'mushroom', fileName: 'find-mushroom.svg', trName: 'Benekli Mantar', enName: 'Forest Mushroom', factTr: 'Yağmurdan sonra yosunların yanında şemsiye gibi açar!' },
  { id: 'feather', fileName: 'find-feather.svg', trName: 'Mavi Kuş Tüyü', enName: 'Bluebird Feather', factTr: 'Rüzgârda tüy gibi hafifçe süzülür!' },
  { id: 'maple_leaf', fileName: 'find-maple-leaf.svg', trName: 'Altın Yaprak', enName: 'Maple Leaf', factTr: 'Sonbahar esintisinde dans ederek toprağa iner!' },
]);

export const CAMP_SCENES_2 = Object.freeze([
  { id: 'pine_clearing', fileName: 'camp-pine-clearing.svg', trName: 'Güneşli Çamlık Kampı', enName: 'Sunny Pine Clearing' },
  { id: 'starlight_fire', fileName: 'camp-starlight-fire.svg', trName: 'Yıldızlı Kamp Ateşi', enName: 'Starry Campfire Night' },
]);

let campAudioCtx = null;

/**
 * Kamp aracı veya orman keşfi tınısı çalar (Web Audio API).
 * @param {number} [baseHz]
 */
export function playCampNatureCue(baseHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!campAudioCtx) campAudioCtx = new Ctx();
  if (campAudioCtx.state === 'suspended') campAudioCtx.resume().catch(() => {});

  const now = campAudioCtx.currentTime;
  [1, 1.25].forEach((m, idx) => {
    const osc = campAudioCtx.createOscillator();
    const gain = campAudioCtx.createGain();
    const st = now + idx * 0.09;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
    osc.connect(gain);
    gain.connect(campAudioCtx.destination);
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
 * 8 Kamp & Doğa Aracı SVG üreticisi (240×240).
 * @param {'tent'|'lantern'|'binoculars'|'compass'|'campfire'|'magnifying_glass'|'backpack'|'firefly_jar'} gearId
 * @param {{ uid?: string }} [options]
 */
export function renderCampGearSvg(gearId = 'tent', { uid = 'p25g' } = {}) {
  const u = `${uid}_${gearId}`;
  let art = '';
  switch (gearId) {
    case 'tent':
      art = `<path d="M120 56 L194 182 L46 182 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M120 96 L152 182 L88 182 Z" fill="#FFF8EC" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
             <path d="M120 56 L120 182" stroke="#3D322C" stroke-width="3"/>
             <path d="M120 42 L144 50 L120 60 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6" stroke-linejoin="round"/>`;
      break;
    case 'lantern':
      art = `<path d="M92 64 C92 42 148 42 148 64" fill="none" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
             <rect x="86" y="64" width="68" height="16" rx="6" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M90 80 L150 80 L158 164 L82 164 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <circle cx="120" cy="122" r="22" fill="#FFFDF7" opacity="0.88"/>
             <rect x="78" y="164" width="84" height="20" rx="8" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>`;
      break;
    case 'binoculars':
      art = `<rect x="58" y="76" width="48" height="94" rx="18" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="134" y="76" width="48" height="94" rx="18" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="98" y="104" width="44" height="26" rx="8" fill="#E39B5A" stroke="#3D322C" stroke-width="3.8"/>
             <circle cx="82" cy="148" r="18" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.4"/>
             <circle cx="158" cy="148" r="18" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.4"/>`;
      break;
    case 'compass':
      art = `<circle cx="120" cy="124" r="64" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="120" cy="124" r="48" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>
             <path d="M120 82 L134 124 L120 166 L106 124 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
             <path d="M120 124 L134 124 L120 166 L106 124 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
             <circle cx="120" cy="124" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>`;
      break;
    case 'campfire':
      art = `<path d="M62 174 L178 148 M62 148 L178 174" stroke="#8C5A3C" stroke-width="16" stroke-linecap="round"/>
             <path d="M62 174 L178 148 M62 148 L178 174" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
             <path d="M120 56 C154 92 162 132 148 156 C136 168 104 168 92 156 C78 132 86 92 120 56 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M120 94 C138 114 140 138 132 152 C124 158 116 158 108 152 C100 138 102 114 120 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>`;
      break;
    case 'magnifying_glass':
      art = `<path d="M148 148 L188 188" stroke="#8C5A3C" stroke-width="18" stroke-linecap="round"/>
             <path d="M148 148 L188 188" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
             <circle cx="108" cy="108" r="52" fill="#EBF7FC" stroke="#E07A5F" stroke-width="10"/>
             <circle cx="108" cy="108" r="56" fill="none" stroke="#3D322C" stroke-width="4"/>
             <circle cx="108" cy="108" r="46" fill="none" stroke="#3D322C" stroke-width="3"/>
             <path d="M84 92 C92 78 112 74 126 82" fill="none" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/>`;
      break;
    case 'backpack':
      art = `<path d="M96 64 C96 44 144 44 144 64" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
             <rect x="66" y="64" width="108" height="122" rx="34" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M66 112 C96 128 144 128 174 112 L174 92 C174 74 158 64 140 64 L100 64 C82 64 66 74 66 92 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
             <rect x="86" y="136" width="68" height="36" rx="12" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>`;
      break;
    default:
      art = `<rect x="88" y="62" width="64" height="18" rx="6" fill="#D59A62" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M82 80 L158 80 C170 86 172 172 158 186 L82 186 C68 172 70 86 82 80 Z" fill="#EBF7FC" stroke="#3D322C" stroke-width="4"/>
             <circle cx="104" cy="120" r="10" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="138" cy="144" r="9" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="122" cy="100" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.4"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Orman Keşif Hazinesi SVG üreticisi (220×220).
 * @param {'pinecone'|'acorn'|'ladybug'|'mushroom'|'feather'|'maple_leaf'} findId
 * @param {{ uid?: string }} [options]
 */
export function renderWoodlandFindSvg(findId = 'pinecone', { uid = 'p25f' } = {}) {
  const u = `${uid}_${findId}`;
  let art = '';
  switch (findId) {
    case 'pinecone':
      art = `<ellipse cx="110" cy="116" rx="44" ry="58" fill="#A67452" stroke="#3D322C" stroke-width="4"/>
             <path d="M74 96 C98 110 122 110 146 96 M70 122 C96 138 124 138 150 122 M80 148 C100 160 120 160 140 148" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    case 'acorn':
      art = `<path d="M110 46 L110 66" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>
             <path d="M72 96 L148 96 C150 144 128 168 110 174 C92 168 70 144 72 96 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4"/>
             <path d="M62 96 C62 66 158 66 158 96 Z" fill="#8C5A3C" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>`;
      break;
    case 'ladybug':
      art = `<circle cx="110" cy="74" r="24" fill="#3D322C"/>
             <circle cx="110" cy="122" r="48" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M110 74 L110 170" stroke="#3D322C" stroke-width="4"/>
             <circle cx="88" cy="108" r="8" fill="#3D322C"/><circle cx="132" cy="108" r="8" fill="#3D322C"/>
             <circle cx="92" cy="142" r="7" fill="#3D322C"/><circle cx="128" cy="142" r="7" fill="#3D322C"/>`;
      break;
    case 'mushroom':
      art = `<path d="M90 116 L130 116 L136 172 C136 178 84 178 84 172 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
             <path d="M48 118 C50 62 170 62 172 118 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="88" cy="92" r="9" fill="#FFFDF7"/><circle cx="128" cy="86" r="10" fill="#FFFDF7"/><circle cx="112" cy="106" r="7" fill="#FFFDF7"/>`;
      break;
    case 'feather':
      art = `<path d="M66 164 C78 102 126 62 162 54 C156 96 128 140 76 160 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M58 174 C92 134 128 96 156 60" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>`;
      break;
    default:
      art = `<path d="M110 46 L124 84 L162 76 L142 112 L166 136 L126 140 L110 164 L94 140 L54 136 L78 112 L58 76 L96 84 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M110 148 L110 182" stroke="#3D322C" stroke-width="4.4" stroke-linecap="round"/>`;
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
 * 2 adet 16:9 Doğa Kampı Sahnesi SVG üreticisi (1280×720).
 * @param {'pine_clearing'|'starlight_fire'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderCampSceneSvg(sceneId = 'pine_clearing', { uid = 'p25s' } = {}) {
  const isNight = sceneId === 'starlight_fire';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isNight ? '#5C5B8B' : '#BBE0EE'}"/>
      <stop offset="100%" stop-color="${isNight ? '#9C8CC0' : '#FFFDF7'}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    ${
      isNight
        ? '<circle cx="1020" cy="130" r="44" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/><circle cx="260" cy="110" r="6" fill="#FFFDF7"/><circle cx="540" cy="90" r="5" fill="#FFFDF7"/><circle cx="780" cy="136" r="6" fill="#F2CC8F"/>'
        : '<circle cx="1040" cy="124" r="52" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>'
    }
    <!-- Distant rolling pines -->
    <path d="M0 420 C340 350 940 350 1280 420 L1280 720 L0 720 Z" fill="${isNight ? '#5C8572' : '#81B29A'}" stroke="#3D322C" stroke-width="4.2"/>
    <g fill="${isNight ? '#446A5A' : '#65967E'}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round">
      <path d="M160 200 L240 390 L80 390 Z"/>
      <path d="M310 240 L376 394 L244 394 Z"/>
      <path d="M1080 210 L1164 404 L996 404 Z"/>
    </g>
    <!-- Cozy meadow foreground -->
    <path d="M0 500 C420 462 860 462 1280 500 L1280 720 L0 720 Z" fill="${isNight ? '#6E9A84' : '#A4CFAF'}" stroke="#3D322C" stroke-width="4"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CAMP_PACK25 = {
    CAMP_GEAR_8,
    WOODLAND_FINDS_6,
    CAMP_SCENES_2,
    playCampNatureCue,
    renderCampGearSvg,
    renderWoodlandFindSvg,
    renderCampSceneSvg,
  };
}
