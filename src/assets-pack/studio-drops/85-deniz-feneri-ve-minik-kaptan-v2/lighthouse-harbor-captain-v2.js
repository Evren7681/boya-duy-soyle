// Paket 85 — Deniz Feneri & Minik Kaptan Limanı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, warm coastal gouache pastels.

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
    <feBlend mode="multiply" in="SourceGraphic" in2="softNoise"/>
  </filter>`;
}

export const LIGHTHOUSE_SCENES_2 = [
  {
    id: 'golden_harbor',
    titleTr: 'Gün Batımı Deniz Feneri Limanı',
    titleEn: 'Sunset Lighthouse Harbor',
    subtitleTr: 'Sıcak fener ışığı küçük teknelere güvenle yol gösterir!',
  },
  {
    id: 'starlit_beacon_bay',
    titleTr: 'Yıldızlı Sakin Kaptan Koyu',
    titleEn: 'Starlit Calm Captain Bay',
    subtitleTr: 'Dost yelkenliler dalgalar üzerinde neşeyle süzülür.',
  },
];

export const HARBOR_BOATS_4 = [
  {
    id: 'blue_sailboat',
    titleTr: 'Mavi Yelkenli',
    titleEn: 'Blue Sailboat',
    hullColor: '#5B98BD',
    sailColor: '#FFFDF8',
    stampId: 'seagull',
    lineTr: 'Mavi Yelkenli fener ışığını gördü ve güvenle iskeleye yanaştı!',
    lineEn: 'The Blue Sailboat saw the beacon and docked safely at the pier!',
  },
  {
    id: 'yellow_fisher',
    titleTr: 'Sarı Balıkçı',
    titleEn: 'Sunny Fisher Boat',
    hullColor: '#EAB952',
    sailColor: '#FCE8B2',
    stampId: 'lighthouse',
    lineTr: 'Sarı Balıkçı sakin dalgalarla limana ulaştı, aferin kaptan!',
    lineEn: 'The Sunny Fisher Boat sailed gently into harbor, well done captain!',
  },
  {
    id: 'red_tugboat',
    titleTr: 'Kırmızı Römorkör',
    titleEn: 'Friendly Red Tugboat',
    hullColor: '#DF6F59',
    sailColor: '#FAD7CC',
    stampId: 'compass',
    lineTr: 'Kırmızı Römorkör düdüğünü öttürdü ve dostça selam verdi!',
    lineEn: 'The Friendly Red Tugboat tooted its horn and waved hello!',
  },
  {
    id: 'green_explorer',
    titleTr: 'Yeşil Kâşif',
    titleEn: 'Green Explorer Boat',
    hullColor: '#6EA37D',
    sailColor: '#E1F0E4',
    stampId: 'anchor',
    lineTr: 'Yeşil Kâşif pusulasıyla yolunu buldu ve liman damgasını kazandı!',
    lineEn: 'The Green Explorer found its way with the compass and earned a stamp!',
  },
];

export const SAIL_EMBLEMS_4 = [
  { id: 'star', titleTr: 'Yıldız Arması', titleEn: 'Star Emblem' },
  { id: 'whale', titleTr: 'Balina Arması', titleEn: 'Whale Emblem' },
  { id: 'sun', titleTr: 'Güneş Arması', titleEn: 'Sun Emblem' },
  { id: 'heart', titleTr: 'Kalp Arması', titleEn: 'Heart Emblem' },
];

export const HARBOR_STAMPS_4 = [
  { id: 'seagull', titleTr: 'Martı Damgası', titleEn: 'Seagull Stamp', accent: '#69A4C7' },
  { id: 'lighthouse', titleTr: 'Deniz Feneri Damgası', titleEn: 'Lighthouse Stamp', accent: '#DF6F59' },
  { id: 'compass', titleTr: 'Pusula Damgası', titleEn: 'Compass Stamp', accent: '#E4B24B' },
  { id: 'anchor', titleTr: 'Çapa Damgası', titleEn: 'Anchor Stamp', accent: '#6FA07A' },
];

function drawSailEmblem(emblemId, cx, cy, scale = 1) {
  if (emblemId === 'star') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#F6CA58" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z"/>
    </g>`;
  }
  if (emblemId === 'whale') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#78B4D6" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      <path d="M-16 4 Q-16 -10 2 -10 Q14 -10 16 2 Q16 10 -4 10 Q-14 10 -16 4 Z"/>
      <path d="M14 2 L22 -6 L20 6 Z"/>
    </g>`;
  }
  if (emblemId === 'sun') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#F6C851" stroke="${INK}" stroke-width="2.5">
      <circle cx="0" cy="0" r="10"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})" fill="#EB8277" stroke="${INK}" stroke-width="2.5">
    <path d="M0 12 C-16 1 -16 -12 -6 -12 C-2 -12 0 -7 0 -6 C0 -7 2 -12 6 -12 C16 -12 16 1 0 12 Z"/>
  </g>`;
}

