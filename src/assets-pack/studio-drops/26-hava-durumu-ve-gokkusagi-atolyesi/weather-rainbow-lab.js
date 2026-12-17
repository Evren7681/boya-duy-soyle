/**
 * Boya · Duy · Söyle — Studio Drop Paket 26: Gökkuşağı & Hava Durumu Laboratuvarı
 * Dosya: src/assets-pack/studio-drops/26-hava-durumu-ve-gokkusagi-atolyesi/weather-rainbow-lab.js
 *
 * - 6 Gülümseyen Hava Durumu Arkadaşı (240×240 SVG — Güneşli, Bulutlu, Yağmurlu, Gökkuşağı, Karlı, Rüzgârlı)
 * - 6 Renk Karışım Kavanozu (220×220 SVG — Kırmızı, Sarı, Mavi + Turuncu, Yeşil, Mor + canlı renk karıştırma fonksiyonu)
 * - 2 Hava Durumu Aksesuarı (220×220 SVG — Gökkuşağı Şemsiye & Yumuşak Atkı)
 * - 2 adet 16:9 Gökyüzü Gözlem Sahnesi (1280×720 SVG — Gökkuşağı Tepesi & Kar Tanesi Çayırı)
 */

export const WEATHER_FRIENDS_6 = Object.freeze([
  { id: 'sunny', fileName: 'weather-sunny.svg', trName: 'Güneşli', enName: 'Sunny', soundTr: 'Işıl ışıl!', tipTr: 'Sıcacık güneş çiçekleri ve oyun parkını ısıtıyor!', freqHz: 523.25 },
  { id: 'cloudy', fileName: 'weather-fluffy-cloud.svg', trName: 'Bulutlu', enName: 'Cloudy', soundTr: 'Puf puf!', tipTr: 'Pamuk bulutlar gökyüzünde gemi gibi yüzüyor!', freqHz: 392.0 },
  { id: 'rainy', fileName: 'weather-gentle-rain.svg', trName: 'Yağmurlu', enName: 'Rainy', soundTr: 'Şıp şıp!', tipTr: 'Yağmur damlaları ağaçlara su veriyor; şemsiyeler açılsın!', freqHz: 440.0 },
  { id: 'rainbow', fileName: 'weather-rainbow.svg', trName: 'Gökkuşağı', enName: 'Rainbow', soundTr: 'Vuuuv!', tipTr: 'Güneş ile yağmur el ele verince gökkuşağı doğar!', freqHz: 659.25 },
  { id: 'snowy', fileName: 'weather-soft-snow.svg', trName: 'Karlı', enName: 'Snowy', soundTr: 'Lapa lapa!', tipTr: 'Yumuşacık kar taneleri çayırı beyaz battaniyeyle örter!', freqHz: 587.33 },
  { id: 'windy', fileName: 'weather-breezy-wind.svg', trName: 'Rüzgârlı', enName: 'Windy', soundTr: 'Fiuuu!', tipTr: 'Neşeli esinti uçurtmaları gökyüzüne yükseltir!', freqHz: 493.88 },
]);

export const COLOR_JARS_6 = Object.freeze([
  { id: 'red', fileName: 'jar-red.svg', trName: 'Kırmızı', enName: 'Red', hex: '#E07A5F', primary: true, freqHz: 261.63 },
  { id: 'yellow', fileName: 'jar-yellow.svg', trName: 'Sarı', enName: 'Yellow', hex: '#F2CC8F', primary: true, freqHz: 329.63 },
  { id: 'blue', fileName: 'jar-blue.svg', trName: 'Mavi', enName: 'Blue', hex: '#6BA3BE', primary: true, freqHz: 392.0 },
  { id: 'orange', fileName: 'jar-orange.svg', trName: 'Turuncu', enName: 'Orange', hex: '#E39B5A', primary: false, freqHz: 440.0 },
  { id: 'green', fileName: 'jar-green.svg', trName: 'Yeşil', enName: 'Green', hex: '#81B29A', primary: false, freqHz: 493.88 },
  { id: 'purple', fileName: 'jar-purple.svg', trName: 'Mor', enName: 'Purple', hex: '#B8A1D9', primary: false, freqHz: 523.25 },
]);

export const WEATHER_GEAR_2 = Object.freeze([
  { id: 'rainbow_umbrella', fileName: 'gear-rainbow-umbrella.svg', trName: 'Gökkuşağı Şemsiye', enName: 'Rainbow Umbrella', tipTr: 'Yağmurda şıp-şıp şarkısı söylemek için!' },
  { id: 'cozy_scarf', fileName: 'gear-cozy-scarf.svg', trName: 'Yumuşak Atkı', enName: 'Cozy Scarf', tipTr: 'Karlı ve rüzgârlı günlerde sıcacık tutar!' },
]);

