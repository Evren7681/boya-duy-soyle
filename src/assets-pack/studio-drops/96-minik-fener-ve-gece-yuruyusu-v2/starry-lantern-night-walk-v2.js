// Paket 96 — Minik Fener & Yıldızlı Gece Yürüyüşü UI Seti v2
// Art Bible: #3D322C organic ink contours, _paper grain filter, 4 gentle night friends, 4 warm paper lanterns & downloadable 1200x800 Goodnight Lantern Card (.svg).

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

export const LANTERN_SCENES_2 = [
  {
    id: 'twilight_pine_trail',
    titleTr: 'Sıcak Alacakaranlık Çam Patikası',
    titleEn: 'Warm Twilight Pine Trail',
    subtitleTr: 'Sıcak kâğıt fenerinle gece dostlarına iyi geceler de ve hatıra kartını indir!',
  },
  {
    id: 'moonlight_meadow_path',
    titleTr: 'Ay Işıklı Huzurlu Gece Yolu',
    titleEn: 'Moonlight Peaceful Night Path',
    subtitleTr: 'Yıldızlı gökyüzü altında güven veren yumuşak fener ışığı.',
  },
];

export const LANTERN_COLORS_4 = [
  { id: 'honey_gold', nameTr: 'Bal Sarısı', nameEn: 'Honey Gold', fill: '#F4CE6A', glow: '#FFF3BD', trim: '#D98C45' },
  { id: 'peach_blush', nameTr: 'Şeftali Işığı', nameEn: 'Peach Glow', fill: '#F2A98E', glow: '#FFE5D9', trim: '#C96D56' },
  { id: 'lavender_mist', nameTr: 'Lavanta', nameEn: 'Lavender Mist', fill: '#BCA6E0', glow: '#EFE7FC', trim: '#7D6AA6' },
  { id: 'sea_mint', nameTr: 'Deniz Nanesi', nameEn: 'Sea Mint', fill: '#94CEB4', glow: '#E2F8EE', trim: '#5B987D' },
];

export const NIGHT_FRIENDS_4 = [
  {
    id: 'sleeping_hedgehog',
    nameTr: 'Uyuyan Kirpi',
    nameEn: 'Sleeping Hedgehog',
    x: 350,
    y: 540,
    lineTr: 'İyi geceler minik kirpi! Yumuşak yaprak yatağında tatlı rüyalar gör.',
    lineEn: 'Goodnight little hedgehog! Have sweet dreams in your leafy bed.',
  },
  {
    id: 'smiling_owl',
    nameTr: 'Gülümseyen Baykuş',
    nameEn: 'Smiling Owl',
    x: 590,
    y: 355,
    lineTr: 'İyi geceler güler yüzlü baykuş! Çam dalından yıldızlara ninni söylüyorsun.',
    lineEn: 'Goodnight smiling owl! You sing soft lullabies to the stars from the pine branch.',
  },
  {
    id: 'glowing_firefly',
    nameTr: 'Işıltılı Ateşböceği',
    nameEn: 'Glowing Firefly',
    x: 845,
    y: 425,
    lineTr: 'İyi geceler minik ateşböceği! Altın ışığın patikayı ne kadar sıcak yapıyor.',
    lineEn: 'Goodnight glowing firefly! Your warm golden light makes the trail so cozy.',
  },
  {
    id: 'moonflower',
    nameTr: 'Ay Çiçeği',
    nameEn: 'Moonflower',
    x: 1055,
    y: 535,
    lineTr: 'İyi geceler ay çiçeği! Yaprakların ay ışığında huzurla dinleniyor.',
    lineEn: 'Goodnight moonflower! Your petals rest peacefully in the soft moonlight.',
  },
];

