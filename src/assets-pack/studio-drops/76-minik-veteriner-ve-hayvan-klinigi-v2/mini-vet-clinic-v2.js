// Paket 76: Minik Veteriner & Hayvan Bakım Kliniği UI Seti v2 (10 Art Bible SVG + Canlı Bakım Sahnesi + WebAudio)
// Art Bible: #3D322C mürekkep kontur, _paper kâğıt greni, sıcak pastel guaj dolgu, sıfır sert neon

const INK = '#3D322C';

function paperDefs(uid) {
  return `<defs>
    <filter id="${uid}_paper" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" seed="76" result="n"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.20  0 0 0 0 0.17  0 0 0 0.045 0" in="n" result="g"/>
      <feComposite in="g" in2="SourceGraphic" operator="atop"/>
    </filter>
  </defs>`;
}

export const VET_SCENES_2 = [
  {
    id: 'scene_sunny_vet_clinic',
    tr: 'Güneşli Minik Veteriner Kliniği',
    en: 'Sunny Little Vet Clinic',
  },
  {
    id: 'scene_cozy_pet_corner',
    tr: 'Sıcak Pati Dinlenme Köşesi',
    en: 'Cozy Paw Rest Corner',
  },
];

export const VET_PATIENTS_4 = [
  {
    id: 'pet_cat_pamuk',
    tr: 'Kedi Pamuk',
    en: 'Cotton the Kitten',
    moodNeedTr: 'Pamuk biraz üşümüş; kalbini dinleyip tüylerini tarayalım!',
    healedTr: 'Miyav! Çok rahatladım, teşekkürler minik veteriner!',
    healedEn: 'Meow! I feel so cozy now, thank you little vet!',
    coat: '#F7E7D4',
    accent: '#E07A5F',
  },
  {
    id: 'pet_dog_findik',
    tr: 'Köpek Fındık',
    en: 'Hazelnut the Puppy',
    moodNeedTr: 'Fındık parkta koşarken patisini incitmiş; yıldızlı yara bandı verelim!',
    healedTr: 'Hav hav! Patim iyileşti, kuyruğum mutlulukla sallanıyor!',
    healedEn: 'Woof! My paw feels all better, my tail is wagging!',
    coat: '#D9A773',
    accent: '#558B65',
  },
  {
    id: 'pet_bird_citir',
    tr: 'Kuş Çıtır',
    en: 'Chirp the Little Bird',
    moodNeedTr: 'Çıtır çok uzun uçmuş; ılık ikram ve yumuşak bakıma ihtiyacı var!',
    healedTr: 'Cik cik! Kanatlarım güçlendi, şimdi şarkı söyleyebilirim!',
    healedEn: 'Chirp chirp! My wings feel strong and happy again!',
    coat: '#89BED4',
    accent: '#E6B64E',
  },
  {
    id: 'pet_bunny_karamel',
    tr: 'Tavşan Karamel',
    en: 'Caramel the Bunny',
    moodNeedTr: 'Karamel’in uzun kulakları taranmak ve çıtır havuç istiyor!',
    healedTr: 'Zıp zıp! Kulaklarım yumuşacık oldu, harika bir bakımdı!',
    healedEn: 'Hop hop! My ears feel so soft, what a gentle checkup!',
    coat: '#EBC8A4',
    accent: '#9A7BB8',
  },
];

export const VET_TOOLS_4 = [
  {
    id: 'tool_stethoscope',
    tr: 'Stetoskop',
    en: 'Stethoscope',
    actionTr: 'Güm-güm! Kalbi çok sağlıklı ve sakin atıyor.',
    accent: '#5B84B1',
    cue: 'heartbeat',
  },
  {
    id: 'tool_soft_brush',
    tr: 'Yumuşak Tarak',
    en: 'Soft Brush',
    actionTr: 'Fırç-fırç! Tüyleri bulut gibi yumuşacık oldu.',
    accent: '#D98A4E',
    cue: 'brush',
  },
  {
    id: 'tool_star_bandage',
    tr: 'Yıldız Yara Bandı',
    en: 'Star Bandage',
    actionTr: 'Pıt! Altın yıldızlı bant patisini sıcacık sardı.',
    accent: '#E07A5F',
    cue: 'bandage',
  },
  {
    id: 'tool_warm_treat',
    tr: 'Ilık İkram',
    en: 'Warm Treat',
    actionTr: 'Nefis! Ilık süt ve çıtır havuçla enerjisi yerine geldi.',
    accent: '#558B65',
    cue: 'treat',
  },
];

