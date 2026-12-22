// Paket 90 — 40. Oda Büyük Masal Müzesi & Kişisel Yıllık Kapağı UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 90 Packs / 40 Rooms / 1,111 SVG Grand Museum + downloadable 1200x850 Yearbook Cover (.svg).

const INK = '#3D322C';

function paperFilterDef(id) {
  return `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" in="noise" result="softNoise"/>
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

export const MUSEUM_SCENES_2 = [
  {
    id: 'sunlit_museum_hall',
    titleTr: 'Güneşli 40. Oda Büyük Masal Müzesi',
    titleEn: 'Sunlit 40-Room Grand Story Museum',
    subtitleTr: '40 odalık serüveninden 4 favori eserini seçip ışıklı kaidelere yerleştir!',
  },
  {
    id: 'golden_evening_gallery',
    titleTr: 'Altın Akşam Sergisi & Yıllık Köşesi',
    titleEn: 'Golden Evening Gallery & Yearbook',
    subtitleTr: '90 Paket ve 1.111 SVG hatıranı kişisel yıllık kapağı olarak indir.',
  },
];

export const MUSEUM_MILESTONES_4 = [
  { id: 'badge_90_packs', labelTr: '90 Paket', labelEn: '90 Packs', fill: '#E5B44B' },
  { id: 'badge_40_rooms', labelTr: '40 Canlı Oda', labelEn: '40 Live Rooms', fill: '#6FA6CE' },
  { id: 'badge_1111_svgs', labelTr: '1.111 SVG', labelEn: '1,111 SVGs', fill: '#79AD83' },
  { id: 'badge_grand_curator', labelTr: 'Büyük Küratör', labelEn: 'Grand Curator', fill: '#D97B59' },
];

export const MUSEUM_EXHIBIT_POOL_8 = [
  { id: 'palette', nameTr: 'Boya Paleti', nameEn: 'Color Palette', fill: '#E27A66' },
  { id: 'dinosaur', nameTr: 'Dost Dinozor', nameEn: 'Friendly Dino', fill: '#79AD83' },
  { id: 'rocket', nameTr: 'Yıldız Roketi', nameEn: 'Star Rocket', fill: '#6FA6CE' },
  { id: 'pottery', nameTr: 'Kil Kupa', nameEn: 'Ceramic Mug', fill: '#C98A5B' },
  { id: 'bouquet', nameTr: 'Sevgi Buketi', nameEn: 'Love Bouquet', fill: '#E58C9E' },
  { id: 'lighthouse', nameTr: 'Deniz Feneri', nameEn: 'Lighthouse', fill: '#D96B52' },
  { id: 'honeyjar', nameTr: 'Altın Bal', nameEn: 'Golden Honey', fill: '#E8B84B' },
  { id: 'cinema', nameTr: 'Masal Sineması', nameEn: 'Story Cinema', fill: '#6978A8' },
];

export const MUSEUM_EXHIBITS_4 = MUSEUM_EXHIBIT_POOL_8.slice(0, 4);

function drawExhibitGlyph(exhibitId, cx, cy, scale = 1) {
  if (exhibitId === 'palette') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-28,0 C-30,-22 -4,-30 16,-24 C32,-18 34,6 22,18 C12,26 4,14 -2,18 C-10,24 -26,18 -28,0 Z" fill="#F0D8B2" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="-12" cy="-10" r="5" fill="#D96B52" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="4" cy="-14" r="5" fill="#F2CA5E" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="16" cy="-4" r="5" fill="#6FA6CE" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="10" cy="8" r="5" fill="#79AD83" stroke="${INK}" stroke-width="1.8"/>
      <circle cx="-10" cy="8" r="5.5" fill="#FAF4E8" stroke="${INK}" stroke-width="2"/>
    </g>`;
  }
  if (exhibitId === 'dinosaur') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-24,18 C-26,-2 -8,-6 -4,-18 C-2,-28 14,-28 16,-16 C16,-8 8,-4 8,4 C20,4 28,12 24,22 L-24,22 Z" fill="#79AD83" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="8" cy="-18" r="2.4" fill="${INK}"/>
      <path d="M4,-11 Q8,-8 12,-11" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="-4" cy="10" r="4" fill="#A5CFA8"/>
      <circle cx="8" cy="12" r="3.5" fill="#A5CFA8"/>
    </g>`;
  }
  if (exhibitId === 'rocket') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M0,-30 C14,-16 16,6 12,20 L-12,20 C-16,6 -14,-16 0,-30 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M-10,-12 L10,-12 L0,-30 Z" fill="#D96B52" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="7" fill="#7FB5D9" stroke="${INK}" stroke-width="2.6"/>
      <path d="M-12,10 L-22,22 L-10,20 Z" fill="#E8B84B" stroke="${INK}" stroke-width="2.4"/>
      <path d="M12,10 L22,22 L10,20 Z" fill="#E8B84B" stroke="${INK}" stroke-width="2.4"/>
    </g>`;
  }
  if (exhibitId === 'pottery') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <path d="M-18,-14 L18,-14 L15,20 C14,26 -14,26 -15,20 Z" fill="#D4956B" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M18,-6 C30,-6 30,12 16,12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="0" cy="-14" rx="18" ry="5" fill="#FAF1E2" stroke="${INK}" stroke-width="2.8"/>
      <path d="M-12,4 Q0,11 12,4" fill="none" stroke="#FAF1E2" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  }
  if (exhibitId === 'bouquet') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-14,4 14,4 8,26 -8,26" fill="#EED7B4" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="-12" cy="-8" r="10" fill="#E58C9E" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="12" cy="-8" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-18" r="11" fill="#A68CC8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="0" cy="-18" r="4" fill="#FAF4E8"/>
    </g>`;
  }
  if (exhibitId === 'lighthouse') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <polygon points="-12,-14 12,-14 18,24 -18,24" fill="#FAF4E8" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="-14,0 14,0 16,10 -16,10" fill="#D96B52"/>
      <rect x="-10" y="-24" width="20" height="10" rx="3" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="-14,-24 0,-34 14,-24" fill="#D96B52" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }
  if (exhibitId === 'honeyjar') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})">
      <rect x="-18" y="-12" width="36" height="36" rx="12" fill="#E8B84B" stroke="${INK}" stroke-width="3.2"/>
      <rect x="-15" y="-22" width="30" height="10" rx="4" fill="#FAF1E2" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="0" cy="6" rx="11" ry="8" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="0" cy="6" r="3" fill="#E8B84B"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-24" y="-16" width="48" height="34" rx="8" fill="#596A96" stroke="${INK}" stroke-width="3.2"/>
    <rect x="-18" y="-10" width="36" height="22" rx="4" fill="#FAF4E8" stroke="${INK}" stroke-width="2.2"/>
    <polygon points="-4,-4 8,1 -4,6" fill="#E5B44B" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="-12" cy="-22" r="7" fill="#E5B44B" stroke="${INK}" stroke-width="2.6"/>
    <circle cx="12" cy="-22" r="7" fill="#E5B44B" stroke="${INK}" stroke-width="2.6"/>
  </g>`;
}