function drawNightFriendGlyph(friendId, cx, cy, scale = 1, lit = true) {
  const op = lit ? 1 : 0.72;
  if (friendId === 'sleeping_hedgehog') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <ellipse cx="0" cy="14" rx="44" ry="26" fill="#9E765B" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="16" cy="20" rx="24" ry="18" fill="#F2DEC4" stroke="${INK}" stroke-width="3"/>
      <path d="M12,16 Q18,22 24,16" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="38" cy="20" r="4.5" fill="${INK}"/>
      <path d="M-24,-10 L-16,-18 L-6,-10 L4,-18 L12,-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }
  if (friendId === 'smiling_owl') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <ellipse cx="0" cy="10" rx="34" ry="38" fill="#A67E65" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="0" cy="18" rx="20" ry="22" fill="#F5E5CE"/>
      <circle cx="-12" cy="-4" r="11" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="12" cy="-4" r="11" fill="#FFFDF8" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-12" cy="-4" r="4" fill="${INK}"/>
      <circle cx="12" cy="-4" r="4" fill="${INK}"/>
      <polygon points="-5,6 5,6 0,14" fill="#F2CA5E" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="-24,-22 -14,-34 -6,-20" fill="#A67E65" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="24,-22 14,-34 6,-20" fill="#A67E65" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    </g>`;
  }
  if (friendId === 'glowing_firefly') {
    return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
      <circle cx="0" cy="12" r="${lit ? 38 : 22}" fill="#FCE588" opacity="${lit ? 0.42 : 0.2}"/>
      <ellipse cx="-16" cy="-12" rx="18" ry="11" fill="#E3F2FA" stroke="${INK}" stroke-width="2.6" transform="rotate(-24 -16 -12)"/>
      <ellipse cx="16" cy="-12" rx="18" ry="11" fill="#E3F2FA" stroke="${INK}" stroke-width="2.6" transform="rotate(24 16 -12)"/>
      <ellipse cx="0" cy="6" rx="14" ry="22" fill="#F6D565" stroke="${INK}" stroke-width="3"/>
      <circle cx="0" cy="-14" r="11" fill="#6E5A50" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="-4" cy="-15" r="2.2" fill="#FFFDF8"/>
      <circle cx="4" cy="-15" r="2.2" fill="#FFFDF8"/>
    </g>`;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})" opacity="${op}">
    <path d="M0,42 L0,8" stroke="#6E9E76" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="-14" cy="24" rx="14" ry="7" fill="#79AD83" stroke="${INK}" stroke-width="2.4" transform="rotate(-22 -14 24)"/>
    <circle cx="0" cy="-20" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="18" cy="-4" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="-18" cy="-4" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="8" r="15" fill="#EDE4FA" stroke="${INK}" stroke-width="2.8"/>
    <circle cx="0" cy="-4" r="13" fill="#F6D565" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
}

function drawPaperLanternGlyph(lanternId, cx, cy, scale = 1) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === lanternId) || LANTERN_COLORS_4[0];
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <circle cx="0" cy="4" r="56" fill="${lan.glow}" opacity="0.32"/>
    <path d="M-16,-44 Q0,-64 16,-44" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
    <rect x="-20" y="-44" width="40" height="10" rx="5" fill="${lan.trim}" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="0" cy="4" rx="34" ry="42" fill="${lan.fill}" stroke="${INK}" stroke-width="3.6"/>
    <path d="M-14,-36 Q-24,4 -14,44 M14,-36 Q24,4 14,44" fill="none" stroke="${INK}" stroke-width="2.2" opacity="0.55"/>
    <rect x="-18" y="42" width="36" height="10" rx="5" fill="${lan.trim}" stroke="${INK}" stroke-width="3"/>
    <path d="M0,52 L0,68 M-6,62 L0,70 L6,62" fill="none" stroke="${lan.trim}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`;
}

/**
 * @param {{ lanternId?: string, activeFriendId?: string, visitedFriendIds?: string[], warmGlowBoost?: boolean }} [opts]
 */