function drawBoatFigure(boatId, cx, cy, scale = 1, emblemId = 'star') {
  const b = HARBOR_BOATS_4.find((item) => item.id === boatId) || HARBOR_BOATS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <!-- Mast -->
    <line x1="0" y1="0" x2="0" y2="-104" stroke="#8C623D" stroke-width="6"/>
    <!-- Main sail -->
    <path d="M4 -98 Q64 -62 56 -12 H4 Z" fill="${b.sailColor}"/>
    <!-- Front jib sail -->
    <path d="M-4 -86 L-44 -14 H-4 Z" fill="#FFFDF8"/>
    ${drawSailEmblem(emblemId, 26, -44, 0.9)}
    <!-- Hull -->
    <path d="M-68 -6 H68 L50 32 Q42 40 0 40 Q-42 40 -50 32 Z" fill="${b.hullColor}"/>
    <line x1="-54" y1="12" x2="54" y2="12" stroke="#FAF2E4" stroke-width="5"/>
    <!-- Cozy porthole -->
    <circle cx="-18" cy="22" r="6" fill="#FBE18B" stroke-width="2.5"/>
    <circle cx="18" cy="22" r="6" fill="#FBE18B" stroke-width="2.5"/>
  </g>`;
}

function drawLighthouseTower(x, y, scale = 1, beaconOn = true) {
  return `<g transform="translate(${x},${y}) scale(${scale})" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    ${beaconOn ? `<polygon points="56,74 440,8 440,142" fill="#FBE18B" opacity="0.34" stroke="none"/>
      <polygon points="56,74 360,36 360,114" fill="#FFF3B8" opacity="0.4" stroke="none"/>` : ''}
    <!-- Rocky headland -->
    <path d="M-38 286 Q10 236 58 242 Q108 238 148 286 Z" fill="#9E9489"/>
    <!-- Striped tower -->
    <polygon points="18,248 34,92 78,92 94,248" fill="#FFFDF8"/>
    <polygon points="24,196 29,154 83,154 88,196" fill="#E06D58"/>
    <polygon points="31,126 34,92 78,92 81,126" fill="#E06D58"/>
    <!-- Lantern balcony -->
    <rect x="24" y="84" width="64" height="12" rx="5" fill="#5E524B"/>
    <rect x="34" y="48" width="44" height="36" rx="6" fill="${beaconOn ? '#FCE07E' : '#DCE7EE'}"/>
    <!-- Red dome roof -->
    <path d="M28 50 Q56 16 84 50 Z" fill="#D96B52"/>
    <circle cx="56" cy="22" r="6" fill="#F4C75C"/>
    <!-- Little wooden door -->
    <path d="M44 248 V214 Q44 204 56 204 Q68 204 68 214 V248 Z" fill="#B58152"/>
  </g>`;
}

export function renderLighthouseSceneSvg(sceneId = 'golden_harbor') {
  const fId = `p85_sc_${sceneId}_paper`;
  const isNight = sceneId === 'starlit_beacon_bay';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="${sceneId}">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p85_sky_${sceneId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${isNight ? '#354361' : '#FCE0B8'}"/>
        <stop offset="100%" stop-color="${isNight ? '#576C8F' : '#FAF1DE'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p85_sky_${sceneId})"/>
      ${isNight
        ? `<circle cx="788" cy="96" r="36" fill="#FCE59B" stroke="${INK}" stroke-width="3.5"/>
           <circle cx="420" cy="84" r="5" fill="#FFFDF8"/><circle cx="540" cy="64" r="4" fill="#FFFDF8"/><circle cx="640" cy="110" r="5" fill="#FFFDF8"/>`
        : `<circle cx="776" cy="114" r="46" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>`}
      <!-- Calm sea -->
      <rect x="0" y="346" width="960" height="194" fill="${isNight ? '#4E7D9E' : '#85C0DC'}" stroke="${INK}" stroke-width="4"/>
      <path d="M0 398 Q120 378 240 398 T480 398 T720 398 T960 398" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.55" stroke-linecap="round"/>
      <path d="M60 462 Q180 442 300 462 T540 462 T780 462 T960 462" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.45" stroke-linecap="round"/>
      ${drawLighthouseTower(96, 108, 1.05, true)}
      ${drawBoatFigure('blue_sailboat', 590, 386, 1.05, 'star')}
      ${drawBoatFigure('yellow_fisher', 790, 412, 0.85, 'sun')}
    </g>
  </svg>`;
}