export function renderVetClinicSceneSvg(sceneId = 'scene_sunny_vet_clinic', uid = 'vet76_sc') {
  const isCorner = sceneId === 'scene_cozy_pet_corner';
  const wallTop = isCorner ? '#F5E8D5' : '#FAF3E6';
  const wallBot = isCorner ? '#E8D5BA' : '#EFE2CE';
  const windowSky = isCorner ? '#D9EAF2' : '#CFE7F5';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${sceneId}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect width="640" height="360" fill="${wallTop}"/>
      <rect y="220" width="640" height="140" fill="${wallBot}"/>
      <line x1="0" y1="220" x2="640" y2="220" stroke="${INK}" stroke-width="3"/>
      <!-- Arched sunny clinic window -->
      <path d="M70 190 V95 A65 65 0 0 1 200 95 V190 Z" fill="${windowSky}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="156" cy="84" r="20" fill="#F6D472" stroke="${INK}" stroke-width="2.5"/>
      <path d="M84 150 Q112 125 144 148 T196 144 V190 H70 V155 Z" fill="#A6C89B" stroke="${INK}" stroke-width="2.5"/>
      <line x1="135" y1="30" x2="135" y2="190" stroke="${INK}" stroke-width="3"/>
      <line x1="70" y1="125" x2="200" y2="125" stroke="${INK}" stroke-width="3"/>
      <!-- Clinic heart-paw wall plaque -->
      <rect x="260" y="44" width="124" height="72" rx="18" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M322 96 C304 82 296 72 296 64 C296 56 303 52 310 52 C316 52 320 56 322 60 C324 56 328 52 334 52 C341 52 348 56 348 64 C348 72 340 82 322 96 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="322" cy="74" r="5" fill="#FFFDF9"/>
      <!-- Wooden shelf with jars & folded towels -->
      <rect x="435" y="106" width="150" height="12" rx="6" fill="#C99A6B" stroke="${INK}" stroke-width="3"/>
      <rect x="452" y="64" width="32" height="42" rx="8" fill="#CFE7D5" stroke="${INK}" stroke-width="2.6"/>
      <rect x="458" y="54" width="20" height="10" rx="4" fill="#E6B64E" stroke="${INK}" stroke-width="2.4"/>
      <rect x="498" y="76" width="68" height="30" rx="8" fill="#F2C6B6" stroke="${INK}" stroke-width="2.6"/>
      <line x1="498" y1="91" x2="566" y2="91" stroke="${INK}" stroke-width="2.2"/>
      <!-- Examination / cozy wooden table -->
      <rect x="148" y="218" width="344" height="24" rx="10" fill="#D5A678" stroke="${INK}" stroke-width="3.5"/>
      <rect x="176" y="242" width="24" height="96" rx="8" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <rect x="440" y="242" width="24" height="96" rx="8" fill="#B8875A" stroke="${INK}" stroke-width="3.2"/>
      <!-- Soft pastel cushion on table -->
      <ellipse cx="320" cy="214" rx="116" ry="20" fill="${isCorner ? '#F6D48A' : '#D9ECE2'}" stroke="${INK}" stroke-width="3.2"/>
      <!-- Potted leaf plant -->
      <path d="M540 278 H592 L584 328 H548 Z" fill="#D47E5B" stroke="${INK}" stroke-width="3"/>
      <path d="M566 278 C550 245 538 232 544 218 C556 226 566 248 566 278 Z" fill="#7AB083" stroke="${INK}" stroke-width="2.6"/>
      <path d="M566 278 C582 242 598 228 594 212 C578 224 568 248 566 278 Z" fill="#5D9669" stroke="${INK}" stroke-width="2.6"/>
      <!-- Warm woven rug -->
      <ellipse cx="320" cy="326" rx="180" ry="22" fill="#E8C69C" stroke="${INK}" stroke-width="2.8"/>
      <ellipse cx="320" cy="326" rx="132" ry="12" fill="none" stroke="#C86D4A" stroke-width="2.4" stroke-dasharray="10 8"/>
    </g>
  </svg>`;
}

export function renderVetPatientSvg(petId = 'pet_cat_pamuk', healed = true, uid = 'vet76_pet') {
  const pet = VET_PATIENTS_4.find((p) => p.id === petId) || VET_PATIENTS_4[0];
  const mouth = healed
    ? `<path d="M88 118 Q100 130 112 118" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`
    : `<path d="M90 124 Q100 117 110 124" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const eyes = healed
    ? `<path d="M74 96 Q81 88 88 96" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M112 96 Q119 88 126 96" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`
    : `<circle cx="81" cy="96" r="5" fill="${INK}"/><circle cx="119" cy="96" r="5" fill="${INK}"/>
       <circle cx="83" cy="94" r="1.7" fill="#FFFDF9"/><circle cx="121" cy="94" r="1.7" fill="#FFFDF9"/>`;

  let animalBody = '';
  if (pet.id === 'pet_cat_pamuk') {
    animalBody = `
      <path d="M58 84 L52 44 L86 64 Z" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M142 84 L148 44 L114 64 Z" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M62 76 L58 54 L78 65 Z" fill="#F2B8A6"/>
      <path d="M138 76 L142 54 L122 65 Z" fill="#F2B8A6"/>
      <ellipse cx="100" cy="148" rx="42" ry="32" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <path d="M140 154 C166 152 172 126 156 118" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M140 154 C166 152 172 126 156 118" fill="none" stroke="${pet.coat}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="42" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <polygon points="95,108 105,108 100,114" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
      <line x1="56" y1="106" x2="72" y2="108" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="58" y1="115" x2="73" y2="114" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="144" y1="106" x2="128" y2="108" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="142" y1="115" x2="127" y2="114" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    `;
  } else if (pet.id === 'pet_dog_findik') {
    animalBody = `
      <ellipse cx="56" cy="98" rx="16" ry="30" transform="rotate(14 56 98)" fill="#A87449" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="144" cy="98" rx="16" ry="30" transform="rotate(-14 144 98)" fill="#A87449" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="148" rx="44" ry="32" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="98" r="42" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="114" rx="22" ry="15" fill="#F8E7D2" stroke="${INK}" stroke-width="2.4"/>
      <ellipse cx="100" cy="107" rx="7" ry="5" fill="${INK}"/>
    `;
  } else if (pet.id === 'pet_bird_citir') {
    animalBody = `
      <path d="M94 56 Q102 36 112 52 Q118 40 122 58" fill="#E6B64E" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="100" cy="118" rx="48" ry="50" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="134" rx="30" ry="26" fill="#F8EEDB"/>
      <path d="M52 114 C36 124 38 148 58 144" fill="#6AA5BD" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M148 114 C164 124 162 148 142 144" fill="#6AA5BD" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="92,108 108,108 100,120" fill="#E69D45" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="88" y1="168" x2="88" y2="182" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="112" y1="168" x2="112" y2="182" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    `;
  } else {
    animalBody = `
      <ellipse cx="78" cy="48" rx="13" ry="34" transform="rotate(-10 78 48)" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="122" cy="48" rx="13" ry="34" transform="rotate(10 122 48)" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="78" cy="50" rx="6" ry="22" transform="rotate(-10 78 50)" fill="#F3C2B4"/>
      <ellipse cx="122" cy="50" rx="6" ry="22" transform="rotate(10 122 50)" fill="#F3C2B4"/>
      <ellipse cx="100" cy="148" rx="42" ry="30" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <circle cx="100" cy="102" r="40" fill="${pet.coat}" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="110" rx="5.5" ry="4" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
    `;
  }

  const hearts = healed
    ? `<path d="M158 58 C151 52 147 47 147 43 C147 39 150 37 153 37 C155 37 157 39 158 41 C159 39 161 37 163 37 C166 37 169 39 169 43 C169 47 165 52 158 58 Z" fill="#E07A5F" stroke="${INK}" stroke-width="2"/>
       <circle cx="44" cy="64" r="5" fill="#F2C864" stroke="${INK}" stroke-width="2"/>`
    : `<rect x="116" y="136" width="26" height="11" rx="5" transform="rotate(-18 129 141)" fill="#F5D98E" stroke="${INK}" stroke-width="2.2"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${pet.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <circle cx="100" cy="104" r="82" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="104" r="72" fill="${pet.accent}" opacity="0.13"/>
      ${animalBody}
      ${eyes}
      <circle cx="72" cy="110" r="6" fill="#F0A393" opacity="0.55"/>
      <circle cx="128" cy="110" r="6" fill="#F0A393" opacity="0.55"/>
      ${pet.id === 'pet_bird_citir' ? '' : mouth}
      ${hearts}
    </g>
  </svg>`;
}