export function renderLanternTrailStageSvg(opts = {}) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === opts.lanternId) || LANTERN_COLORS_4[0];
  const activeFriend = NIGHT_FRIENDS_4.find((f) => f.id === opts.activeFriendId) || NIGHT_FRIENDS_4[0];
  const visitedSet = new Set(Array.isArray(opts.visitedFriendIds) ? opts.visitedFriendIds : [activeFriend.id]);
  const glowR = opts.warmGlowBoost ? 235 : 185;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yıldızlı Gece Feneri Yürüyüşü Sahnesi">
    <defs>
      ${paperFilterDef('p96_stage_paper')}
      <linearGradient id="p96_twilight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3B4D70"/>
        <stop offset="58%" stop-color="#5A6E94"/>
        <stop offset="100%" stop-color="#8A9BB8"/>
      </linearGradient>
    </defs>
    <g filter="url(#p96_stage_paper)">
      <rect width="1280" height="720" fill="url(#p96_twilight)"/>

      <!-- Crescent Moon & Soft Stars -->
      <path d="M1070,84 A44,44 0 1,0 1104,154 A34,34 0 1,1 1070,84 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3.2"/>
      <g fill="#FFF5C8">
        <circle cx="195" cy="96" r="5"/>
        <circle cx="380" cy="72" r="4"/>
        <circle cx="565" cy="112" r="5.5"/>
        <circle cx="775" cy="80" r="4.5"/>
        <circle cx="925" cy="126" r="4"/>
        <circle cx="290" cy="168" r="3.5"/>
      </g>

      <!-- Gentle Pine Silhouette Hills -->
      <polygon points="555,215 628,410 482,410" fill="#46665C" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="105,270 185,480 25,480" fill="#4D6E62" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <polygon points="1165,245 1255,480 1075,480" fill="#46665C" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>

      <!-- Meadow & Cozy Winding Trail -->
      <path d="M0,475 Q390,415 790,470 T1280,455 L1280,720 L0,720 Z" fill="#527564" stroke="${INK}" stroke-width="3.6"/>
      <path d="M120,720 Q410,575 720,585 T1175,520 L1245,575 Q850,655 510,650 T250,720 Z" fill="#D5BC96" stroke="${INK}" stroke-width="3.2"/>

      <!-- Warm Lantern Halo Around Active Friend -->
      <circle cx="${activeFriend.x}" cy="${activeFriend.y}" r="${glowR}" fill="${lan.glow}" opacity="0.28"/>
      <circle cx="${activeFriend.x}" cy="${activeFriend.y}" r="${Math.round(glowR * 0.56)}" fill="${lan.fill}" opacity="0.22"/>

      <!-- All 4 Gentle Night Friends -->
      ${NIGHT_FRIENDS_4.map((f) => {
        const isLit = f.id === activeFriend.id || visitedSet.has(f.id);
        return drawNightFriendGlyph(f.id, f.x, f.y, f.id === activeFriend.id ? 1.12 : 0.92, isLit);
      }).join('')}

      <!-- Child's Warm Paper Lantern Hanging in Foreground -->
      <g transform="translate(175,455)">
        <line x1="-18" y1="-120" x2="48" y2="-80" stroke="#A46B43" stroke-width="8" stroke-linecap="round"/>
        <line x1="48" y1="-80" x2="48" y2="-44" stroke="${INK}" stroke-width="3"/>
        ${drawPaperLanternGlyph(lan.id, 48, 8, 1.05)}
      </g>

      <!-- Warm Story Plaque -->
      <g transform="translate(32,34)">
        <rect x="0" y="0" width="335" height="82" rx="20" fill="#FFFDF6" fill-opacity="0.92" stroke="${INK}" stroke-width="3.2"/>
        <text x="22" y="36" font-family="'Fredoka','Nunito',sans-serif" font-size="21" font-weight="700" fill="${INK}">${activeFriend.nameTr}</text>
        <text x="22" y="63" font-family="'Nunito',sans-serif" font-size="16" font-weight="700" fill="#6A5B50">Fener: ${lan.nameTr} · ${visitedSet.size}/4 Dost</text>
      </g>
    </g>
  </svg>`;
}

export function renderLanternSceneSvg(sceneId) {
  if (sceneId === 'moonlight_meadow_path') {
    return renderLanternTrailStageSvg({
      lanternId: 'lavender_mist',
      activeFriendId: 'glowing_firefly',
      visitedFriendIds: ['sleeping_hedgehog', 'smiling_owl', 'glowing_firefly', 'moonflower'],
      warmGlowBoost: true,
    });
  }
  return renderLanternTrailStageSvg({
    lanternId: 'honey_gold',
    activeFriendId: 'smiling_owl',
    visitedFriendIds: ['sleeping_hedgehog', 'smiling_owl'],
    warmGlowBoost: false,
  });
}

export function renderNightFriendSvg(friendId) {
  const f = NIGHT_FRIENDS_4.find((n) => n.id === friendId) || NIGHT_FRIENDS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${f.nameTr}">
    <defs>${paperFilterDef(`p96_nf_${f.id}_paper`)}</defs>
    <g filter="url(#p96_nf_${f.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#4D6085" stroke="${INK}" stroke-width="3.6"/>
      <circle cx="110" cy="110" r="68" fill="#FFF3BD" opacity="0.24"/>
      ${drawNightFriendGlyph(f.id, 110, 108, 1.25, true)}
    </g>
  </svg>`;
}

