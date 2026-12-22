// Paket 103 — Gece Yıldız Treni & Yatılı Masal Vagonu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 2 16:9 starlight train scenes,
// 4 storybook sleeper cars, 4 calm night stations, WebAudio lullaby bell, TR/EN speech & downloadable 1200x800 Ticket (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.036 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const STAR_TRAIN_SCENES_2 = [
  {
    id: 'starlight_cloud_viaduct',
    titleTr: 'Yıldızlı Bulut Viyadüğü Treni',
    titleEn: 'Starlight Cloud Viaduct Train',
    subtitleTr: 'Masal vagonunu seç, sakin gece duraklarını gez ve Yıldız Treni biletini indir!',
  },
  {
    id: 'moonlit_dream_station',
    titleTr: 'Ay Işıklı Tatlı Rüyalar İstasyonu',
    titleEn: 'Moonlit Sweet Dreams Station',
    subtitleTr: 'Sıcak fenerler eşliğinde tatlı rüyalara doğru huzurlu bir yolculuk başlasın.',
  },
];

export const TRAIN_CARS_4 = [
  {
    id: 'cozy_sleeper',
    nameTr: 'Yataklı Uyku Vagonu',
    nameEn: 'Cozy Sleeper Car',
    bodyColor: '#5B749E',
    roofColor: '#D9A234',
    lineTr: 'Yumuşacık yorganlı uyku vagonunda yıldızlar bize iyi geceler fısıldıyor.',
    lineEn: 'Inside the cozy sleeper car, soft stars whisper sweet dreams to us.',
  },
  {
    id: 'milk_book_car',
    nameTr: 'Sıcak Süt & Kitap Vagonu',
    nameEn: 'Warm Milk & Story Car',
    bodyColor: '#C97A57',
    roofColor: '#E6B64E',
    lineTr: 'Ilık sütümüz ve resimli masal kitabımızla huzurlu vagon yolculuğu başlıyor.',
    lineEn: 'With warm milk and a picture book, our gentle train ride glides along.',
  },
  {
    id: 'star_dome_car',
    nameTr: 'Cam Tavanlı Yıldız Vagonu',
    nameEn: 'Stargazer Dome Car',
    bodyColor: '#5E8A78',
    roofColor: '#A9CBE0',
    lineTr: 'Cam tavanın üstünden süzülen parıltılı takımyıldızlarını izliyoruz!',
    lineEn: 'Through the glass dome roof, we watch twinkling constellations drift by!',
  },
  {
    id: 'lullaby_music_car',
    nameTr: 'Müzikli Ninni Vagonu',
    nameEn: 'Lullaby Music Car',
    bodyColor: '#8A73A6',
    roofColor: '#F2C85B',
    lineTr: 'Ninni vagonundan yükselen sakin zil notaları bulutlara yayılıyor.',
    lineEn: 'Gentle lullaby chime notes float out from the music car into the clouds.',
  },
];

export const NIGHT_STOPS_4 = [
  { id: 'crescent_hill', nameTr: 'Hilal Tepesi', nameEn: 'Crescent Hill', freq: 440, lantern: '#F8D86A' },
  { id: 'lantern_bridge', nameTr: 'Fener Köprüsü', nameEn: 'Lantern Bridge', freq: 493.88, lantern: '#F2B86B' },
  { id: 'cloud_pillow_valley', nameTr: 'Bulut Yastık Vadisi', nameEn: 'Cloud Pillow Valley', freq: 523.25, lantern: '#DCEAF7' },
  { id: 'sweet_dreams_station', nameTr: 'Tatlı Rüyalar İstasyonu', nameEn: 'Sweet Dreams Station', freq: 587.33, lantern: '#FCE283' },
];