export const SKY_SCENES_2 = Object.freeze([
  { id: 'rainbow_hill', fileName: 'sky-rainbow-hill.svg', trName: 'Gökkuşağı Tepesi', enName: 'Rainbow Hill' },
  { id: 'snowy_meadow', fileName: 'sky-snowy-meadow.svg', trName: 'Kar Tanesi Çayırı', enName: 'Snowy Meadow' },
]);

/**
 * İki ana rengi karıştırarak yeni rengi döndürür.
 * @param {'red'|'yellow'|'blue'} c1
 * @param {'red'|'yellow'|'blue'} c2
 */
export function mixPrimaryColors(c1, c2) {
  const pair = [c1, c2].sort().join('+');
  if (pair === 'red+yellow') return { resultId: 'orange', cheerTr: 'Kırmızı + Sarı = Sıcacık Turuncu!' };
  if (pair === 'blue+yellow') return { resultId: 'green', cheerTr: 'Sarı + Mavi = Yaprak Yeşili!' };
  if (pair === 'blue+red') return { resultId: 'purple', cheerTr: 'Kırmızı + Mavi = Masal Moru!' };
  const same = COLOR_JARS_6.find((j) => j.id === c1) || COLOR_JARS_6[0];
  return { resultId: same.id, cheerTr: `İkisi de ${same.trName}! Farklı bir renk ekleyip sihri gör!` };
}

let weatherAudioCtx = null;

/**
 * Hava durumu & renk karışımı melodi tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
export function playWeatherChimeCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!weatherAudioCtx) weatherAudioCtx = new Ctx();
  if (weatherAudioCtx.state === 'suspended') weatherAudioCtx.resume().catch(() => {});

  const now = weatherAudioCtx.currentTime;
  [1, 1.2, 1.5].forEach((m, idx) => {
    const osc = weatherAudioCtx.createOscillator();
    const gain = weatherAudioCtx.createGain();
    const st = now + idx * 0.07;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(weatherAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.3);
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
 * 6 Gülümseyen Hava Durumu Arkadaşı SVG üreticisi (240×240).
 * @param {'sunny'|'cloudy'|'rainy'|'rainbow'|'snowy'|'windy'} weatherId
 * @param {{ uid?: string }} [options]
 */