export function renderPaperLanternSvg(lanternId) {
  const lan = LANTERN_COLORS_4.find((l) => l.id === lanternId) || LANTERN_COLORS_4[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${lan.nameTr}">
    <defs>${paperFilterDef(`p96_lan_${lan.id}_paper`)}</defs>
    <g filter="url(#p96_lan_${lan.id}_paper)">
      <rect x="8" y="8" width="204" height="204" rx="28" fill="#46597E" stroke="${INK}" stroke-width="3.6"/>
      ${drawPaperLanternGlyph(lan.id, 110, 106, 1.18)}
    </g>
  </svg>`;
}

/**
 * @param {{ childName?: string, lanternId?: string, visitedFriendIds?: string[], cardsDownloaded?: number }} [opts]
 */
export function buildGoodnightLanternCardSvg(opts = {}) {
  const childName = escapeXml((opts.childName || 'Minik Kaşif').trim() || 'Minik Kaşif');
  const lan = LANTERN_COLORS_4.find((l) => l.id === opts.lanternId) || LANTERN_COLORS_4[0];
  const visitedIds = Array.isArray(opts.visitedFriendIds) && opts.visitedFriendIds.length > 0
    ? opts.visitedFriendIds
    : ['sleeping_hedgehog', 'smiling_owl'];
  const visitedFriends = NIGHT_FRIENDS_4.filter((f) => visitedIds.includes(f.id));
  const badgeNum = typeof opts.cardsDownloaded === 'number' ? opts.cardsDownloaded + 1 : 1;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" role="img" aria-label="İyi Geceler Fener Kartı">
    <defs>
      ${paperFilterDef('p96_card_paper')}
      <linearGradient id="p96_card_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3D4E73"/>
        <stop offset="100%" stop-color="#61759C"/>
      </linearGradient>
    </defs>
    <g filter="url(#p96_card_paper)">
      <rect width="1200" height="800" fill="#FAF5EA"/>
      <rect x="34" y="34" width="1132" height="732" rx="34" fill="url(#p96_card_sky)" stroke="${INK}" stroke-width="5"/>
      <rect x="54" y="54" width="1092" height="692" rx="24" fill="none" stroke="${lan.glow}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.7"/>

      <!-- Stars & Moon -->
      <path d="M1035,112 A42,42 0 1,0 1068,180 A32,32 0 1,1 1035,112 Z" fill="#FBE18C" stroke="${INK}" stroke-width="3"/>
      <circle cx="155" cy="128" r="5" fill="#FFF5C8"/>
      <circle cx="240" cy="100" r="4" fill="#FFF5C8"/>
      <circle cx="910" cy="116" r="5" fill="#FFF5C8"/>

      <!-- Center Paper Lantern -->
      ${drawPaperLanternGlyph(lan.id, 200, 390, 1.65)}

      <!-- Text Card Block -->
      <g transform="translate(370,130)">
        <rect x="0" y="0" width="710" height="445" rx="28" fill="#FFFDF7" stroke="${INK}" stroke-width="4"/>
        <text x="355" y="72" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#8A745E">BOYA · DUY · SÖYLE · GECE HATIRASI #${badgeNum}</text>
        <text x="355" y="138" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="48" font-weight="700" fill="${INK}">İyi Geceler, ${childName}!</text>
        <text x="355" y="186" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="23" font-weight="700" fill="#5D4D42">${escapeXml(lan.nameTr)} fenerin yıldızlı patikayı sıcacık aydınlattı.</text>
        <text x="355" y="222" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="20" font-weight="600" fill="#7B6B5F">Sweet dreams under a calm starry sky!</text>

        <!-- Visited Friends Row -->
        <g transform="translate(45,260)">
          <rect x="0" y="0" width="620" height="145" rx="20" fill="#F6EFE2" stroke="#E0D2BD" stroke-width="2.6"/>
          <text x="310" y="34" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="18" font-weight="700" fill="${INK}">İyi Geceler Dediğin Dostlar (${visitedFriends.length} / 4)</text>
          ${visitedFriends
            .map(
              (f, idx) =>
                `<g transform="translate(${105 + idx * 140}, 92)">
                  ${drawNightFriendGlyph(f.id, 0, -6, 0.56, true)}
                  <text x="0" y="38" text-anchor="middle" font-family="'Nunito',sans-serif" font-size="13" font-weight="700" fill="${INK}">${escapeXml(f.nameTr)}</text>
                </g>`,
            )
            .join('')}
        </g>
      </g>

      <text x="600" y="704" text-anchor="middle" font-family="'Fredoka','Nunito',sans-serif" font-size="22" font-weight="700" fill="#FFF7DC">Tatlı rüyalar ve huzurlu uykular dileriz · Paket 96</text>
    </g>
  </svg>`;
}

export function playLanternKalimbaCue(stopIndex = 0, soundOn = true) {
  if (!soundOn || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const notes = [392.0, 440.0, 523.25, 587.33];
    const startFreq = notes[stopIndex % notes.length];
    [startFreq, startFreq * 1.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = ctx.currentTime + i * 0.16;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // WebAudio blocked or unsupported
  }
}

export function speakLanternFriendLine(friendId, lang = 'tr', soundOn = true) {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const f = NIGHT_FRIENDS_4.find((n) => n.id === friendId) || NIGHT_FRIENDS_4[0];
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(lang === 'en' ? f.lineEn : f.lineTr);
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.88;
    utter.pitch = 1.02;
    window.speechSynthesis.speak(utter);
  } catch {
    // SpeechSynthesis unavailable
  }
}

export function exportAllLanternWalkSvgs() {
  const items = [];
  for (const s of LANTERN_SCENES_2) {
    items.push({
      filename: `scene_${s.id}.svg`,
      category: 'scene',
      label: s.titleTr,
      svg: renderLanternSceneSvg(s.id),
    });
  }
  for (const f of NIGHT_FRIENDS_4) {
    items.push({
      filename: `friend_${f.id}.svg`,
      category: 'night_friend',
      label: f.nameTr,
      svg: renderNightFriendSvg(f.id),
    });
  }
  for (const l of LANTERN_COLORS_4) {
    items.push({
      filename: `lantern_${l.id}.svg`,
      category: 'paper_lantern',
      label: l.nameTr,
      svg: renderPaperLanternSvg(l.id),
    });
  }
  return items;
}
