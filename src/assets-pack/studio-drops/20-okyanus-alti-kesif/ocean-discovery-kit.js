/**
 * Boya · Duy · Söyle — Studio Drop Paket 20: Bobo'nun Okyanus Altı Keşif & Hazine Avı
 * Dosya: src/assets-pack/studio-drops/20-okyanus-alti-kesif/ocean-discovery-kit.js
 *
 * - 8 gülümseyen deniz canlısı (300×300 SVG, sıfır korkutucu unsur, çift dilli ses & bilgi)
 * - 2 adet 16:9 Sualtı Sahnesi (Mercan Resifi & Işıltılı Akşam Lagünü)
 * - 6 adet gizli Okyanus Hazinesi (240×240 SVG — Hazine Avı oyunu)
 */

export const SEA_CREATURES_8 = Object.freeze([
  { id: 'whale', fileName: 'sea-whale.svg', trName: 'Mavi Balina', enName: 'Blue Whale', soundTr: 'Fışşş-blup!', factTr: 'Sırtından gökkuşağı gibi su fışkırtır!', freqHz: 220 },
  { id: 'octopus', fileName: 'sea-octopus.svg', trName: 'Dansçı Ahtapot', enName: 'Dancing Octopus', soundTr: 'Şıp-şap!', factTr: 'Sekiz koluyla aynı anda alkış yapabilir!', freqHz: 349 },
  { id: 'turtle', fileName: 'sea-turtle.svg', trName: 'Deniz Kaplumbağası', enName: 'Sea Turtle', soundTr: 'Süzül-süzül!', factTr: 'Sakin akıntılarda keyifle yüzer!', freqHz: 294 },
  { id: 'clownfish', fileName: 'sea-clownfish.svg', trName: 'Palyaço Balığı', enName: 'Clownfish', soundTr: 'Blup-blup!', factTr: 'Mercanların arasında saklambaç oynar!', freqHz: 587 },
  { id: 'seahorse', fileName: 'sea-seahorse.svg', trName: 'Sihirli Denizatı', enName: 'Seahorse', soundTr: 'Tık-tık!', factTr: 'Kıvrık kuyruğuyla yosunlara tutunur!', freqHz: 659 },
  { id: 'starfish', fileName: 'sea-starfish.svg', trName: 'Denizyıldızı', enName: 'Starfish', soundTr: 'Parla-parla!', factTr: 'Beş koluyla deniz tabanında parlar!', freqHz: 784 },
  { id: 'crab', fileName: 'sea-crab.svg', trName: 'Neşeli Yengeç', enName: 'Happy Crab', soundTr: 'Çıt-çıt!', factTr: 'Yana yana yürüyüp ritim tutar!', freqHz: 440 },
  { id: 'jellyfish', fileName: 'sea-jellyfish.svg', trName: 'Fener Denizanası', enName: 'Lantern Jelly', soundTr: 'Işıl-ışıl!', factTr: 'Gece lagününde fener gibi yumuşak parlar!', freqHz: 523 },
]);

export const OCEAN_SCENES_2 = Object.freeze([
  { id: 'coral_reef', fileName: 'ocean-coral-reef.svg', trName: 'Güneşli Mercan Resifi', enName: 'Sunny Coral Reef' },
  { id: 'twilight_lagoon', fileName: 'ocean-twilight-lagoon.svg', trName: 'Işıltılı Akşam Lagünü', enName: 'Glowing Twilight Lagoon' },
]);