export function renderVetToolSvg(toolId = 'tool_stethoscope', uid = 'vet76_tool') {
  const tool = VET_TOOLS_4.find((t) => t.id === toolId) || VET_TOOLS_4[0];
  let glyph = '';
  if (tool.id === 'tool_stethoscope') {
    glyph = `
      <path d="M56 54 V92 A34 34 0 0 0 124 92 V54" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M56 54 V92 A34 34 0 0 0 124 92 V54" fill="none" stroke="#6B98C7" stroke-width="3" stroke-linecap="round"/>
      <circle cx="56" cy="52" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <circle cx="124" cy="52" r="7" fill="#FFFDF9" stroke="${INK}" stroke-width="3"/>
      <path d="M90 126 V142 C90 156 128 158 136 140" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="140" cy="134" r="18" fill="#E6B64E" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="140" cy="134" r="9" fill="#FFFDF9" stroke="${INK}" stroke-width="2.4"/>
    `;
  } else if (tool.id === 'tool_soft_brush') {
    glyph = `
      <rect x="88" y="106" width="24" height="58" rx="11" fill="#D59E6A" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="100" cy="76" rx="38" ry="30" fill="#E07A5F" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="100" cy="76" rx="26" ry="19" fill="#F8E7D2" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="88" cy="72" r="3" fill="${INK}"/><circle cx="100" cy="68" r="3" fill="${INK}"/><circle cx="112" cy="72" r="3" fill="${INK}"/>
      <circle cx="92" cy="82" r="3" fill="${INK}"/><circle cx="108" cy="82" r="3" fill="${INK}"/>
    `;
  } else if (tool.id === 'tool_star_bandage') {
    glyph = `
      <rect x="38" y="76" width="124" height="48" rx="24" transform="rotate(-18 100 100)" fill="#F3C79B" stroke="${INK}" stroke-width="3.4"/>
      <rect x="76" y="79" width="48" height="42" rx="8" transform="rotate(-18 100 100)" fill="#FFFDF9" stroke="${INK}" stroke-width="2.6"/>
      <polygon points="100,84 104,94 115,94 106,101 109,112 100,105 91,112 94,101 85,94 96,94" fill="#E6B64E" stroke="${INK}" stroke-width="2.2"/>
    `;
  } else {
    glyph = `
      <path d="M52 114 H148 L138 152 H62 Z" fill="#81B29A" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="114" rx="48" ry="12" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <path d="M74 96 L124 78 L116 112 Z" fill="#E68A47" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M124 78 C134 64 148 64 146 76 C138 80 132 82 124 78 Z" fill="#5D9669" stroke="${INK}" stroke-width="2.6"/>
      <path d="M84 62 Q88 52 84 44" fill="none" stroke="#C86D4A" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M100 58 Q104 48 100 40" fill="none" stroke="#C86D4A" stroke-width="2.6" stroke-linecap="round"/>
    `;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${tool.tr}">
    ${paperDefs(uid)}
    <g filter="url(#${uid}_paper)">
      <rect x="14" y="14" width="172" height="172" rx="34" fill="#FFFDF9" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="100" cy="100" r="66" fill="${tool.accent}" opacity="0.12"/>
      ${glyph}
    </g>
  </svg>`;
}

export function renderVetCareStageSvg(petId = 'pet_cat_pamuk', careSteps = 0, uid = 'vet76_stage') {
  const healed = careSteps >= 3;
  const baseScene = renderVetClinicSceneSvg('scene_sunny_vet_clinic', `${uid}_bg`);
  const petSvg = renderVetPatientSvg(petId, healed, `${uid}_pet`);
  const innerPet = petSvg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const progressStars = [0, 1, 2]
    .map((idx) => {
      const filled = idx < careSteps;
      const cx = 278 + idx * 42;
      return `<polygon points="${cx},132 ${cx + 5},144 ${cx + 18},144 ${cx + 8},152 ${cx + 12},164 ${cx},156 ${cx - 12},164 ${cx - 8},152 ${cx - 18},144 ${cx - 5},144" fill="${filled ? '#F2C864' : '#EDE4D6'}" stroke="${INK}" stroke-width="2.4"/>`;
    })
    .join('');

  return baseScene.replace(
    '</svg>',
    `<g transform="translate(232, 124) scale(0.88)">${innerPet}</g>
     <g>${progressStars}</g>
    </svg>`,
  );
}

export function playVetClinicCue(kind = 'heartbeat') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      kind === 'heartbeat'
        ? [
            { f: 164.81, t: 0, d: 0.14 },
            { f: 196.0, t: 0.18, d: 0.16 },
          ]
        : kind === 'healed'
          ? [
              { f: 523.25, t: 0, d: 0.18 },
              { f: 659.25, t: 0.14, d: 0.18 },
              { f: 783.99, t: 0.28, d: 0.28 },
              { f: 1046.5, t: 0.44, d: 0.36 },
            ]
          : [
              { f: 440.0, t: 0, d: 0.16 },
              { f: 587.33, t: 0.13, d: 0.22 },
            ];
    seq.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'heartbeat' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.11, now + n.t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.04);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1100);
  } catch {
    // AudioContext blocked or unavailable
  }
}
