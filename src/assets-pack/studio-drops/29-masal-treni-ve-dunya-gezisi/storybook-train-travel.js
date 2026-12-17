/**
 * Boya · Duy · Söyle — Studio Drop Paket 29: Bobo'nun Renkli Masal Treni & Ulaşım Dünyası
 * Dosya: src/assets-pack/studio-drops/29-masal-treni-ve-dunya-gezisi/storybook-train-travel.js
 *
 * - 6 Birleştirilebilir Masal Treni Vagonu (260×200 SVG — Lokomotif, Dostlar, Müzik, Bahçe, Piknik, Yıldızlı Son Vagon)
 * - 6 Gökyüzü & Deniz Gezi Aracı (240×240 SVG — Balon, Yelkenli, Bisiklet, Uçak, Scooter, Teleferik)
 * - 2 İstasyon Öğesi (220×220 SVG — Altın Bilet & İstasyon Zili)
 * - 2 adet 16:9 Taş Köprülü Demiryolu & Güneşli Liman Sahnesi (1280×720 SVG)
 */

export const TRAIN_CARS_6 = Object.freeze([
  { id: 'engine', fileName: 'train-engine.svg', trName: 'Buharlı Lokomotif', enName: 'Steam Engine', color: '#E07A5F', cheerTr: 'Çuf-çuf! Masal treni istasyondan yola çıkıyor!' },
  { id: 'passenger', fileName: 'train-passenger.svg', trName: 'Dostlar Vagonu', enName: 'Friends Car', color: '#6BA3BE', cheerTr: 'Bütün dostlar pencerelerden el sallıyor!' },
  { id: 'music', fileName: 'train-music.svg', trName: 'Müzik Vagonu', enName: 'Music Car', color: '#B8A1D9', cheerTr: 'Tıkır-tıkır raylarda neşeli şarkılar çalıyor!' },
  { id: 'garden', fileName: 'train-garden.svg', trName: 'Çiçek Vagonu', enName: 'Garden Car', color: '#81B29A', cheerTr: 'Papatyalar ve mis kokulu yapraklar yolculukta!' },
  { id: 'picnic', fileName: 'train-picnic.svg', trName: 'Piknik Vagonu', enName: 'Picnic Car', color: '#F2CC8F', cheerTr: 'Yol boyunca taze meyveler ve kurabiyeler hazır!' },
  { id: 'caboose', fileName: 'train-caboose.svg', trName: 'Yıldızlı Son Vagon', enName: 'Starry Caboose', color: '#E39B5A', cheerTr: 'Fenerli son vagon tüm trene yıldız ışığı saçıyor!' },
]);

export const TRAVEL_VEHICLES_6 = Object.freeze([
  { id: 'hot_air_balloon', fileName: 'travel-hot-air-balloon.svg', trName: 'Gökkuşağı Balonu', enName: 'Hot Air Balloon', soundTr: 'Fııış!', tipTr: 'Sıcak havayla pamuk bulutlara yükselir!' },
  { id: 'sailboat', fileName: 'travel-sailboat.svg', trName: 'Beyaz Yelkenli', enName: 'Sailboat', soundTr: 'Şıp-şap!', tipTr: 'Rüzgâr yelkeni doldurur, denizde süzülür!' },
  { id: 'bicycle', fileName: 'travel-bicycle.svg', trName: 'Sepetli Bisiklet', enName: 'Bicycle', soundTr: 'Zırr-zırr!', tipTr: 'Pedalları çevirince park yollarında uçar gibi gider!' },
  { id: 'wooden_plane', fileName: 'travel-wooden-plane.svg', trName: 'Masal Uçağı', enName: 'Story Plane', soundTr: 'Vııın!', tipTr: 'Pervanesi dönüp gökyüzünde neşeyle süzülür!' },
  { id: 'scooter', fileName: 'travel-scooter.svg', trName: 'Renkli Scooter', enName: 'Scooter', soundTr: 'Vuuuş!', tipTr: 'Kaskımızı takıp bahçe patikasında kayarız!' },
  { id: 'cable_car', fileName: 'travel-cable-car.svg', trName: 'Dağ Teleferiği', enName: 'Cable Car', soundTr: 'Tık-tık!', tipTr: 'Çam ağaçlarının üstünden dağ tepesine çıkar!' },
]);