export const OCEAN_TREASURES_6 = Object.freeze([
  { id: 'pearl_shell', fileName: 'tr-pearl-shell.svg', trName: 'İncili İstiridye', enName: 'Pearl Shell', funTr: 'Kabuk açıldı, içinden parlak inci çıktı!' },
  { id: 'message_bottle', fileName: 'tr-message-bottle.svg', trName: 'Masal Şişesi', enName: 'Story Bottle', funTr: 'Şişede "Gülümse dostum!" yazan çizim var!' },
  { id: 'rainbow_coral', fileName: 'tr-rainbow-coral.svg', trName: 'Gökkuşağı Mercanı', enName: 'Rainbow Coral', funTr: 'Mercan dokununca müzik kabarcığı çıkardı!' },
  { id: 'golden_compass', fileName: 'tr-golden-compass.svg', trName: 'Altın Pusula', enName: 'Golden Compass', funTr: 'Pusula en neşeli adayı gösteriyor!' },
  { id: 'shell_trumpet', fileName: 'tr-shell-trumpet.svg', trName: 'Kabuk Borazanı', enName: 'Shell Trumpet', funTr: 'Tuuu! Bütün balıklar selam verdi!' },
  { id: 'sunken_crown', fileName: 'tr-sunken-crown.svg', trName: 'Yıldız Tacı', enName: 'Star Crown', funTr: 'Okyanus şenliği tacı bulundu!' },
]);

let oceanAudioCtx = null;

/**
 * Yumuşak sualtı kabarcık tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
export function playOceanBubbleCue(baseHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!oceanAudioCtx) oceanAudioCtx = new Ctx();
  if (oceanAudioCtx.state === 'suspended') oceanAudioCtx.resume().catch(() => {});

  const now = oceanAudioCtx.currentTime;
  [1, 1.35].forEach((mult, idx) => {
    const osc = oceanAudioCtx.createOscillator();
    const gain = oceanAudioCtx.createGain();
    const st = now + idx * 0.09;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * mult * 0.85, st);
    osc.frequency.exponentialRampToValueAtTime(baseHz * mult * 1.45, st + 0.16);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.13, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
    osc.connect(gain);
    gain.connect(oceanAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.25);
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
 * 8 Deniz Canlısı SVG üreticisi (300×300).
 * @param {'whale'|'octopus'|'turtle'|'clownfish'|'seahorse'|'starfish'|'crab'|'jellyfish'} creatureId
 * @param {{ uid?: string }} [options]
 */