function drawTrainCar(carId, cx, cy, scale = 1) {
  const c = TRAIN_CARS_4.find((x) => x.id === carId) || TRAIN_CARS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <!-- Roof -->
    ${
      carId === 'star_dome_car'
        ? `<path d="M-86,-42 C-72,-84 72,-84 86,-42 Z" fill="${c.roofColor}" stroke="${INK}" stroke-width="3.6"/>`
        : `<rect x="-98" y="-58" width="196" height="22" rx="11" fill="${c.roofColor}" stroke="${INK}" stroke-width="3.6"/>`
    }
    <!-- Car Body -->
    <rect x="-92" y="-42" width="184" height="86" rx="16" fill="${c.bodyColor}" stroke="${INK}" stroke-width="3.8"/>
    <!-- Warm Lit Windows -->
    <rect x="-72" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <rect x="-21" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <rect x="30" y="-22" width="42" height="36" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
    <!-- Decorative Gold Stripe -->
    <rect x="-90" y="24" width="180" height="10" fill="#F2C85B" stroke="${INK}" stroke-width="2"/>
    <!-- Wheels -->
    <circle cx="-54" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="-54" cy="52" r="7" fill="#F2C85B"/>
    <circle cx="54" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
    <circle cx="54" cy="52" r="7" fill="#F2C85B"/>
  </g>`;
}

function drawStopLantern(stopId, cx, cy, scale = 1) {
  const st = NIGHT_STOPS_4.find((x) => x.id === stopId) || NIGHT_STOPS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="-28" r="46" fill="${st.lantern}" opacity="0.32"/>
    <rect x="-6" y="4" width="12" height="72" rx="5" fill="#7D5A44" stroke="${INK}" stroke-width="3"/>
    <rect x="-24" y="-56" width="48" height="60" rx="16" fill="${st.lantern}" stroke="${INK}" stroke-width="3.4"/>
    <polygon points="-28,-54 0,-78 28,-54" fill="#C86D4A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  </g>`;
}

/**
 * @param {{ carId?: string, stopId?: string, visitedCount?: number, trainTick?: number }} [opts]
 */
