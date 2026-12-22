// Paket 93 — Minik Posta Pul Atölyesi & Mektup Zarfı Stüdyosu UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 postage stamps, 4 wax seals & downloadable 1200x800 Love Letter & Stamp Card (.svg).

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

export const POSTOFFICE_SCENES_2 = [
  {
    id: 'pastel_letter_desk',
    titleTr: 'Sıcak Posta Pulu & Mektup Masası',
    titleEn: 'Cozy Postage Stamp & Letter Desk',
    subtitleTr: 'Sevdiğin birine özel pul ve mühürle mektup hazırla ve indir!',
  },
  {
    id: 'sunny_mailbox_corner',
    titleTr: 'Güneşli Posta Kutusu Köşesi',
    titleEn: 'Sunny Storybook Mailbox Corner',
    subtitleTr: 'Sevgi dolu her mektup kalpleri sıcacık yapar.',
  },
];

export const LETTER_RECIPIENTS_4 = [
  {
    id: 'mom',
    nameTr: 'Canım Annem',
    nameEn: 'Dear Mom',
    noteTr: 'Seni kocaman seviyorum, iyi ki varsın!',
    noteEn: 'I love you so much, thank you for everything!',
  },
  {
    id: 'dad',
    nameTr: 'Canım Babam',
    nameEn: 'Dear Dad',
    noteTr: 'Seninle oyun oynamak en güzel macera!',
    noteEn: 'Playing together with you is the best adventure!',
  },
  {
    id: 'grandparent',
    nameTr: 'Sevgili Büyükanne & Büyükbaba',
    nameEn: 'Dear Grandparents',
    noteTr: 'Sıcacık masallarınız ve sarılmanız için teşekkürler!',
    noteEn: 'Thank you for your warm stories and cozy hugs!',
  },
  {
    id: 'friend',
    nameTr: 'En İyi Arkadaşım',
    nameEn: 'My Best Friend',
    noteTr: 'Birlikte gülmek ve paylaşmak harika!',
    noteEn: 'Laughing and sharing together is wonderful!',
  },
];

export const POSTAGE_STAMPS_4 = [
  { id: 'post_butterfly', nameTr: 'Mavi Kelebek Pulu', nameEn: 'Blue Butterfly Stamp', bg: '#E3F1FA', fill: '#6FA6CE' },
  { id: 'post_rainbow', nameTr: 'Gökkuşağı Pulu', nameEn: 'Rainbow Stamp', bg: '#FDF3E1', fill: '#E07A5F' },
  { id: 'post_sailboat', nameTr: 'Yelkenli Pulu', nameEn: 'Sailboat Stamp', bg: '#E5F3EC', fill: '#5C9E6E' },
  { id: 'post_sunflower', nameTr: 'Ayçiçeği Pulu', nameEn: 'Sunflower Stamp', bg: '#FCF2D9', fill: '#E8B84B' },
];

export const WAX_SEALS_4 = [
  { id: 'seal_berry', nameTr: 'Çilek Kırmızısı', nameEn: 'Berry Red', fill: '#D96B52' },
  { id: 'seal_gold', nameTr: 'Bal Altını', nameEn: 'Honey Gold', fill: '#E5B44B' },
  { id: 'seal_sage', nameTr: 'Orman Yeşili', nameEn: 'Forest Sage', fill: '#79AD83' },
  { id: 'seal_sky', nameTr: 'Gökyüzü Mavisi', nameEn: 'Sky Blue', fill: '#6FA6CE' },
];