export const STATION_PROPS_2 = Object.freeze([
  { id: 'golden_ticket', fileName: 'prop-golden-ticket.svg', trName: 'Altın Masal Bileti', enName: 'Golden Ticket', actionTr: 'Bileti Onayla!' },
  { id: 'station_bell', fileName: 'prop-station-bell.svg', trName: 'İstasyon Zili', enName: 'Station Bell', actionTr: 'Zili Çal!' },
]);

export const TRAVEL_SCENES_2 = Object.freeze([
  { id: 'bridge_meadow', fileName: 'travel-bridge-meadow.svg', trName: 'Taş Köprülü Demiryolu', enName: 'Stone Bridge Railway' },
  { id: 'harbor_station', fileName: 'travel-harbor-station.svg', trName: 'Güneşli Liman & İstasyon', enName: 'Sunny Harbor Station' },
]);

let trainAudioCtx = null;

/**
 * Tren düdüğü veya istasyon zili tınısı (Web Audio API).
 * @param {'whistle'|'bell'} [kind]
 */
export function playTrainWhistleCue(kind = 'whistle') {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!trainAudioCtx) trainAudioCtx = new Ctx();
  if (trainAudioCtx.state === 'suspended') trainAudioCtx.resume().catch(() => {});

  const now = trainAudioCtx.currentTime;
  const notes = kind === 'bell' ? [880, 1174.66] : [392.0, 493.88, 392.0];
  notes.forEach((hz, idx) => {
    const osc = trainAudioCtx.createOscillator();
    const gain = trainAudioCtx.createGain();
    const st = now + idx * 0.14;
    osc.type = kind === 'bell' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(hz, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.34);
    osc.connect(gain);
    gain.connect(trainAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.36);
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
 * 6 Birleştirilebilir Masal Treni Vagonu SVG üreticisi (260×200).
 * @param {'engine'|'passenger'|'music'|'garden'|'picnic'|'caboose'} carId
 * @param {{ uid?: string }} [options]
 */
export function renderTrainCarSvg(carId = 'engine', { uid = 'p29t' } = {}) {
  const car = TRAIN_CARS_6.find((c) => c.id === carId) || TRAIN_CARS_6[0];
  const u = `${uid}_${car.id}`;
  const wheels = `<circle cx="76" cy="158" r="22" fill="#3D322C"/><circle cx="76" cy="158" r="10" fill="#F2CC8F"/>
                  <circle cx="184" cy="158" r="22" fill="#3D322C"/><circle cx="184" cy="158" r="10" fill="#F2CC8F"/>`;
  let body = '';
  if (carId === 'engine') {
    body = `<circle cx="70" cy="40" r="14" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/><circle cx="94" cy="28" r="10" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.6"/>
            <rect x="62" y="54" width="24" height="42" rx="6" fill="#3D322C"/>
            <rect x="40" y="90" width="110" height="60" rx="14" fill="${car.color}" stroke="#3D322C" stroke-width="4.2"/>
            <rect x="132" y="56" width="84" height="94" rx="14" fill="${car.color}" stroke="#3D322C" stroke-width="4.2"/>
            <rect x="148" y="74" width="52" height="38" rx="10" fill="#EBF7FC" stroke="#3D322C" stroke-width="3.4"/>`;
  } else {
    body = `<rect x="34" y="64" width="192" height="86" rx="18" fill="${car.color}" stroke="#3D322C" stroke-width="4.2"/>
            <rect x="54" y="82" width="60" height="38" rx="10" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
            <rect x="146" y="82" width="60" height="38" rx="10" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
            <path d="M20 132 L34 132 M226 132 L240 132" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 200" width="260" height="200" role="img" aria-label="train_${car.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    ${body}
    ${wheels}
  </g>
</svg>`;
}

/**
 * 6 Gökyüzü & Deniz Gezi Aracı SVG üreticisi (240×240).
 * @param {'hot_air_balloon'|'sailboat'|'bicycle'|'wooden_plane'|'scooter'|'cable_car'} vehicleId
 * @param {{ uid?: string }} [options]
 */
export function renderTravelVehicleSvg(vehicleId = 'hot_air_balloon', { uid = 'p29v' } = {}) {
  const u = `${uid}_${vehicleId}`;
  let art = '';
  switch (vehicleId) {
    case 'hot_air_balloon':
      art = `<path d="M120 38 C164 38 184 74 176 112 C170 138 144 152 138 162 L102 162 C96 152 70 138 64 112 C56 74 76 38 120 38 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M120 38 C140 62 142 126 132 162 L108 162 C98 126 100 62 120 38 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
             <path d="M104 162 L106 178 M136 162 L134 178" stroke="#3D322C" stroke-width="3.2"/>
             <rect x="98" y="176" width="44" height="26" rx="8" fill="#D59A62" stroke="#3D322C" stroke-width="3.8"/>`;
      break;
    case 'sailboat':
      art = `<path d="M120 48 L120 144" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/>
             <path d="M120 52 L176 134 L120 134 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M116 66 L72 134 L116 134 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
             <path d="M54 144 L186 144 L166 180 L74 180 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>`;
      break;
    case 'bicycle':
      art = `<circle cx="76" cy="154" r="30" fill="none" stroke="#3D322C" stroke-width="6"/>
             <circle cx="164" cy="154" r="30" fill="none" stroke="#3D322C" stroke-width="6"/>
             <path d="M76 154 L114 112 L152 112 L164 154 M114 112 L120 154 L76 154 M144 90 L166 90" fill="none" stroke="#E07A5F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
             <rect x="156" y="96" width="28" height="24" rx="6" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>`;
      break;
    case 'wooden_plane':
      art = `<path d="M52 126 C72 104 148 100 184 118 C194 124 190 144 176 146 L72 146 L52 114 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <rect x="96" y="88" width="54" height="18" rx="8" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M190 104 L190 156" stroke="#F2CC8F" stroke-width="8" stroke-linecap="round"/>
             <path d="M190 104 L190 156" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case 'scooter':
      art = `<circle cx="78" cy="166" r="18" fill="#3D322C"/><circle cx="164" cy="166" r="18" fill="#3D322C"/>
             <path d="M78 166 L158 166 L146 78 L128 78" fill="none" stroke="#81B29A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
             <path d="M78 166 L158 166 L146 78 L128 78" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
      break;
    default:
      art = `<path d="M36 66 L204 66" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
             <path d="M120 66 L120 96" stroke="#3D322C" stroke-width="4"/>
             <rect x="66" y="96" width="108" height="82" rx="20" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="82" y="112" width="32" height="34" rx="8" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>
             <rect x="126" y="112" width="32" height="34" rx="8" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${vehicleId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 İstasyon Öğesi SVG üreticisi (220×220).
 * @param {'golden_ticket'|'station_bell'} propId
 * @param {{ uid?: string }} [options]
 */
export function renderStationPropSvg(propId = 'golden_ticket', { uid = 'p29p' } = {}) {
  const u = `${uid}_${propId}`;
  const art =
    propId === 'golden_ticket'
      ? `<rect x="44" y="72" width="132" height="76" rx="14" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
         <path d="M110 88 L118 104 L136 106 L122 118 L126 134 L110 124 L94 134 L98 118 L84 106 L102 104 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>`
      : `<path d="M110 58 C138 58 152 84 156 138 L64 138 C68 84 82 58 110 58 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
         <circle cx="110" cy="152" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${propId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Demiryolu & Liman Sahnesi SVG üreticisi (1280×720).
 * @param {'bridge_meadow'|'harbor_station'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderTravelSceneSvg(sceneId = 'bridge_meadow', { uid = 'p29s' } = {}) {
  const isHarbor = sceneId === 'harbor_station';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#BDE3F2"/><stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    ${
      isHarbor
        ? '<path d="M0 470 C360 440 920 440 1280 470 L1280 720 L0 720 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/><path d="M0 540 L740 540 L740 720 L0 720 Z" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.2"/>'
        : '<path d="M0 460 C340 390 940 390 1280 460 L1280 720 L0 720 Z" fill="#8DC2A6" stroke="#3D322C" stroke-width="4.2"/><path d="M0 544 L1280 544 L1280 612 L0 612 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2"/><path d="M0 578 L1280 578" stroke="#3D322C" stroke-width="6" stroke-dasharray="28 18"/>'
    }
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_TRAIN_PACK29 = {
    TRAIN_CARS_6,
    TRAVEL_VEHICLES_6,
    STATION_PROPS_2,
    TRAVEL_SCENES_2,
    playTrainWhistleCue,
    renderTrainCarSvg,
    renderTravelVehicleSvg,
    renderStationPropSvg,
    renderTravelSceneSvg,
  };
}