export function renderNightStarTrainStageSvg(opts = {}) {
  const car = TRAIN_CARS_4.find((c) => c.id === opts.carId) || TRAIN_CARS_4[0];
  const stop = NIGHT_STOPS_4.find((s) => s.id === opts.stopId) || NIGHT_STOPS_4[0];
  const visitedCount = typeof opts.visitedCount === 'number' ? opts.visitedCount : 1;
  const trainTick = typeof opts.trainTick === 'number' ? opts.trainTick : 0;
  const shiftX = ((trainTick % 3) - 1) * 18;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Gece Yıldız Treni Sahnesi">
    <defs>${paperFilterDef('p103_stage_paper')}</defs>
    <g filter="url(#p103_stage_paper)">
      <!-- Calm Indigo Starlight Sky -->
      <rect width="1280" height="720" fill="#3B4B72"/>

      <!-- Crescent Moon & Twinkling Stars -->
      <path d="M1070,96 A58,58 0 1,0 1120,188 A44,44 0 1,1 1070,96 Z" fill="#FCE591" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="195" cy="110" r="6" fill="#FCE591"/>
      <circle cx="385" cy="86" r="5" fill="#FFFDF8"/>
      <circle cx="620" cy="118" r="7" fill="#FCE591"/>
      <circle cx="835" cy="92" r="5" fill="#FFFDF8"/>
      <circle cx="940" cy="175" r="6" fill="#FCE591"/>
      <circle cx="290" cy="215" r="5" fill="#FFFDF8"/>

      <!-- Soft Cloud Pillows Below Viaduct -->
      <circle cx="180" cy="595" r="90" fill="#DCE6F2" opacity="0.88"/>
      <circle cx="360" cy="610" r="100" fill="#EAEFF7" opacity="0.9"/>
      <circle cx="640" cy="620" r="115" fill="#DCE6F2" opacity="0.88"/>
      <circle cx="920" cy="605" r="102" fill="#EAEFF7" opacity="0.9"/>
      <circle cx="1120" cy="595" r="95" fill="#DCE6F2" opacity="0.88"/>

      <!-- Arched Stone Cloud Viaduct -->
      <rect x="0" y="480" width="1280" height="28" fill="#B59B7D" stroke="${INK}" stroke-width="3.6"/>
      <path d="M0,508 L1280,508 L1280,720 L1140,720 L1140,610 A80,80 0 0,0 980,610 L980,720 L820,720 L820,610 A80,80 0 0,0 660,610 L660,720 L500,720 L500,610 A80,80 0 0,0 340,610 L340,720 L180,720 L180,610 A80,80 0 0,0 20,610 L20,720 L0,720 Z" fill="#9E846B" stroke="${INK}" stroke-width="3.6"/>

      <!-- Station Lantern on Right -->
      ${drawStopLantern(stop.id, 1110, 405, 1.15)}

      <!-- Starlight Train: Locomotive + Active Story Car -->
      <g transform="translate(${shiftX},0)">
        <!-- Puffing Star Steam Clouds -->
        <circle cx="810" cy="245" r="24" fill="#FFFDF8" opacity="0.72"/>
        <circle cx="760" cy="210" r="32" fill="#FFFDF8" opacity="0.58"/>
        <circle cx="695" cy="185" r="22" fill="#FCE591" opacity="0.52"/>

        <!-- Connecting Coupling -->
        <rect x="575" y="420" width="54" height="12" rx="5" fill="#D9A234" stroke="${INK}" stroke-width="2.6"/>

        <!-- Active Passenger Car -->
        ${drawTrainCar(car.id, 470, 412, 1.05)}

        <!-- Cozy Golden Star Locomotive -->
        <g transform="translate(745,412)">
          <rect x="-112" y="-36" width="150" height="80" rx="18" fill="#465E8A" stroke="${INK}" stroke-width="3.8"/>
          <rect x="-118" y="-82" width="84" height="126" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="3.8"/>
          <rect x="-126" y="-96" width="100" height="18" rx="9" fill="#E6B64E" stroke="${INK}" stroke-width="3.4"/>
          <rect x="-100" y="-62" width="48" height="38" rx="10" fill="#FCE591" stroke="${INK}" stroke-width="2.8"/>
          <!-- Smokestack -->
          <rect x="44" y="-84" width="28" height="54" rx="8" fill="#D9A234" stroke="${INK}" stroke-width="3.4"/>
          <!-- Warm Front Headlight -->
          <circle cx="52" cy="4" r="16" fill="#FCE591" stroke="${INK}" stroke-width="3"/>
          <polygon points="68,-6 205,-42 205,46 68,16" fill="#FCE591" opacity="0.24"/>
          <!-- Wheels -->
          <circle cx="-74" cy="52" r="22" fill="#5A4A42" stroke="${INK}" stroke-width="3.6"/>
          <circle cx="-74" cy="52" r="8" fill="#F2C85B"/>
          <circle cx="6" cy="52" r="18" fill="#5A4A42" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="6" cy="52" r="7" fill="#F2C85B"/>
        </g>
      </g>

      <!-- Station Info Plaque -->
      <g transform="translate(46,44)">
        <rect x="0" y="0" width="388" height="86" rx="20" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
        <text x="24" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">${escapeXml(stop.nameTr)}</text>
        <text x="24" y="64" font-family="'Nunito',sans-serif" font-size="15" font-weight="700" fill="#6A5B50">${escapeXml(car.nameTr)} · Durak ${visitedCount}/4</text>
      </g>
    </g>
  </svg>`;
}

export function renderStarTrainSceneSvg(sceneId) {
  if (sceneId === 'moonlit_dream_station') {
    return renderNightStarTrainStageSvg({
      carId: 'lullaby_music_car',
      stopId: 'sweet_dreams_station',
      visitedCount: 4,
      trainTick: 2,
    });
  }
  return renderNightStarTrainStageSvg({
    carId: 'cozy_sleeper',
    stopId: 'crescent_hill',
    visitedCount: 1,
    trainTick: 1,
  });
}

export function renderTrainCarCardSvg(carId) {
  const c = TRAIN_CARS_4.find((x) => x.id === carId) || TRAIN_CARS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(c.nameTr)}">
    <defs>${paperFilterDef(`p103_car_${c.id}_paper`)}</defs>
    <g filter="url(#p103_car_${c.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawTrainCar(c.id, 110, 114, 0.78)}
    </g>
  </svg>`;
}