export function renderHarborBoatSvg(boatId = 'blue_sailboat', emblemId = 'star') {
  const fId = `p85_bt_${boatId}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${boatId}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#ECF6FB"/>
      <path d="M0 228 Q80 210 160 228 T320 228 V320 H0 Z" fill="#9FD0E8" stroke="${INK}" stroke-width="4"/>
      ${drawBoatFigure(boatId, 160, 206, 1.25, emblemId)}
    </g>
  </svg>`;
}

export function renderHarborStampSvg(stampId = 'seagull') {
  const fId = `p85_st_${stampId}_paper`;
  const st = HARBOR_STAMPS_4.find((s) => s.id === stampId) || HARBOR_STAMPS_4[0];
  const motif = {
    seagull: `<path d="M92 162 Q126 120 160 154 Q194 120 228 162" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
              <path d="M118 198 Q140 174 160 192 Q180 174 202 198" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
    lighthouse: `<polygon points="140,218 148,128 172,128 180,218" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
                 <rect x="145" y="156" width="30" height="22" fill="#DF6F59" stroke="${INK}" stroke-width="3.5"/>
                 <path d="M142 128 Q160 100 178 128 Z" fill="#DF6F59" stroke="${INK}" stroke-width="4"/>`,
    compass: `<circle cx="160" cy="160" r="54" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
              <polygon points="160,116 172,160 160,204 148,160" fill="#DF6F59" stroke="${INK}" stroke-width="3.5"/>
              <circle cx="160" cy="160" r="8" fill="#F4C75C" stroke="${INK}" stroke-width="3"/>`,
    anchor: `<g stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none">
              <circle cx="160" cy="116" r="12"/>
              <line x1="160" y1="128" x2="160" y2="206"/>
              <line x1="132" y1="150" x2="188" y2="150"/>
              <path d="M118 184 Q160 228 202 184"/>
            </g>`,
  }[stampId] || '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320" role="img" aria-label="${st.titleTr}">
    <defs>${paperFilterDef(fId)}</defs>
    <g filter="url(#${fId})">
      <rect width="320" height="320" rx="36" fill="#FAF4E8"/>
      <circle cx="160" cy="160" r="106" fill="${st.accent}" opacity="0.22" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="160" cy="160" r="84" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      ${motif}
    </g>
  </svg>`;
}

/**
 * @param {{ beaconOn?: boolean, selectedBoatId?: string, sailEmblemId?: string, dockedBoats?: string[] }} [opts]
 */
export function renderLighthouseHarborStageSvg({
  beaconOn = true,
  selectedBoatId = 'blue_sailboat',
  sailEmblemId = 'star',
  dockedBoats = [],
} = {}) {
  const fId = `p85_stage_${selectedBoatId}_paper`;
  const isDocked = dockedBoats.includes(selectedBoatId);
  const boatX = isDocked ? 378 : 698;
  const boatY = isDocked ? 396 : 386;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="Deniz Feneri Canlı Liman Sahnesi">
    <defs>
      ${paperFilterDef(fId)}
      <linearGradient id="p85_st_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${beaconOn ? '#3C4D6E' : '#DCEEFB'}"/>
        <stop offset="100%" stop-color="${beaconOn ? '#6D85A8' : '#FAF3E4'}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fId})">
      <rect width="960" height="540" fill="url(#p85_st_sky)"/>
      ${beaconOn
        ? `<circle cx="826" cy="92" r="34" fill="#FCE59B" stroke="${INK}" stroke-width="3.5"/>
           <circle cx="490" cy="72" r="4.5" fill="#FFFDF8"/><circle cx="628" cy="112" r="5" fill="#FFFDF8"/><circle cx="712" cy="68" r="4" fill="#FFFDF8"/>`
        : `<circle cx="826" cy="96" r="42" fill="#FBE08A" stroke="${INK}" stroke-width="4"/>`}
      <!-- Sea -->
      <rect x="0" y="346" width="960" height="194" fill="${beaconOn ? '#4B7D9E' : '#85C0DC'}" stroke="${INK}" stroke-width="4"/>
      <!-- Wooden pier -->
      <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
        <rect x="210" y="392" width="128" height="20" rx="6" fill="#C49263"/>
        <rect x="234" y="412" width="14" height="56" fill="#9E7147"/>
        <rect x="302" y="412" width="14" height="56" fill="#9E7147"/>
      </g>
      <path d="M0 448 Q120 428 240 448 T480 448 T720 448 T960 448" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.5" stroke-linecap="round"/>
      ${drawLighthouseTower(78, 108, 1.04, beaconOn)}
      ${drawBoatFigure(selectedBoatId, boatX, boatY, 1.08, sailEmblemId)}
      ${isDocked ? `<g fill="#F9DB76" stroke="${INK}" stroke-width="3">
        <path d="M378 232 L385 246 L400 248 L389 258 L392 272 L378 264 L364 272 L367 258 L356 248 L371 246 Z"/>
      </g>` : ''}
    </g>
  </svg>`;
}

export function playHarborBellCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [659.25, 987.77].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.16;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  } catch {
    // ignore
  }
}

export function playWaveDockCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.1;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.13, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // ignore
  }
}

export function speakHarborLine(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.94;
    u.pitch = 1.06;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore
  }
}

export function getLighthouseHarborAssets() {
  return [
    ...LIGHTHOUSE_SCENES_2.map((s) => ({
      id: `scene_${s.id}`,
      filename: `scene-${s.id.replace(/_/g, '-')}.svg`,
      title: s.titleTr,
      category: 'scene-16x9',
      viewBox: '0 0 960 540',
      svg: renderLighthouseSceneSvg(s.id),
    })),
    ...HARBOR_BOATS_4.map((b) => ({
      id: `boat_${b.id}`,
      filename: `boat-${b.id.replace(/_/g, '-')}.svg`,
      title: b.titleTr,
      category: 'harbor-boat',
      viewBox: '0 0 320 320',
      svg: renderHarborBoatSvg(b.id, 'star'),
    })),
    ...HARBOR_STAMPS_4.map((st) => ({
      id: `stamp_${st.id}`,
      filename: `stamp-${st.id.replace(/_/g, '-')}.svg`,
      title: st.titleTr,
      category: 'harbor-stamp',
      viewBox: '0 0 320 320',
      svg: renderHarborStampSvg(st.id),
    })),
  ];
}