function drawStampArt(stampId, cx, cy, scale = 1) {
  const st = POSTAGE_STAMPS_4.find((s) => s.id === stampId) || POSTAGE_STAMPS_4[0];
  let motif = '';
  if (st.id === 'post_butterfly') {
    motif = `<g>
      <ellipse cx="-16" cy="-8" rx="16" ry="14" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="16" cy="-8" rx="16" ry="14" fill="#6FA6CE" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="-13" cy="12" rx="12" ry="11" fill="#9AC5E2" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="13" cy="12" rx="12" ry="11" fill="#9AC5E2" stroke="${INK}" stroke-width="2.6"/>
      <rect x="-4" y="-16" width="8" height="36" rx="4" fill="${INK}"/>
    </g>`;
  } else if (st.id === 'post_rainbow') {
    motif = `<g fill="none" stroke-linecap="round">
      <path d="M-28,16 A28,28 0 0,1 28,16" stroke="#E07A5F" stroke-width="7"/>
      <path d="M-21,16 A21,21 0 0,1 21,16" stroke="#F2CA5E" stroke-width="7"/>
      <path d="M-14,16 A14,14 0 0,1 14,16" stroke="#79AD83" stroke-width="7"/>
      <path d="M-7,16 A7,7 0 0,1 7,16" stroke="#6FA6CE" stroke-width="6"/>
    </g>`;
  } else if (st.id === 'post_sailboat') {
    motif = `<g>
      <polygon points="-24,10 24,10 16,24 -16,24" fill="#C98A5B" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <line x1="0" y1="10" x2="0" y2="-24" stroke="${INK}" stroke-width="3.2"/>
      <polygon points="2,-22 24,4 2,4" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="-2,-16 -20,4 -2,4" fill="#79AD83" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    </g>`;
  } else {
    motif = `<g>
      <circle cx="0" cy="-16" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="16" cy="0" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="16" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="-16" cy="0" r="10" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="12" fill="#8C623F" stroke="${INK}" stroke-width="2.8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <rect x="-42" y="-48" width="84" height="96" rx="8" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2" stroke-dasharray="6 4"/>
    <rect x="-34" y="-40" width="68" height="80" rx="5" fill="${st.bg}" stroke="${INK}" stroke-width="2.4"/>
    ${motif}
  </g>`;
}

export function renderPostageStampSvg(stampId) {
  const st = POSTAGE_STAMPS_4.find((s) => s.id === stampId) || POSTAGE_STAMPS_4[0];
  const fid = `p93_st_${st.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${st.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      ${drawStampArt(st.id, 110, 110, 1.48)}
    </g>
  </svg>`;
}

export function renderWaxSealSvg(sealId) {
  const sl = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];
  const fid = `p93_sl_${sl.id}_paper`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" role="img" aria-label="${sl.nameTr}">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect x="14" y="14" width="192" height="192" rx="34" fill="#FAF4E8" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="60" fill="${sl.fill}" stroke="${INK}" stroke-width="4"/>
      <circle cx="110" cy="110" r="44" fill="none" stroke="#FAF4E8" stroke-width="3.2" opacity="0.8"/>
      <path d="M110,136 C82,116 78,92 94,82 C102,77 108,82 110,90 C112,82 118,77 126,82 C142,92 138,116 110,136 Z" fill="#FAF4E8" stroke="${INK}" stroke-width="2.6"/>
    </g>
  </svg>`;
}

/**
 * Renders the live 16:9 interactive Letter & Postage Stamp Desk stage.
 * @param {{ recipientId?: string, stampId?: string, sealId?: string, childName?: string, stamped?: boolean, sceneId?: string }} [opts]
 */
export function renderPostOfficeDeskStageSvg(opts = {}) {
  const {
    recipientId = 'mom',
    stampId = 'post_butterfly',
    sealId = 'seal_berry',
    childName = 'Defne',
    stamped = true,
    sceneId = 'pastel_letter_desk',
  } = opts;
  const fid = `p93_stage_${sceneId}_paper`;
  const rec = LETTER_RECIPIENTS_4.find((r) => r.id === recipientId) || LETTER_RECIPIENTS_4[0];
  const seal = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-label="Minik Posta Pul Atölyesi Sahnesi">
    <defs>
      ${paperFilterDef(fid)}
      <linearGradient id="p93_desk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F6ECDC"/>
        <stop offset="100%" stop-color="#E7D4BA"/>
      </linearGradient>
    </defs>
    <g filter="url(#${fid})">
      <rect width="960" height="540" fill="url(#p93_desk)"/>

      <!-- Warm Stationery Desk Accent Mat -->
      <rect x="44" y="40" width="872" height="460" rx="34" fill="#FAF5EB" stroke="${INK}" stroke-width="3.6"/>

      <!-- Large Tactile Envelope Centerpiece -->
      <g transform="translate(480, 276)">
        <rect x="-320" y="-178" width="640" height="356" rx="26" fill="#FFFDF8" stroke="${INK}" stroke-width="4.2"/>
        <!-- Airmail Trim Bar -->
        <rect x="-302" y="-160" width="604" height="10" rx="5" fill="#7BAED0" opacity="0.55"/>
        <rect x="-302" y="150" width="604" height="10" rx="5" fill="#D96B52" opacity="0.55"/>

        <!-- Envelope Top Flap Lines -->
        <path d="M-312,-168 L0,18 L312,-168" fill="none" stroke="${INK}" stroke-width="3" opacity="0.32"/>

        <!-- Postage Stamp Top Right -->
        ${drawStampArt(stampId, 232, -88, 1.02)}

        <!-- Gentle Postmark Waves if Stamped -->
        ${stamped ? `<g stroke="#8C623F" stroke-width="2.6" fill="none" opacity="0.72">
          <circle cx="144" cy="-90" r="28"/>
          <text x="144" y="-85" text-anchor="middle" font-size="11" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">MASAL POSTA</text>
          <path d="M174,-104 Q194,-112 214,-104"/>
          <path d="M174,-90 Q194,-98 214,-90"/>
          <path d="M174,-76 Q194,-84 214,-76"/>
        </g>` : ''}

        <!-- Address & Warm Message Lines -->
        <text x="-272" y="-76" font-size="18" font-weight="700" fill="#8C6D53" font-family="ui-rounded, system-ui, sans-serif">Kime:</text>
        <text x="-272" y="-36" font-size="30" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.nameTr)}</text>
        <line x1="-272" y1="-20" x2="72" y2="-20" stroke="#DFD3C3" stroke-width="3"/>

        <text x="-272" y="44" font-size="20" font-weight="700" fill="#5D4E44" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteTr)}</text>
        <line x1="-272" y1="62" x2="260" y2="62" stroke="#DFD3C3" stroke-width="2.5"/>

        <text x="-272" y="114" font-size="18" font-weight="800" fill="#8C623F" font-family="ui-rounded, system-ui, sans-serif">Sevgilerle, ${escapeXml(childName)}</text>

        <!-- Center Wax Seal -->
        <g transform="translate(220, 102)">
          <circle cx="0" cy="0" r="34" fill="${seal.fill}" stroke="${INK}" stroke-width="3.6"/>
          <circle cx="0" cy="0" r="24" fill="none" stroke="#FAF4E8" stroke-width="2.4" opacity="0.85"/>
          <path d="M0,14 C-14,4 -16,-8 -8,-13 C-4,-15 -1,-12 0,-8 C1,-12 4,-15 8,-13 C16,-8 14,4 0,14 Z" fill="#FAF4E8"/>
        </g>
      </g>
    </g>
  </svg>`;
}

