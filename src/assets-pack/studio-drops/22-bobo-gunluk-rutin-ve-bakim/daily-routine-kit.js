/**
 * Boya · Duy · Söyle — Studio Drop Paket 22: Bobo'nun Sabah-Akşam Neşeli Rutinleri
 * Dosya: src/assets-pack/studio-drops/22-bobo-gunluk-rutin-ve-bakim/daily-routine-kit.js
 *
 * 3–7 yaş için günlük öz-bakımı eğlenceli oyuna çeviren paket:
 * - 8 Etkileşimli Rutin Adımı & Aracı (260×260 SVG, sabah/akşam kategorisi + Web Audio neşeli ses efekti)
 * - 2 adet 16:9 Ev İçi Sıcak Sahne (Köpüklü Banyo Köşesi & Sıcak Masal Odası)
 * - 4 adet Rutin Başarı Madalyonu (240×240 SVG)
 */

export const ROUTINE_STEPS_8 = Object.freeze([
  { id: 'toothbrush', fileName: 'routine-toothbrush.svg', trName: 'Köpüklü Diş Fırçası', enName: 'Sparkle Brush', period: 'both', verbTr: 'Fırçala!', cheerTr: 'Fırç-fırç! İnci gibi pırıl pırıl dişler!', motion: 'tool_action', badgeId: 'sparkle_teeth', freqHz: 523.25 },
  { id: 'bubble_soap', fileName: 'routine-bubble-soap.svg', trName: 'Baloncuklu Sabun', enName: 'Bubble Soap', period: 'both', verbTr: 'Ellerini Yıka!', cheerTr: 'Şıp-şap! Köpükler dans ediyor, eller tertemiz!', motion: 'giggle_wiggle', badgeId: 'clean_hands', freqHz: 587.33 },
  { id: 'warm_towel', fileName: 'routine-warm-towel.svg', trName: 'Yumuşak Havlu', enName: 'Cozy Towel', period: 'morning', verbTr: 'Kurulan!', cheerTr: 'Puf puf yumuşacık havluyla kurulandık!', motion: 'warm_hug', badgeId: 'clean_hands', freqHz: 659.25 },
  { id: 'sunny_breakfast', fileName: 'routine-sunny-breakfast.svg', trName: 'Güneşli Kahvaltı', enName: 'Sunny Breakfast', period: 'morning', verbTr: 'Enerji Al!', cheerTr: 'Mmm! Güne süper enerjiyle başladık!', motion: 'joy_bounce', badgeId: 'sparkle_teeth', freqHz: 698.46 },
  { id: 'toy_basket', fileName: 'routine-toy-basket.svg', trName: 'Oyuncak Sepeti', enName: 'Toy Basket', period: 'evening', verbTr: 'Odanı Topla!', cheerTr: 'Basket! Bütün oyuncaklar yuvasına yerleşti!', motion: 'clap_dance', badgeId: 'tidy_room', freqHz: 783.99 },
  { id: 'cozy_pajamas', fileName: 'routine-cozy-pajamas.svg', trName: 'Yıldızlı Pijama', enName: 'Starry Pajamas', period: 'evening', verbTr: 'Pijamanı Giy!', cheerTr: 'Yıldızlı pijamalarla çok rahat olduk!', motion: 'joy_bounce', badgeId: 'dream_keeper', freqHz: 440.0 },
  { id: 'story_lamp', fileName: 'routine-story-lamp.svg', trName: 'Gece Lambası', enName: 'Story Lamp', period: 'evening', verbTr: 'Işığı Kıs!', cheerTr: 'Sıcak fener ışığı odayı huzurla sardı.', motion: 'curious_lean', badgeId: 'dream_keeper', freqHz: 392.0 },
  { id: 'goodnight_pillow', fileName: 'routine-goodnight-pillow.svg', trName: 'Bulut Yastık', enName: 'Cloud Pillow', period: 'evening', verbTr: 'Tatlı Rüyalar!', cheerTr: 'Ohhh... İyi geceler dostum, yarın görüşürüz!', motion: 'sleepy_yawn', badgeId: 'dream_keeper', freqHz: 329.63 },
]);

export const HOME_SCENES_2 = Object.freeze([
  { id: 'bubble_bath', fileName: 'home-bubble-bath.svg', trName: 'Köpüklü Banyo Köşesi', enName: 'Bubble Wash Corner' },
  { id: 'cozy_bedroom', fileName: 'home-cozy-bedroom.svg', trName: 'Sıcak Masal Odası', enName: 'Cozy Storybook Room' },
]);