export function renderSeaCreatureSvg(creatureId = 'whale', { uid = 'p20c' } = {}) {
  const u = `${uid}_${creatureId}`;
  let art = '';
  const smile = (cx = 150, cy = 148) => `
    <circle cx="${cx - 16}" cy="${cy}" r="5" fill="#3D322C"/><circle cx="${cx + 16}" cy="${cy}" r="5" fill="#3D322C"/>
    <path d="M${cx - 8} ${cy + 12} C${cx - 2} ${cy + 20} ${cx + 6} ${cy + 20} ${cx + 10} ${cy + 12}" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;

  switch (creatureId) {
    case 'whale':
      art = `
        <path d="M136 96 C126 66 106 66 108 82 M148 96 C158 66 178 66 176 82" fill="none" stroke="#A6D8EC" stroke-width="6" stroke-linecap="round"/>
        <path d="M62 174 C56 122 108 98 158 106 C198 112 214 148 228 164 L250 144 C256 158 248 182 230 186 C216 218 82 222 62 174 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M72 184 C106 174 156 178 186 204 C144 218 86 212 72 184 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>
        <circle cx="112" cy="150" r="5.5" fill="#3D322C"/><path d="M98 168 C110 178 124 178 134 168" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    case 'octopus':
      art = `
        <path d="M84 186 C64 216 86 236 104 214 M112 192 C104 228 128 238 136 212 M164 192 C172 228 196 238 188 212 M198 186 C222 216 238 202 216 174" fill="none" stroke="#B8A1D9" stroke-width="14" stroke-linecap="round"/>
        <path d="M84 186 C64 216 86 236 104 214 M112 192 C104 228 128 238 136 212 M164 192 C172 228 196 238 188 212 M198 186 C222 216 238 202 216 174" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M88 150 C84 94 118 74 150 74 C182 74 216 94 212 150 C208 198 92 198 88 150 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2"/>
        ${smile(150, 144)}`;
      break;
    case 'turtle':
      art = `
        <path d="M88 156 C56 146 56 178 88 176 M212 156 C244 146 244 178 212 176" fill="#9DC9AF" stroke="#3D322C" stroke-width="4"/>
        <path d="M126 112 C126 84 174 84 174 112 C174 134 126 134 126 112 Z" fill="#9DC9AF" stroke="#3D322C" stroke-width="4"/>
        <path d="M84 172 C84 118 118 106 150 106 C182 106 216 118 216 172 C216 220 84 220 84 172 Z" fill="#6F9F85" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M124 146 L150 130 L176 146 L176 178 L150 194 L124 178 Z" fill="#F2CC8F" opacity="0.65" stroke="#3D322C" stroke-width="3"/>
        ${smile(150, 108)}`;
      break;
    case 'clownfish':
      art = `
        <path d="M196 150 L244 116 C252 140 252 162 244 186 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
        <path d="M62 152 C74 102 128 92 168 106 C204 118 214 144 210 154 C202 184 166 206 120 202 C82 198 58 176 62 152 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M114 102 C124 136 124 168 114 200 M158 106 C168 138 168 166 158 196" fill="none" stroke="#FFFDF7" stroke-width="14" stroke-linecap="round"/>
        <circle cx="94" cy="144" r="5.5" fill="#3D322C"/>`;
      break;
    case 'seahorse':
      art = `
        <path d="M150 76 C184 78 196 112 178 140 C162 166 188 184 174 212 C160 238 124 236 122 214 C120 198 142 194 146 208" fill="none" stroke="#F2CC8F" stroke-width="26" stroke-linecap="round"/>
        <path d="M150 76 C184 78 196 112 178 140 C162 166 188 184 174 212 C160 238 124 236 122 214" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
        <path d="M104 108 L138 102 L138 118 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
        <circle cx="150" cy="100" r="5" fill="#3D322C"/>`;
      break;
    case 'starfish':
      art = `
        <path d="M150 56 L174 114 L236 120 L188 160 L204 222 L150 188 L96 222 L112 160 L64 120 L126 114 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
        ${smile(150, 144)}`;
      break;
    case 'crab':
      art = `
        <path d="M88 126 C64 94 74 72 96 86 C86 98 92 108 104 106 M212 126 C236 94 226 72 204 86 C214 98 208 108 196 106" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M74 166 C74 124 110 108 150 108 C190 108 226 124 226 166 C226 206 190 218 150 218 C110 218 74 206 74 166 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
        ${smile(150, 162)}`;
      break;
    default:
      art = `
        <path d="M106 162 C98 196 114 214 104 236 M136 166 C132 200 144 218 138 242 M166 166 C170 200 158 218 164 242 M194 162 C202 196 186 214 196 236" fill="none" stroke="#B8A1D9" stroke-width="7" stroke-linecap="round"/>
        <path d="M80 146 C80 86 114 68 150 68 C186 68 220 86 220 146 C202 162 98 162 80 146 Z" fill="#D5C4EB" stroke="#3D322C" stroke-width="4.2"/>
        ${smile(150, 122)}`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="${creatureId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#EBF7FC"/><stop offset="100%" stop-color="#C8E6F2"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M150 20 C228 20 280 72 280 150 C280 228 228 280 150 280 C72 280 20 228 20 150 C20 72 72 20 150 20 Z" fill="url(#${u}_bg)" stroke="#9EC8DC" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Sualtı Sahnesi SVG üreticisi (1280×720).
 * @param {'coral_reef'|'twilight_lagoon'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderOceanSceneSvg(sceneId = 'coral_reef', { uid = 'p20s' } = {}) {
  const isTwilight = sceneId === 'twilight_lagoon';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sea" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isTwilight ? '#5A80A0' : '#9FD4E6'}"/>
      <stop offset="100%" stop-color="${isTwilight ? '#495C82' : '#589AB5'}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sea)"/>
    <!-- Soft sunbeams / twilight glow -->
    <path d="M220 0 L380 0 L520 520 L160 520 Z M780 0 L940 0 L1080 520 L720 520 Z" fill="${isTwilight ? '#B8A1D9' : '#FFFDF7'}" opacity="0.16"/>
    <!-- Sandy ocean floor -->
    <path d="M0 548 C280 494 640 568 960 518 C1120 494 1210 520 1280 542 L1280 720 L0 720 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
    <!-- Swaying kelp & friendly corals -->
    <path d="M122 574 C98 494 148 430 126 356 M168 584 C194 504 148 446 174 380 M1110 568 C1084 484 1142 426 1114 352" fill="none" stroke="#81B29A" stroke-width="18" stroke-linecap="round"/>
    <path d="M122 574 C98 494 148 430 126 356 M1110 568 C1084 484 1142 426 1114 352" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M258 566 C244 510 278 486 296 516 C312 480 352 496 338 566 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
    <path d="M926 560 C912 504 948 482 968 512 C986 476 1026 494 1012 560 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
    <!-- Rising bubbles -->
    <g fill="#FFFDF7" stroke="#3D322C" stroke-width="2.6" opacity="0.72">
      <circle cx="290" cy="240" r="14"/><circle cx="324" cy="196" r="9"/><circle cx="940" cy="216" r="16"/><circle cx="980" cy="168" r="10"/>
    </g>
  </g>
</svg>`;
}

/**
 * 6 Gizli Okyanus Hazinesi SVG üreticisi (240×240).
 * @param {'pearl_shell'|'message_bottle'|'rainbow_coral'|'golden_compass'|'shell_trumpet'|'sunken_crown'} trId
 * @param {{ uid?: string }} [options]
 */
export function renderOceanTreasureSvg(trId = 'pearl_shell', { uid = 'p20t' } = {}) {
  const u = `${uid}_${trId}`;
  let art = '';
  if (trId === 'pearl_shell') {
    art = `<path d="M58 148 C58 84 182 84 182 148 C166 172 74 172 58 148 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
           <circle cx="120" cy="138" r="22" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (trId === 'message_bottle') {
    art = `<path d="M98 62 L142 62 L138 96 C164 108 168 158 156 184 L84 184 C72 158 76 108 102 96 Z" fill="#DDF0F9" stroke="#3D322C" stroke-width="4"/>
           <path d="M104 48 L136 48 L136 66 L104 66 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="3.4"/>
           <path d="M102 122 L138 114 L144 166 L108 172 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>`;
  } else if (trId === 'rainbow_coral') {
    art = `<path d="M120 186 L120 96 M120 144 C92 134 78 108 86 84 M120 132 C148 122 162 96 154 74" fill="none" stroke="#E07A5F" stroke-width="18" stroke-linecap="round"/>
           <path d="M120 186 L120 96 M120 144 C92 134 78 108 86 84 M120 132 C148 122 162 96 154 74" fill="none" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (trId === 'golden_compass') {
    art = `<circle cx="120" cy="124" r="56" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="120" cy="124" r="42" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>
           <path d="M120 88 L132 124 L120 160 L108 124 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (trId === 'shell_trumpet') {
    art = `<path d="M62 152 C74 94 142 74 186 106 C174 156 124 184 62 152 Z" fill="#F4C7A8" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M102 104 C116 124 114 148 96 164 M134 96 C146 118 144 142 128 158" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  } else {
    art = `<path d="M62 166 L54 96 L94 128 L120 78 L146 128 L186 96 L178 166 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <circle cx="120" cy="142" r="10" fill="#6BA3BE" stroke="#3D322C" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${trId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#EBF7FC" stroke="#9EC8DC" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_OCEAN_PACK20 = {
    SEA_CREATURES_8,
    OCEAN_SCENES_2,
    OCEAN_TREASURES_6,
    playOceanBubbleCue,
    renderSeaCreatureSvg,
    renderOceanSceneSvg,
    renderOceanTreasureSvg,
  };
}