export function renderMuseumMilestoneSvg(milestoneId) {
  const m = MUSEUM_MILESTONES_4.find((item) => item.id === milestoneId) || MUSEUM_MILESTONES_4[0];
  const fid = `p90_mile_${m.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${m.labelTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="108" r="68" fill="${m.fill}" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="108" r="54" fill="#FAF4E8" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M110,66 L118,84 L138,87 L123,100 L127,120 L110,110 L93,120 L97,100 L82,87 L102,84 Z" fill="${m.fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <text x="110" y="144" text-anchor="middle" font-size="18" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(m.labelTr)}</text>
    </g>
  </svg>`;
}

export function renderMuseumExhibitSvg(exhibitId) {
  const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === exhibitId) || MUSEUM_EXHIBIT_POOL_8[0];
  const fid = `p90_ex_${ex.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${ex.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="102" r="62" fill="#F2E7D3"/>
      <rect x="58" y="146" width="104" height="32" rx="8" fill="#E3D2B8" stroke="${INK}" stroke-width="3.4"/>
      ${drawExhibitGlyph(ex.id, 110, 102, 1.45)}
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 40th Room Grand Story Museum hall with 4 curated exhibit pedestals.
 * @param {{ curatedExhibitIds?: string[], eveningMode?: boolean, childName?: string, totalStars?: number, sceneId?: string }} [opts]
 */
export function renderMuseumHallStageSvg(opts = {}) {
  const {
    curatedExhibitIds = ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    eveningMode = false,
    childName = 'Defne',
    totalStars = 40,
    sceneId = 'sunlit_museum_hall',
  } = opts;
  const fid = `p90_stage_${sceneId}_${eveningMode ? 'eve' : 'day'}_paper`;
  const wallTop = eveningMode ? '#354566' : '#F6ECDC';
  const wallBot = eveningMode ? '#4A5B7C' : '#FAF5EB';
  const archSky = eveningMode ? '#273552' : '#DCEEF7';
  const floorFill = eveningMode ? '#8C7055' : '#D9BC98';
  const pedX = [180, 380, 580, 780];

  const pedestals = pedX
    .map((px, i) => {
      const exId = (curatedExhibitIds || [])[i];
      const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === exId);
      return `<g>
        <!-- Spotlight Glow -->
        <polygon points="${px - 18},158 ${px + 18},158 ${px + 66},372 ${px - 66},372" fill="#FBE6A2" opacity="${eveningMode ? '0.26' : '0.18'}"/>
        <!-- Glass Dome Rim -->
        <path d="M${px - 52},364 L${px - 52},284 A52,52 0 0,1 ${px + 52},284 L${px + 52},364 Z" fill="#FFFFFF" opacity="0.22" stroke="${INK}" stroke-width="2.6"/>
        <!-- Pedestal Base -->
        <rect x="${px - 58}" y="364" width="116" height="118" rx="10" fill="#EFE4D2" stroke="${INK}" stroke-width="3.6"/>
        <rect x="${px - 66}" y="354" width="132" height="18" rx="6" fill="#E3CEAE" stroke="${INK}" stroke-width="3.2"/>
        <rect x="${px - 42}" y="402" width="84" height="28" rx="8" fill="#E5B44B" stroke="${INK}" stroke-width="2.4"/>
        <text x="${px}" y="421" text-anchor="middle" font-size="13" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${ex ? escapeXml(ex.nameTr) : 'Boş Kaide'}</text>
        ${ex ? drawExhibitGlyph(ex.id, px, 314, 1.15) : `<circle cx="${px}" cy="314" r="18" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.5"/>`}
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="40. Oda Büyük Masal Müzesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p90_wall_${eveningMode ? 'e' : 'd'}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${wallTop}"/>
        <stop offset="100%" stop-color="${wallBot}"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p90_wall_${eveningMode ? 'e' : 'd'})"/>

      <!-- Grand Skylight Arches -->
      <path d="M120,250 A120,120 0 0,1 360,250 L360,360 L120,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>
      <path d="M360,250 A120,120 0 0,1 600,250 L600,360 L360,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>
      <path d="M600,250 A120,120 0 0,1 840,250 L840,360 L600,360 Z" fill="${archSky}" stroke="${INK}" stroke-width="3.6"/>

      ${eveningMode ? `<g fill="#FBE6A2">
        <circle cx="210" cy="182" r="4"/>
        <circle cx="290" cy="212" r="3"/>
        <circle cx="480" cy="172" r="5"/>
        <circle cx="690" cy="192" r="4"/>
        <circle cx="760" cy="224" r="3"/>
      </g>` : `<circle cx="748" cy="196" r="28" fill="#F9DB83" stroke="${INK}" stroke-width="2.6"/>`}

      <!-- Museum Floor & Velvet Runner -->
      <rect x="0" y="454" width="960" height="86" fill="${floorFill}" stroke="${INK}" stroke-width="3.6"/>
      <polygon points="84,540 160,468 800,468 876,540" fill="#C96453" stroke="${INK}" stroke-width="3"/>

      <!-- 90 Paket / 40 Oda Celebration Banner -->
      <g transform="translate(480, 74)">
        <rect x="-252" y="-38" width="504" height="72" rx="22" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
        <rect x="-240" y="-28" width="480" height="52" rx="14" fill="#F6E5BE" stroke="#D4A23A" stroke-width="2.4"/>
        <text x="0" y="-2" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(childName)}’nin 40. Oda Masal Müzesi</text>
        <text x="0" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#7D5B34" font-family="ui-rounded, system-ui, sans-serif">90 Paket · 40 Oda · 1.111 SVG · ${Number(totalStars) || 0} Yıldız</text>
      </g>

      <!-- 4 Curated Pedestals -->
      ${pedestals}
    </g>
  </svg>`;
}

export function renderMuseumSceneSvg(sceneId) {
  if (sceneId === 'golden_evening_gallery') {
    return renderMuseumHallStageSvg({
      sceneId: 'golden_evening_gallery',
      curatedExhibitIds: ['pottery', 'bouquet', 'honeyjar', 'cinema'],
      eveningMode: true,
      childName: 'Defne',
      totalStars: 90,
    });
  }
  return renderMuseumHallStageSvg({
    sceneId: 'sunlit_museum_hall',
    curatedExhibitIds: ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    eveningMode: false,
    childName: 'Defne',
    totalStars: 40,
  });
}

/**
 * Generates a downloadable 1200x850 personalized Storybook Yearbook & 40-Room Museum Cover (.svg).
 * @param {{ childName?: string, curatedExhibitIds?: string[], totalStars?: number, totalRooms?: number, totalSvgs?: number }} [opts]
 */
export function buildMuseumYearbookCoverSvg(opts = {}) {
  const {
    childName = 'Defne',
    curatedExhibitIds = ['palette', 'dinosaur', 'rocket', 'lighthouse'],
    totalStars = 40,
    totalRooms = 40,
    totalSvgs = 1111,
  } = opts;
  const fid = 'p90_yearbook_cover_paper';
  const safeName = escapeXml(childName || 'Minik Kâşif');
  const chosen = (curatedExhibitIds && curatedExhibitIds.length > 0 ? curatedExhibitIds : ['palette', 'dinosaur', 'rocket', 'lighthouse']).slice(0, 4);

  const exhibitCards = chosen
    .map((id, idx) => {
      const ex = MUSEUM_EXHIBIT_POOL_8.find((e) => e.id === id) || MUSEUM_EXHIBIT_POOL_8[idx];
      const cx = 240 + idx * 240;
      return `<g>
        <rect x="${cx - 94}" y="454" width="188" height="214" rx="24" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
        <circle cx="${cx}" cy="534" r="56" fill="#F2E6D0"/>
        ${drawExhibitGlyph(ex.id, cx, 534, 1.35)}
        <text x="${cx}" y="636" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(ex.nameTr)}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" width="1200" height="850" role="img" aria-label="${safeName} Masal Yıllığı Kapağı">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p90_yb_bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FBF5E8"/>
        <stop offset="100%" stop-color="#F1E4CC"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="1200" height="850" fill="url(#p90_yb_bg)"/>
      <!-- Storybook Gold Frame -->
      <rect x="34" y="34" width="1132" height="782" rx="42" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="742" rx="30" fill="none" stroke="#D4A23A" stroke-width="3.5" stroke-dasharray="10 8"/>

      <!-- Top Gold Seal -->
      <g transform="translate(600, 128)">
        <rect x="-250" y="-34" width="500" height="68" rx="34" fill="#F4DC9A" stroke="${INK}" stroke-width="3.6"/>
        <text x="0" y="9" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">BOYA · DUY · SÖYLE · MASAL YILLIĞI</text>
      </g>

      <!-- Child Name Headline -->
      <text x="600" y="256" text-anchor="middle" font-size="56" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${safeName}</text>
      <text x="600" y="310" text-anchor="middle" font-size="28" font-weight="700" fill="#8C6239" font-family="ui-rounded, system-ui, sans-serif">40. Oda Büyük Masal Müzesi Baş Küratörü</text>

      <!-- Milestone Summary Line -->
      <rect x="190" y="346" width="820" height="66" rx="20" fill="#F4ECDC" stroke="${INK}" stroke-width="3"/>
      <text x="600" y="388" text-anchor="middle" font-size="24" font-weight="800" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">90 Paket  ·  ${Number(totalRooms) || 40} Canlı Oda  ·  ${Number(totalSvgs) || 1111} Resimli Kitap SVG  ·  ${Number(totalStars) || 0} Yıldız</text>

      <!-- 4 Curated Favorite Exhibits -->
      ${exhibitCards}

      <!-- Footer Signature -->
      <text x="600" y="746" text-anchor="middle" font-size="21" font-weight="700" fill="#6B5B4F" font-family="ui-rounded, system-ui, sans-serif">Sevgi, merak ve hayal gücüyle büyüyen masal yolculuğumuzun hatırası</text>
    </g>
  </svg>`;
}

export function playExhibitPlaceCue(index = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [440, 523.25, 659.25, 783.99];
    const freq = notes[Math.abs(index) % notes.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.13, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.34);
  } catch {
    // Ignore audio errors
  }
}

export function playYearbookFanfareCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakMuseumGuide(text, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    u.rate = 0.92;
    u.pitch = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function exportAllPack90Svgs() {
  const out = {};
  for (const sc of MUSEUM_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderMuseumSceneSvg(sc.id);
  }
  for (const m of MUSEUM_MILESTONES_4) {
    out[`milestone-${m.id}.svg`] = renderMuseumMilestoneSvg(m.id);
  }
  for (const ex of MUSEUM_EXHIBITS_4) {
    out[`exhibit-${ex.id}.svg`] = renderMuseumExhibitSvg(ex.id);
  }
  return out;
}