export function renderNightStopCardSvg(stopId) {
  const st = NIGHT_STOPS_4.find((x) => x.id === stopId) || NIGHT_STOPS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${escapeXml(st.nameTr)}">
    <defs>${paperFilterDef(`p103_st_${st.id}_paper`)}</defs>
    <g filter="url(#p103_st_${st.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawStopLantern(st.id, 110, 126, 1.15)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, carId?: string, stopId?: string, visitedCount?: number }} [opts]
 */
export function buildStarTrainTicketSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const car = TRAIN_CARS_4.find((c) => c.id === opts.carId) || TRAIN_CARS_4[0];
  const stop = NIGHT_STOPS_4.find((s) => s.id === opts.stopId) || NIGHT_STOPS_4[0];
  const visitedCount = typeof opts.visitedCount === 'number' ? opts.visitedCount : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="Gece Yıldız Treni Hatıra Bileti">
    <defs>${paperFilterDef('p103_ticket_paper')}</defs>
    <g filter="url(#p103_ticket_paper)">
      <rect width="1200" height="800" fill="#3B4B72"/>
      <!-- Ticket Card Body -->
      <rect x="44" y="54" width="1112" height="692" rx="36" fill="#FAF4E6" stroke="${INK}" stroke-width="5.5"/>
      <rect x="66" y="76" width="1068" height="648" rx="26" fill="none" stroke="#D9A234" stroke-width="3.5" stroke-dasharray="12 10"/>
      <!-- Ticket Stub Divider -->
      <line x1="820" y1="76" x2="820" y2="724" stroke="#C8B49B" stroke-width="3" stroke-dasharray="10 10"/>

      <!-- Left Main Ticket Area -->
      <text x="112" y="140" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8C745B">BOYA · DUY · SÖYLE · SEZON 2 · PAKET 103</text>
      <text x="112" y="200" font-family="'Fredoka','Nunito',sans-serif" font-size="44" font-weight="800" fill="${INK}">Gece Yıldız Treni Hatıra Bileti</text>

      <rect x="112" y="236" width="664" height="104" rx="22" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6"/>
      <text x="144" y="274" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#7A6A5F">YOLCU ADI</text>
      <text x="144" y="320" font-family="'Fredoka','Nunito',sans-serif" font-size="40" font-weight="800" fill="#C86D4A">${childName}</text>

      <!-- Mini Train Art Preview -->
      <rect x="112" y="366" width="664" height="214" rx="24" fill="#3B4B72" stroke="${INK}" stroke-width="3.6"/>
      ${drawTrainCar(car.id, 444, 478, 1.1)}

      <text x="112" y="636" font-family="'Nunito',sans-serif" font-size="20" font-weight="700" fill="${INK}">Vagon: ${escapeXml(car.nameTr)} · Durak: ${escapeXml(stop.nameTr)}</text>
      <text x="112" y="676" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#5E9A74">Tatlı rüyalar ve huzurlu yıldız yolculukları!</text>

      <!-- Right Ticket Stub Seal -->
      <g transform="translate(978,295)">
        <circle cx="0" cy="0" r="96" fill="#F4CC5C" stroke="${INK}" stroke-width="4.2"/>
        <circle cx="0" cy="0" r="76" fill="#FFFDF8" stroke="#D9A234" stroke-width="3"/>
        <text x="0" y="-12" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="34" font-weight="800" fill="${INK}">103 / 53</text>
        <text x="0" y="22" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="15" font-weight="800" fill="#C86D4A">1.241 SVG</text>
        <text x="0" y="48" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="14" font-weight="700" fill="#6A5B50">SEZON 2</text>
      </g>
      <text x="978" y="468" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="${INK}">Gezilen Durak</text>
      <text x="978" y="514" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="40" font-weight="800" fill="#4A5C82">${visitedCount} / 4</text>
      <text x="978" y="654" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#7A6A5F">Oda 53 · Yıldız Treni</text>
    </g>
  </svg>`;
}

export function playStarTrainBellCue(stopIdx = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const st = NIGHT_STOPS_4[stopIdx % NIGHT_STOPS_4.length] || NIGHT_STOPS_4[0];
    const b = st.freq;
    const now = ctx.currentTime;
    [b, b * 1.25, b * 1.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.14;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.55);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1100);
  } catch {
    // WebAudio unavailable
  }
}

export function speakStarTrainLine(carId, stopId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const c = TRAIN_CARS_4.find((x) => x.id === carId) || TRAIN_CARS_4[0];
  const st = NIGHT_STOPS_4.find((x) => x.id === stopId) || NIGHT_STOPS_4[0];
  const text = lang === 'en' ? `${st.nameEn}. ${c.lineEn}` : `${st.nameTr}. ${c.lineTr}`;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.86;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllStarTrainSvgs() {
  const items = [];
  for (const s of STAR_TRAIN_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderStarTrainSceneSvg(s.id),
    });
  }
  for (const c of TRAIN_CARS_4) {
    items.push({
      filename: `car_${c.id}.svg`,
      category: 'train_car',
      label: c.nameTr,
      svg: renderTrainCarCardSvg(c.id),
    });
  }
  for (const st of NIGHT_STOPS_4) {
    items.push({
      filename: `stop_${st.id}.svg`,
      category: 'night_stop',
      label: st.nameTr,
      svg: renderNightStopCardSvg(st.id),
    });
  }
  return items;
}