export function renderPostOfficeSceneSvg(sceneId) {
  if (sceneId === 'sunny_mailbox_corner') {
    return renderPostOfficeDeskStageSvg({
      sceneId: 'sunny_mailbox_corner',
      recipientId: 'grandparent',
      stampId: 'post_sunflower',
      sealId: 'seal_gold',
      childName: 'Defne',
      stamped: true,
    });
  }
  return renderPostOfficeDeskStageSvg({
    sceneId: 'pastel_letter_desk',
    recipientId: 'mom',
    stampId: 'post_butterfly',
    sealId: 'seal_berry',
    childName: 'Defne',
    stamped: true,
  });
}

/**
 * Generates a downloadable 1200x800 personalized Storybook Love Letter & Postage Stamp Card (.svg).
 * @param {{ childName?: string, recipientId?: string, stampId?: string, sealId?: string }} [opts]
 */
export function buildLoveLetterCardSvg(opts = {}) {
  const {
    childName = 'Defne',
    recipientId = 'mom',
    stampId = 'post_butterfly',
    sealId = 'seal_berry',
  } = opts;
  const fid = 'p93_letter_card_paper';
  const rec = LETTER_RECIPIENTS_4.find((r) => r.id === recipientId) || LETTER_RECIPIENTS_4[0];
  const seal = WAX_SEALS_4.find((s) => s.id === sealId) || WAX_SEALS_4[0];
  const safeName = escapeXml(childName || 'Minik Kâşif');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="${safeName} Sevgi Mektubu">
    <defs>${paperFilterDef(fid)}</defs>
    <g filter="url(#${fid})">
      <rect width="1200" height="800" fill="#F5EBDC"/>
      <rect x="44" y="44" width="1112" height="712" rx="40" fill="#FFFDF8" stroke="${INK}" stroke-width="5"/>
      <rect x="70" y="70" width="1060" height="660" rx="28" fill="none" stroke="#E0C9A6" stroke-width="3.5" stroke-dasharray="10 8"/>

      <!-- Postage Stamp & Postmark -->
      ${drawStampArt(stampId, 996, 198, 1.45)}
      <g stroke="#8C623F" stroke-width="3" fill="none" opacity="0.72">
        <circle cx="844" cy="198" r="42"/>
        <text x="844" y="194" text-anchor="middle" font-size="14" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">MASAL</text>
        <text x="844" y="212" text-anchor="middle" font-size="14" font-weight="800" fill="#8C623F" stroke="none" font-family="ui-rounded, system-ui, sans-serif">POSTA</text>
      </g>

      <text x="120" y="158" font-size="24" font-weight="800" fill="#8C6D53" font-family="ui-rounded, system-ui, sans-serif">BOYA · DUY · SÖYLE · SEVGİ MEKTUBU</text>
      <text x="120" y="256" font-size="48" font-weight="900" fill="${INK}" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.nameTr)},</text>
      <line x1="120" y1="286" x2="730" y2="286" stroke="#E2D5C3" stroke-width="4"/>

      <text x="120" y="392" font-size="32" font-weight="700" fill="#4B3E36" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteTr)}</text>
      <text x="120" y="454" font-size="24" font-weight="600" fill="#78685D" font-family="ui-rounded, system-ui, sans-serif">${escapeXml(rec.noteEn)}</text>

      <line x1="120" y1="534" x2="960" y2="534" stroke="#E2D5C3" stroke-width="3"/>
      <text x="120" y="624" font-size="34" font-weight="900" fill="#8C623F" font-family="ui-rounded, system-ui, sans-serif">Kocaman sevgilerle, ${safeName}</text>

      <!-- Wax Seal Bottom Right -->
      <g transform="translate(980, 608)">
        <circle cx="0" cy="0" r="62" fill="${seal.fill}" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="0" cy="0" r="46" fill="none" stroke="#FAF4E8" stroke-width="3.2" opacity="0.85"/>
        <path d="M0,26 C-26,8 -30,-14 -14,-24 C-6,-28 -1,-22 0,-14 C1,-22 6,-28 14,-24 C30,-14 26,8 0,26 Z" fill="#FAF4E8"/>
      </g>
    </g>
  </svg>`;
}

export function playStampThumpCue(soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [330, 523.25].forEach((freq, i) => {
      const t = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {
    // Ignore audio errors
  }
}

export function speakPostLetterLine(text, lang = 'tr', soundOn = true) {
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

export function exportAllPack93Svgs() {
  const out = {};
  for (const sc of POSTOFFICE_SCENES_2) {
    out[`scene-${sc.id}.svg`] = renderPostOfficeSceneSvg(sc.id);
  }
  for (const st of POSTAGE_STAMPS_4) {
    out[`stamp-${st.id}.svg`] = renderPostageStampSvg(st.id);
  }
  for (const sl of WAX_SEALS_4) {
    out[`seal-${sl.id}.svg`] = renderWaxSealSvg(sl.id);
  }
  return out;
}