export function renderWeatherFriendSvg(weatherId = 'sunny', { uid = 'p26w' } = {}) {
  const u = `${uid}_${weatherId}`;
  let art = '';
  if (weatherId === 'sunny') {
    art = `<g stroke="#E39B5A" stroke-width="8" stroke-linecap="round">
             <path d="M120 38 L120 56 M120 184 L120 202 M38 120 L56 120 M184 120 L202 120 M62 62 L76 76 M164 164 L178 178 M178 62 L164 76 M76 164 L62 178"/>
           </g>
           <circle cx="120" cy="120" r="48" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="106" cy="116" r="4.5" fill="#3D322C"/><circle cx="134" cy="116" r="4.5" fill="#3D322C"/>
           <path d="M110 128 C116 136 124 136 130 128" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (weatherId === 'cloudy') {
    art = `<path d="M68 154 C46 154 44 120 66 114 C68 84 106 72 128 92 C148 80 184 96 178 122 C196 128 192 154 170 154 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <circle cx="106" cy="126" r="4.4" fill="#3D322C"/><circle cx="134" cy="126" r="4.4" fill="#3D322C"/>
           <path d="M112 136 C118 142 122 142 128 136" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (weatherId === 'rainy') {
    art = `<path d="M68 130 C48 130 46 98 68 92 C70 64 108 54 128 72 C148 62 182 76 176 100 C194 106 190 130 170 130 Z" fill="#D5E7F0" stroke="#3D322C" stroke-width="4.2"/>
           <g fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6">
             <path d="M88 146 C96 160 96 172 88 176 C80 172 80 160 88 146 Z"/>
             <path d="M120 152 C128 166 128 178 120 182 C112 178 112 166 120 152 Z"/>
             <path d="M152 146 C160 160 160 172 152 176 C144 172 144 160 152 146 Z"/>
           </g>`;
  } else if (weatherId === 'rainbow') {
    art = `<path d="M46 164 C46 96 194 96 194 164" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
           <path d="M62 164 C62 114 178 114 178 164" fill="none" stroke="#F2CC8F" stroke-width="14" stroke-linecap="round"/>
           <path d="M78 164 C78 132 162 132 162 164" fill="none" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
           <path d="M94 164 C94 148 146 148 146 164" fill="none" stroke="#6BA3BE" stroke-width="12" stroke-linecap="round"/>
           <circle cx="52" cy="164" r="18" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
           <circle cx="188" cy="164" r="18" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (weatherId === 'snowy') {
    art = `<g stroke="#6BA3BE" stroke-width="8" stroke-linecap="round">
             <path d="M120 56 L120 184 M56 120 L184 120 M74 74 L166 166 M166 74 L74 166"/>
           </g>
           <circle cx="120" cy="120" r="24" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="112" cy="118" r="3.6" fill="#3D322C"/><circle cx="128" cy="118" r="3.6" fill="#3D322C"/>
           <path d="M114 128 C118 132 122 132 126 128" fill="none" stroke="#3D322C" stroke-width="2.8" stroke-linecap="round"/>`;
  } else {
    art = `<g fill="none" stroke="#6BA3BE" stroke-width="9" stroke-linecap="round">
             <path d="M48 102 L148 102 C172 102 172 72 148 74"/>
             <path d="M44 132 L172 132 C194 132 194 160 168 158"/>
             <path d="M64 162 L132 162"/>
           </g>
           <path d="M168 92 L188 86 L180 104 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${weatherId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Boya Kavanozu SVG üreticisi (220×220).
 * @param {'red'|'yellow'|'blue'|'orange'|'green'|'purple'} colorId
 * @param {{ uid?: string }} [options]
 */
export function renderColorJarSvg(colorId = 'red', { uid = 'p26c' } = {}) {
  const jar = COLOR_JARS_6.find((j) => j.id === colorId) || COLOR_JARS_6[0];
  const u = `${uid}_${jar.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="jar_${jar.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    <rect x="74" y="48" width="72" height="20" rx="8" fill="#D59A62" stroke="#3D322C" stroke-width="3.8"/>
    <path d="M68 68 L152 68 L162 166 C162 178 58 178 58 166 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M64 102 C86 112 134 92 156 102 L160 164 C160 174 60 174 60 164 Z" fill="${jar.hex}" stroke="#3D322C" stroke-width="3.2"/>
    <circle cx="96" cy="136" r="4.2" fill="#3D322C"/><circle cx="124" cy="136" r="4.2" fill="#3D322C"/>
    <path d="M102 148 C108 154 112 154 118 148" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`;
}

/**
 * 2 Hava Durumu Aksesuarı SVG üreticisi (220×220).
 * @param {'rainbow_umbrella'|'cozy_scarf'} gearId
 * @param {{ uid?: string }} [options]
 */
export function renderWeatherGearSvg(gearId = 'rainbow_umbrella', { uid = 'p26g' } = {}) {
  const u = `${uid}_${gearId}`;
  const art =
    gearId === 'rainbow_umbrella'
      ? `<path d="M110 108 L110 164 C110 178 90 178 90 164" fill="none" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
         <path d="M44 114 C50 56 170 56 176 114 C158 104 140 104 128 114 C118 104 102 104 92 114 C80 104 62 104 44 114 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M84 112 C88 64 132 64 136 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>`
      : `<path d="M58 96 C82 118 138 118 162 96 C168 116 156 132 134 134 L144 176 L114 178 L108 136 C82 136 52 120 58 96 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M68 112 L152 112" stroke="#E07A5F" stroke-width="7" stroke-linecap="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Gökyüzü Gözlem Sahnesi SVG üreticisi (1280×720).
 * @param {'rainbow_hill'|'snowy_meadow'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderSkySceneSvg(sceneId = 'rainbow_hill', { uid = 'p26s' } = {}) {
  const isSnow = sceneId === 'snowy_meadow';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isSnow ? '#CFE4F2' : '#BDE3F2'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    ${
      isSnow
        ? '<g fill="#FFFDF7" stroke="#6BA3BE" stroke-width="2.6"><circle cx="240" cy="140" r="12"/><circle cx="460" cy="210" r="9"/><circle cx="720" cy="120" r="13"/><circle cx="960" cy="190" r="10"/><circle cx="1110" cy="120" r="11"/></g>'
        : '<g fill="none" stroke-linecap="round" opacity="0.88"><path d="M220 480 C280 120 1000 120 1060 480" stroke="#E07A5F" stroke-width="26"/><path d="M250 480 C306 154 974 154 1030 480" stroke="#F2CC8F" stroke-width="26"/><path d="M280 480 C332 188 948 188 1000 480" stroke="#81B29A" stroke-width="26"/><path d="M310 480 C358 222 922 222 970 480" stroke="#6BA3BE" stroke-width="24"/></g>'
    }
    <path d="M0 448 C340 380 940 380 1280 448 L1280 720 L0 720 Z" fill="${isSnow ? '#EEF6FA' : '#8DC2A6'}" stroke="#3D322C" stroke-width="4.2"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WEATHER_PACK26 = {
    WEATHER_FRIENDS_6,
    COLOR_JARS_6,
    WEATHER_GEAR_2,
    SKY_SCENES_2,
    mixPrimaryColors,
    playWeatherChimeCue,
    renderWeatherFriendSvg,
    renderColorJarSvg,
    renderWeatherGearSvg,
    renderSkySceneSvg,
  };
}