export const ROUTINE_BADGES_4 = Object.freeze([
  { id: 'sparkle_teeth', fileName: 'badge-sparkle-teeth.svg', trName: 'Pırıl Pırıl Diş Yıldızı', enName: 'Sparkle Smile Star' },
  { id: 'clean_hands', fileName: 'badge-clean-hands.svg', trName: 'Köpük Kahramanı', enName: 'Bubble Hero' },
  { id: 'tidy_room', fileName: 'badge-tidy-room.svg', trName: 'Düzenli Oda Yıldızı', enName: 'Tidy Room Star' },
  { id: 'dream_keeper', fileName: 'badge-dream-keeper.svg', trName: 'Tatlı Rüya Bekçisi', enName: 'Sweet Dream Keeper' },
]);

let routineAudioCtx = null;

/**
 * Rutin tamamlandığında çocuk dostu kutlama tınısı çalar (Web Audio API).
 * @param {number} [baseHz]
 */
export function playRoutineCheerCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!routineAudioCtx) routineAudioCtx = new Ctx();
  if (routineAudioCtx.state === 'suspended') routineAudioCtx.resume().catch(() => {});

  const now = routineAudioCtx.currentTime;
  [1, 1.25, 1.5].forEach((m, idx) => {
    const osc = routineAudioCtx.createOscillator();
    const gain = routineAudioCtx.createGain();
    const st = now + idx * 0.08;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(routineAudioCtx.destination);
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
 * 8 Etkileşimli Rutin Aracı SVG üreticisi (260×260).
 * @param {'toothbrush'|'bubble_soap'|'warm_towel'|'sunny_breakfast'|'toy_basket'|'cozy_pajamas'|'story_lamp'|'goodnight_pillow'} stepId
 * @param {{ uid?: string }} [options]
 */
export function renderRoutineStepSvg(stepId = 'toothbrush', { uid = 'p22r' } = {}) {
  const u = `${uid}_${stepId}`;
  let art = '';
  switch (stepId) {
    case 'toothbrush':
      art = `<path d="M56 178 C84 156 154 108 194 82 C204 76 216 90 206 98 C164 128 96 176 68 196 C58 202 48 186 56 178 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
             <path d="M168 96 L196 78 L182 56 L154 74 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
             <path d="M150 66 C158 50 176 48 184 60 C196 54 206 68 194 78" fill="#81B29A" stroke="#3D322C" stroke-width="3"/>
             <circle cx="98" cy="108" r="12" fill="#EBF7FC" stroke="#3D322C" stroke-width="2.6"/><circle cx="76" cy="128" r="8" fill="#EBF7FC" stroke="#3D322C" stroke-width="2.4"/>`;
      break;
    case 'bubble_soap':
      art = `<path d="M68 144 C64 108 98 92 130 92 C162 92 196 108 192 144 C188 178 72 178 68 144 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="88" cy="80" r="16" fill="#EBF7FC" stroke="#3D322C" stroke-width="3"/>
             <circle cx="172" cy="76" r="12" fill="#EBF7FC" stroke="#3D322C" stroke-width="3"/>
             <circle cx="132" cy="64" r="10" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.8"/>`;
      break;
    case 'warm_towel':
      art = `<path d="M76 74 L184 74 L184 190 C166 198 148 184 130 192 C112 200 94 184 76 192 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M76 154 L184 154 M76 170 L184 170" stroke="#E07A5F" stroke-width="6"/>`;
      break;
    case 'sunny_breakfast':
      art = `<circle cx="130" cy="136" r="70" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="130" cy="136" r="52" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3"/>
             <circle cx="114" cy="126" r="18" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
             <path d="M148 112 C164 106 176 126 164 148 C152 162 138 148 148 112 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2"/>
             <path d="M98 164 C118 178 144 178 162 162" fill="none" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case 'toy_basket':
      art = `<circle cx="104" cy="100" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M134 78 L174 78 L174 118 L134 118 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M68 116 L192 116 L178 194 L82 194 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M76 146 L184 146 M80 172 L180 172" stroke="#8C5A3C" stroke-width="3.2"/>`;
      break;
    case 'cozy_pajamas':
      art = `<path d="M90 78 L170 78 L204 114 L182 136 L168 122 L168 194 L92 194 L92 122 L78 136 L56 114 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M130 112 L136 128 L152 130 L140 140 L144 156 L130 146 L116 156 L120 140 L108 130 L124 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>`;
      break;
    case 'story_lamp':
      art = `<path d="M88 128 L106 72 L154 72 L172 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M130 128 L130 178" stroke="#3D322C" stroke-width="8" stroke-linecap="round"/>
             <path d="M98 178 C98 164 162 164 162 178 L166 196 L94 196 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>`;
      break;
    default:
      art = `<path d="M62 118 C52 92 94 74 130 82 C166 74 208 92 198 118 C210 156 184 188 130 184 C76 188 50 156 62 118 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M130 104 L136 122 L154 124 L140 134 L144 152 L130 142 L116 152 L120 134 L106 124 L124 122 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.8"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="260" height="260" role="img" aria-label="${stepId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M130 18 C198 18 242 62 242 130 C242 198 198 242 130 242 C62 242 18 198 18 130 C18 62 62 18 130 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Ev İçi Sıcak Sahne SVG üreticisi (1280×720).
 * @param {'bubble_bath'|'cozy_bedroom'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderHomeSceneSvg(sceneId = 'bubble_bath', { uid = 'p22s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'cozy_bedroom') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="cozy_bedroom">
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_w" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F6F0E6"/><stop offset="100%" stop-color="#E7D9F0"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="url(#${u}_w)"/>
        <path d="M510 76 L770 76 L770 300 L510 300 Z" fill="#6E7EA8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="688" cy="148" r="34" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
        <path d="M0 490 L1280 490 L1280 720 L0 720 Z" fill="#E3C39D" stroke="#3D322C" stroke-width="4.2"/>
        <!-- Cozy storybook bed right -->
        <path d="M770 400 L1180 400 L1180 568 L770 568 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M792 380 C810 350 900 350 920 380 L920 426 L792 426 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.8"/>
        <!-- Round rug center -->
        <ellipse cx="440" cy="608" rx="220" ry="52" fill="#81B29A" opacity="0.5" stroke="#3D322C" stroke-width="3.6"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="bubble_bath">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_b" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#EBF7FC"/><stop offset="100%" stop-color="#D4ECF4"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_b)"/>
      <!-- Round mirror above sink -->
      <ellipse cx="640" cy="218" rx="156" ry="132" fill="#FFFDF7" stroke="#E39B5A" stroke-width="14"/>
      <ellipse cx="640" cy="218" rx="156" ry="132" fill="none" stroke="#3D322C" stroke-width="4"/>
      <!-- Wooden vanity & ceramic sink -->
      <path d="M0 472 L1280 472 L1280 720 L0 720 Z" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.5"/>
      <path d="M446 472 L834 472 C822 558 756 594 640 594 C524 594 458 558 446 472 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
      <!-- Soap bubbles floating -->
      <g fill="#FFFDF7" stroke="#6BA3BE" stroke-width="3" opacity="0.82">
        <circle cx="240" cy="220" r="24"/><circle cx="290" cy="176" r="14"/><circle cx="990" cy="210" r="26"/><circle cx="1044" cy="166" r="15"/>
      </g>
    </g>
  </svg>`;
}

/**
 * 4 Rutin Başarı Madalyonu SVG üreticisi (240×240).
 * @param {'sparkle_teeth'|'clean_hands'|'tidy_room'|'dream_keeper'} badgeId
 * @param {{ uid?: string }} [options]
 */
export function renderRoutineBadgeSvg(badgeId = 'sparkle_teeth', { uid = 'p22b' } = {}) {
  const u = `${uid}_${badgeId}`;
  const palette = {
    sparkle_teeth: '#F2CC8F',
    clean_hands: '#6BA3BE',
    tidy_room: '#81B29A',
    dream_keeper: '#B8A1D9',
  };
  const fill = palette[badgeId] || '#F2CC8F';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${badgeId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M88 158 L72 220 L108 202 L120 224 L132 202 L168 220 L152 158 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="120" cy="108" r="68" fill="${fill}" stroke="#3D322C" stroke-width="4.2"/>
    <circle cx="120" cy="108" r="52" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>
    <path d="M120 68 L131 94 L160 96 L138 114 L145 142 L120 126 L95 142 L102 114 L80 96 L109 94 Z" fill="${fill}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_ROUTINE_PACK22 = {
    ROUTINE_STEPS_8,
    HOME_SCENES_2,
    ROUTINE_BADGES_4,
    playRoutineCheerCue,
    renderRoutineStepSvg,
    renderHomeSceneSvg,
    renderRoutineBadgeSvg,
  };
}
