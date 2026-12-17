/**
 * Boya · Duy · Söyle — Studio Drop Paket 16: Bobo'nun Orman Müzik Grubu & Enstrüman Atölyesi
 * Dosya: src/assets-pack/studio-drops/16-orman-muzik-grubu/forest-band-kit.js
 *
 * "Duy" ayağının en neşeli hali:
 * - 8 dokununca çalan resimli kitap enstrümanı (300×300 SVG + Web Audio API sıcak nota sentezi)
 * - 2 adet 16:9 Konser Sahnesi (Gündüz Piknik Konseri & Akşam Fenerli Ninni Sahnesi)
 * - 4 adet "Bu Kimin Sesi?" kulak tahmin kartı (300×300 SVG)
 * - Art Bible: #3D322C yuvarlak uçlu organik cubic bezier konturlar, paper-grain dokusu, Calm Tech paleti
 */

export const INSTRUMENTS_8 = Object.freeze([
  {
    id: 'xylophone',
    fileName: 'inst-xylophone.svg',
    trName: 'Gökkuşağı Ksilofon',
    enName: 'Rainbow Xylophone',
    soundWordTr: 'Tın-tın-tın!',
    soundWordEn: 'Ting-ting-ting!',
    freqHz: 523.25, // C5
    wave: 'triangle',
    chordHz: [523.25, 659.25, 783.99],
    assignedDefault: 'bobo',
    accent: '#E07A5F',
  },
  {
    id: 'sugar_drum',
    fileName: 'inst-sugar-drum.svg',
    trName: 'Şeker Davul',
    enName: 'Sugar Drum',
    soundWordTr: 'Güm-büm-taka!',
    soundWordEn: 'Boom-bap-boom!',
    freqHz: 146.83, // D3
    wave: 'sine',
    chordHz: [146.83, 196.0],
    assignedDefault: 'pipo',
    accent: '#F2CC8F',
  },
  {
    id: 'forest_flute',
    fileName: 'inst-forest-flute.svg',
    trName: 'Orman Flütü',
    enName: 'Forest Flute',
    soundWordTr: 'Füü-lü-lü!',
    soundWordEn: 'Toot-loo-loo!',
    freqHz: 659.25, // E5
    wave: 'sine',
    chordHz: [659.25, 783.99],
    assignedDefault: 'lulu',
    accent: '#81B29A',
  },
  {
    id: 'star_ukulele',
    fileName: 'inst-star-ukulele.svg',
    trName: 'Yıldız Ukulele',
    enName: 'Star Ukulele',
    soundWordTr: 'Tıngır-mıngır!',
    soundWordEn: 'Strum-a-lum!',
    freqHz: 392.0, // G4
    wave: 'triangle',
    chordHz: [392.0, 493.88, 587.33],
    assignedDefault: 'toto',
    accent: '#E39B5A',
  },
  {
    id: 'bubble_piano',
    fileName: 'inst-bubble-piano.svg',
    trName: 'Kabarcık Piyano',
    enName: 'Bubble Piano',
    soundWordTr: 'Do-Re-Mi!',
    soundWordEn: 'Do-Re-Mi!',
    freqHz: 440.0, // A4
    wave: 'triangle',
    chordHz: [261.63, 329.63, 392.0, 523.25],
    assignedDefault: 'bobo',
    accent: '#6BA3BE',
  },
  {
    id: 'bell_tambourine',
    fileName: 'inst-bell-tambourine.svg',
    trName: 'Zilli Tef',
    enName: 'Bell Tambourine',
    soundWordTr: 'Şıngır-şıngır!',
    soundWordEn: 'Jingle-jangle!',
    freqHz: 880.0, // A5
    wave: 'sine',
    chordHz: [880.0, 1046.5],
    assignedDefault: 'pipo',
    accent: '#E07A5F',
  },
  {
    id: 'puff_accordion',
    fileName: 'inst-puff-accordion.svg',
    trName: 'Puf Akordeon',
    enName: 'Puff Accordion',
    soundWordTr: 'Vuu-vaa-vuu!',
    soundWordEn: 'Squeeze-wheeze!',
    freqHz: 329.63, // E4
    wave: 'triangle',
    chordHz: [329.63, 415.3, 493.88],
    assignedDefault: 'toto',
    accent: '#B8A1D9',
  },
  {
    id: 'berry_maracas',
    fileName: 'inst-berry-maracas.svg',
    trName: 'Çilek Marakas',
    enName: 'Berry Maracas',
    soundWordTr: 'Çıkı-çıkı-çak!',
    soundWordEn: 'Shake-shake-cha!',
    freqHz: 740.0,
    wave: 'sine',
    chordHz: [740.0, 987.77],
    assignedDefault: 'lulu',
    accent: '#E07A5F',
  },
]);

export const CONCERT_SCENES_2 = Object.freeze([
  {
    id: 'day_meadow',
    fileName: 'concert-day-meadow.svg',
    trName: 'Gündüz Piknik Konseri',
    enName: 'Sunny Meadow Concert',
    mode: 'day',
    bandSlots: [
      { charId: 'bobo', xPercent: 18, yPercent: 52 },
      { charId: 'pipo', xPercent: 40, yPercent: 54 },
      { charId: 'lulu', xPercent: 62, yPercent: 52 },
      { charId: 'toto', xPercent: 82, yPercent: 55 },
    ],
    hotspots: [
      { id: 'bunting', xPercent: 50, yPercent: 16, wordTr: 'Şenlik Bayrakları', wordEn: 'Festival Bunting', funTr: 'Bayraklar müzikle dalgalandı!' },
      { id: 'sun_smile', xPercent: 14, yPercent: 18, wordTr: 'Gülümseyen Güneş', wordEn: 'Smiling Sun', funTr: 'Güneş alkış tutuyor!' },
    ],
  },
  {
    id: 'night_lullaby',
    fileName: 'concert-night-lullaby.svg',
    trName: 'Akşam Fenerli Ninni Sahnesi',
    enName: 'Lantern Lullaby Stage',
    mode: 'night',
    bandSlots: [
      { charId: 'bobo', xPercent: 18, yPercent: 52 },
      { charId: 'pipo', xPercent: 40, yPercent: 54 },
      { charId: 'lulu', xPercent: 62, yPercent: 52 },
      { charId: 'toto', xPercent: 82, yPercent: 55 },
    ],
    hotspots: [
      { id: 'moon_cradle', xPercent: 84, yPercent: 18, wordTr: 'Hilal Ay', wordEn: 'Crescent Moon', funTr: 'Ay dede yumuşak bir ninni fısıldıyor.' },
      { id: 'fireflies', xPercent: 26, yPercent: 28, wordTr: 'Ateşböcekleri', wordEn: 'Fireflies', funTr: 'Ateşböcekleri ritimle parıldadı!' },
    ],
  },
]);

export const SOUND_QUIZ_CARDS_4 = Object.freeze([
  {
    id: 'songbird',
    fileName: 'quiz-songbird.svg',
    trName: 'Öten Saka Kuşu',
    enName: 'Forest Songbird',
    clueTr: 'Cik-cik-ciik! Sabah ağacın dalından kim şarkı söylüyor?',
    clueEn: 'Chirp-chirp! Who is singing from the morning branch?',
    notesHz: [1046.5, 1318.5, 1174.66, 1567.98],
  },
  {
    id: 'frog_croak',
    fileName: 'quiz-frog-croak.svg',
    trName: 'Gölet Kurbağası',
    enName: 'Pond Frog',
    clueTr: 'Vırak-vırak! Nilüfer yaprağının üstünde kim zıplıyor?',
    clueEn: 'Ribbit-ribbit! Who is hopping on the lily pad?',
    notesHz: [196.0, 246.94, 185.0],
  },
  {
    id: 'raindrops',
    fileName: 'quiz-raindrops.svg',
    trName: 'Şıp Şıp Yağmur',
    enName: 'Gentle Raindrops',
    clueTr: 'Şıp-şıp-şıp! Yapraklara yumuşacık dokunan kim?',
    clueEn: 'Pitter-patter! What taps softly on the leaves?',
    notesHz: [659.25, 587.33, 783.99, 523.25],
  },
  {
    id: 'wind_chime',
    fileName: 'quiz-wind-chime.svg',
    trName: 'Rüzgâr Çanı',
    enName: 'Wind Chime',
    clueTr: 'Çın-çın-çın! Esinti gelince kim tatlı tatlı çınlar?',
    clueEn: 'Ting-a-ling! What chimes softly in the breeze?',
    notesHz: [880.0, 1108.73, 1318.5, 1760.0],
  },
]);

let sharedAudioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Çocuk dostu yumuşak Web Audio API nota/akor sentezi (harici ses dosyası gerekmez).
 * @param {string} instrumentId
 * @param {{ lullaby?: boolean }} [options]
 */
export function playInstrumentNote(instrumentId, { lullaby = false } = {}) {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const inst = INSTRUMENTS_8.find((i) => i.id === instrumentId) || INSTRUMENTS_8[0];
  const now = ctx.currentTime;
  const scale = lullaby ? 0.5 : 1;

  inst.chordHz.forEach((hz, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = lullaby ? 'sine' : inst.wave;
    const start = now + idx * (lullaby ? 0.14 : 0.06);
    const dur = lullaby ? 0.65 : 0.38;

    if (inst.id === 'sugar_drum') {
      osc.frequency.setValueAtTime(hz * 1.45, start);
      osc.frequency.exponentialRampToValueAtTime(hz * 0.55, start + 0.22);
    } else {
      osc.frequency.setValueAtTime(hz * scale, start);
    }

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(lullaby ? 0.11 : 0.16, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.03);
  });
  return true;
}

/**
 * "Bu Kimin Sesi?" kartları için ayırt edici yumuşak melodi deseni çalar.
 * @param {string} quizId
 */
export function playSoundQuizCue(quizId) {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const card = SOUND_QUIZ_CARDS_4.find((c) => c.id === quizId) || SOUND_QUIZ_CARDS_4[0];
  const now = ctx.currentTime;
  card.notesHz.forEach((hz, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = card.id === 'frog_croak' ? 'triangle' : 'sine';
    const start = now + idx * 0.12;
    osc.frequency.setValueAtTime(hz, start);
    if (card.id === 'songbird') {
      osc.frequency.exponentialRampToValueAtTime(hz * 1.18, start + 0.09);
    }
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.32);
  });
  return true;
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 8 Resimli Kitap Enstrümanı SVG üreticisi (300×300).
 * @param {'xylophone'|'sugar_drum'|'forest_flute'|'star_ukulele'|'bubble_piano'|'bell_tambourine'|'puff_accordion'|'berry_maracas'} instrumentId
 * @param {{ uid?: string }} [options]
 */
export function renderInstrumentSvg(instrumentId = 'xylophone', { uid = 'p16i' } = {}) {
  const u = `${uid}_${instrumentId}`;
  let art = '';

  if (instrumentId === 'xylophone') {
    art = `
      <path d="M44 196 C46 184 254 166 258 178 L262 206 C262 216 48 232 42 220 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M56 122 C56 112 88 110 90 120 L94 218 C94 228 60 230 58 220 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M98 128 C98 118 128 116 130 126 L133 212 C133 222 102 224 100 214 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M138 134 C138 125 166 123 168 132 L170 206 C170 215 142 217 140 208 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M176 140 C176 131 202 130 204 139 L206 200 C206 209 180 211 178 202 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M212 146 C212 138 236 136 238 145 L240 194 C240 202 216 204 214 196 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M74 134 C78 134 78 140 74 140 C70 140 70 134 74 134 Z M114 140 C118 140 118 146 114 146 C110 146 110 140 114 140 Z M153 145 C157 145 157 151 153 151 C149 151 149 145 153 145 Z M190 150 C194 150 194 156 190 156 C186 156 186 150 190 150 Z M225 155 C229 155 229 161 225 161 C221 161 221 155 225 155 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.2"/>
      <path d="M98 72 L152 126" stroke="#8C5A3C" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M90 64 C98 56 112 64 106 76 C100 84 84 74 90 64 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M212 72 L176 124" stroke="#8C5A3C" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M204 64 C212 56 226 64 220 76 C214 84 198 74 204 64 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.4"/>`;
  } else if (instrumentId === 'sugar_drum') {
    art = `
      <path d="M68 128 C68 112 232 112 232 128 L224 218 C222 240 78 240 76 218 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M74 160 L108 214 L148 158 L190 214 L226 160" fill="none" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M66 128 C66 102 234 102 234 128 C234 152 66 152 66 128 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M84 126 C98 116 202 116 216 126" fill="none" stroke="#EADBC7" stroke-width="4" stroke-linecap="round"/>
      <path d="M76 62 L134 120" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
      <path d="M66 56 C74 46 90 54 84 68 C78 78 60 66 66 56 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M224 62 L166 120" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
      <path d="M216 56 C224 46 240 54 234 68 C228 78 210 66 216 56 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (instrumentId === 'forest_flute') {
    art = `
      <path d="M46 198 C86 172 192 110 248 80 C258 76 268 92 258 100 C200 132 98 194 58 218 C48 222 38 206 46 198 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M88 176 L100 194 M140 144 L152 162 M194 112 L206 130" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
      <path d="M112 168 C116 164 124 170 118 176 C114 180 108 172 112 168 Z M134 155 C138 151 146 157 140 163 C136 167 130 159 134 155 Z M162 138 C166 134 174 140 168 146 C164 150 158 142 162 138 Z M184 125 C188 121 196 127 190 133 C186 137 180 129 184 125 Z" fill="#3D322C"/>
      <path d="M214 82 C218 62 238 56 246 72 C232 76 222 80 214 82 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M96 98 C108 78 138 80 146 98" fill="none" stroke="#6BA3BE" stroke-width="4" stroke-linecap="round"/>
      <path d="M174 202 C192 214 218 208 228 192" fill="none" stroke="#E07A5F" stroke-width="4" stroke-linecap="round"/>`;
  } else if (instrumentId === 'star_ukulele') {
    art = `
      <path d="M196 60 L238 92 L182 148 L156 126 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M158 124 C122 104 72 128 66 174 C60 220 106 254 152 242 C196 230 210 176 184 146 C174 134 166 128 158 124 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M128 164 L134 180 L150 182 L138 192 L142 208 L128 198 L114 208 L118 192 L106 182 L122 180 Z" fill="#3D322C"/>
      <path d="M216 74 L106 202 M224 80 L114 208" stroke="#FFFDF7" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M96 196 L122 218" stroke="#3D322C" stroke-width="6.5" stroke-linecap="round"/>`;
  } else if (instrumentId === 'bubble_piano') {
    art = `
      <path d="M54 132 C54 102 106 86 150 86 C194 86 246 102 246 132 L246 218 C246 230 236 238 224 238 L76 238 C64 238 54 230 54 218 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M70 156 L230 156 L230 218 C230 224 224 228 218 228 L82 228 C76 228 70 224 70 218 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M102 156 L102 228 M134 156 L134 228 M166 156 L166 228 M198 156 L198 228" stroke="#3D322C" stroke-width="3"/>
      <path d="M92 156 L112 156 L112 194 L92 194 Z M124 156 L144 156 L144 194 L124 194 Z M188 156 L208 156 L208 194 L188 194 Z" fill="#3D322C"/>
      <path d="M104 118 C114 108 130 108 140 118 C150 108 166 108 176 118 C186 108 196 112 198 122" fill="none" stroke="#F2CC8F" stroke-width="5" stroke-linecap="round"/>`;
  } else if (instrumentId === 'bell_tambourine') {
    art = `
      <path d="M150 66 C206 66 244 104 244 154 C244 204 206 242 150 242 C94 242 56 204 56 154 C56 104 94 66 150 66 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M150 90 C190 90 218 118 218 154 C218 190 190 218 150 218 C110 218 82 190 82 154 C82 118 110 90 150 90 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M138 66 C142 54 158 54 162 66 Z M226 110 C238 106 248 118 240 128 Z M226 198 C238 202 248 190 240 180 Z M62 110 C50 106 42 118 50 128 Z M62 198 C50 202 42 190 50 180 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>
      <path d="M136 238 C126 264 114 274 104 278 M152 242 C152 266 156 278 164 282 M168 238 C180 262 194 272 204 274" fill="none" stroke="#E07A5F" stroke-width="6.5" stroke-linecap="round"/>`;
  } else if (instrumentId === 'puff_accordion') {
    art = `
      <path d="M52 104 C52 92 78 88 94 94 L94 214 C78 220 52 216 52 204 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M248 104 C248 92 222 88 206 94 L206 214 C222 220 248 216 248 204 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M94 102 L114 96 L132 104 L150 96 L168 104 L186 96 L206 102 L206 206 L186 212 L168 204 L150 212 L132 204 L114 212 L94 206 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M114 98 L114 210 M132 104 L132 204 M150 98 L150 210 M168 104 L168 204 M186 98 L186 210" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M68 124 C74 124 74 134 68 134 C62 134 62 124 68 124 Z M68 148 C74 148 74 158 68 158 C62 158 62 148 68 148 Z M68 172 C74 172 74 182 68 182 C62 182 62 172 68 172 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M230 124 C236 124 236 134 230 134 C224 134 224 124 230 124 Z M230 148 C236 148 236 158 230 158 C224 158 224 148 230 148 Z M230 172 C236 172 236 182 230 182 C224 182 224 172 230 172 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>`;
  } else {
    art = `
      <path d="M98 164 L76 234 C72 244 88 250 92 238 L114 170 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M112 72 C142 74 158 104 146 138 C136 168 102 180 80 162 C60 146 66 102 88 80 C96 74 104 72 112 72 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M74 126 C96 116 126 120 144 132" fill="none" stroke="#F2CC8F" stroke-width="7" stroke-linecap="round"/>
      <path d="M202 164 L224 234 C228 244 212 250 208 238 L186 170 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M188 72 C158 74 142 104 154 138 C164 168 198 180 220 162 C240 146 234 102 212 80 C204 74 196 72 188 72 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M156 132 C174 120 204 116 226 126" fill="none" stroke="#F2CC8F" stroke-width="7" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="${instrumentId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F7EAD6"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M150 22 C228 22 278 72 278 150 C278 228 228 278 150 278 C72 278 22 228 22 150 C22 72 72 22 150 22 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
    <path d="M238 52 L238 78 M238 52 L256 46 L256 72" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M232 78 C236 74 242 78 238 84 C234 86 228 82 232 78 Z M250 72 C254 68 260 72 256 78 C252 80 246 76 250 72 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="2.4"/>
  </g>
</svg>`;
}

/**
 * 16:9 Konser Sahnesi SVG üreticisi (1280×720) — Gündüz Piknik & Akşam Fenerli Ninni.
 * @param {'day_meadow'|'night_lullaby'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderConcertSceneSvg(sceneId = 'day_meadow', { uid = 'p16s' } = {}) {
  const isNight = sceneId === 'night_lullaby';
  const u = `${uid}_${sceneId}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isNight ? '#557E99' : '#B7DCEB'}"/>
      <stop offset="58%" stop-color="${isNight ? '#9C87C2' : '#EBF6FA'}"/>
      <stop offset="100%" stop-color="${isNight ? '#C8B9DC' : '#FFFDF7'}"/>
    </linearGradient>
    <linearGradient id="${u}_hill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isNight ? '#6B9982' : '#9DC9AF'}"/>
      <stop offset="100%" stop-color="${isNight ? '#4F7765' : '#81B29A'}"/>
    </linearGradient>
    <linearGradient id="${u}_stage" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E6B27B"/>
      <stop offset="100%" stop-color="#C6874D"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>

    ${
      isNight
        ? `<path d="M1076 92 C1042 104 1030 148 1052 178 C1074 206 1118 206 1140 182 C1106 186 1082 162 1084 128 C1085 112 1082 100 1076 92 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
           <g fill="#F2CC8F">
             <path d="M220 112 Q224 98 228 112 Q242 116 228 120 Q224 134 220 120 Q206 116 220 112 Z"/>
             <path d="M480 86 Q483 76 486 86 Q496 89 486 92 Q483 102 480 92 Q470 89 480 86 Z"/>
             <path d="M840 106 Q844 94 848 106 Q860 110 848 114 Q844 126 840 114 Q828 110 840 106 Z"/>
           </g>`
        : `<path d="M168 122 C168 82 228 82 228 122 C228 162 168 162 168 122 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
           <path d="M340 132 C356 104 398 100 416 118 C438 110 468 126 462 146 L332 146 C324 146 330 136 340 132 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>
           <path d="M846 116 C862 92 904 90 922 106 C944 100 970 114 964 134 L836 134 C828 134 834 122 846 116 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>`
    }

    <!-- Rolling storybook hills -->
    <path d="M0 440 C240 356 460 390 690 426 C920 460 1110 368 1280 414 L1280 720 L0 720 Z" fill="url(#${u}_hill)" stroke="#3D322C" stroke-width="4"/>

    <!-- Left & Right cozy forest trees framing the stage -->
    <path d="M86 350 L86 570 M1182 340 L1182 570" stroke="#8C5A3C" stroke-width="26" stroke-linecap="round"/>
    <path d="M24 316 C12 252 68 202 126 226 C174 206 218 258 192 318 C206 364 148 398 102 384 C50 394 12 356 24 316 Z" fill="${isNight ? '#5C8572' : '#74A98E'}" stroke="#3D322C" stroke-width="4"/>
    <path d="M1088 308 C1076 244 1134 198 1192 222 C1238 204 1278 256 1256 312 C1268 358 1212 392 1164 378 C1116 388 1076 350 1088 308 Z" fill="${isNight ? '#5C8572' : '#74A98E'}" stroke="#3D322C" stroke-width="4"/>

    <!-- Festival garland / warm lanterns strung between the trees -->
    <path d="M168 254 C420 338 860 338 1112 254" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
    ${
      isNight
        ? `<g stroke="#3D322C" stroke-width="3">
             <path d="M310 294 C310 278 346 278 346 294 C346 318 310 318 310 294 Z" fill="#F2CC8F"/>
             <path d="M510 318 C510 302 546 302 546 318 C546 342 510 342 510 318 Z" fill="#E07A5F"/>
             <path d="M734 318 C734 302 770 302 770 318 C770 342 734 342 734 318 Z" fill="#F2CC8F"/>
             <path d="M934 294 C934 278 970 278 970 294 C970 318 934 318 934 294 Z" fill="#B8A1D9"/>
           </g>`
        : `<g stroke="#3D322C" stroke-width="3" stroke-linejoin="round">
             <path d="M276 286 L326 298 L294 338 Z" fill="#E07A5F"/>
             <path d="M406 308 L458 314 L430 356 Z" fill="#F2CC8F"/>
             <path d="M554 318 L606 320 L580 362 Z" fill="#6BA3BE"/>
             <path d="M684 320 L736 318 L710 362 Z" fill="#B8A1D9"/>
             <path d="M824 314 L876 308 L852 356 Z" fill="#E07A5F"/>
             <path d="M954 298 L1004 286 L986 338 Z" fill="#F2CC8F"/>
           </g>`
    }

    <!-- Cozy wooden tree-stump concert stage -->
    <path d="M132 542 C142 502 1138 502 1148 542 L1176 648 C1176 672 104 672 104 648 Z" fill="url(#${u}_stage)" stroke="#3D322C" stroke-width="4.6" stroke-linejoin="round"/>
    <path d="M138 546 C360 518 920 518 1142 546" fill="none" stroke="#FFF4E0" stroke-width="5" stroke-linecap="round" opacity="0.65"/>

    <!-- 4 quiet band mat spots for Bobo, Pipo, Lulu, Toto -->
    <g data-slot="band-stage-spots" opacity="0.55">
      <path d="M210 582 C210 568 330 568 330 582 C330 596 210 596 210 582 Z" fill="#FFF4E0"/>
      <path d="M450 584 C450 570 570 570 570 584 C570 598 450 598 450 584 Z" fill="#FFF4E0"/>
      <path d="M710 584 C710 570 830 570 830 584 C830 598 710 598 710 584 Z" fill="#FFF4E0"/>
      <path d="M950 582 C950 568 1070 568 1070 582 C1070 596 950 596 950 582 Z" fill="#FFF4E0"/>
    </g>

    <!-- Foreground wildflowers -->
    <g stroke="#3D322C" stroke-width="2.6">
      <path d="M196 674 C196 654 220 654 220 674 C220 690 196 690 196 674 Z" fill="#F2CC8F"/>
      <path d="M1062 670 C1062 652 1086 652 1086 670 C1086 686 1062 686 1062 670 Z" fill="#E07A5F"/>
      <path d="M628 682 C628 666 652 666 652 682 C652 696 628 696 628 682 Z" fill="#B8A1D9"/>
    </g>
  </g>
</svg>`;
}

/**
 * 4 "Bu Kimin Sesi?" kulak tahmin kartı SVG üreticisi (300×300).
 * @param {'songbird'|'frog_croak'|'raindrops'|'wind_chime'} quizId
 * @param {{ uid?: string }} [options]
 */
export function renderSoundQuizSvg(quizId = 'songbird', { uid = 'p16q' } = {}) {
  const u = `${uid}_${quizId}`;
  let art = '';
  if (quizId === 'songbird') {
    art = `
      <path d="M54 214 C118 202 188 200 246 212" fill="none" stroke="#8C5A3C" stroke-width="9" stroke-linecap="round"/>
      <path d="M108 170 C94 128 134 94 176 106 C206 114 218 148 204 178 C186 210 124 210 108 170 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
      <path d="M138 158 C154 146 184 152 192 170 C176 188 148 184 138 158 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M198 132 L226 124 L204 146 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="176" cy="128" r="5.5" fill="#3D322C"/>
      <path d="M150 202 L148 214 M170 202 L172 214" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>`;
  } else if (quizId === 'frog_croak') {
    art = `
      <path d="M52 204 C62 178 238 178 248 204 C252 224 210 236 150 236 C90 236 48 224 52 204 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
      <path d="M94 184 C88 136 118 112 150 112 C182 112 212 136 206 184 C202 206 98 206 94 184 Z" fill="#9DC9AF" stroke="#3D322C" stroke-width="4"/>
      <path d="M112 108 C112 90 138 90 138 108 C138 124 112 124 112 108 Z M162 108 C162 90 188 90 188 108 C188 124 162 124 162 108 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
      <circle cx="125" cy="108" r="5" fill="#3D322C"/>
      <circle cx="175" cy="108" r="5" fill="#3D322C"/>
      <path d="M126 152 C140 166 160 166 174 152" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>`;
  } else if (quizId === 'raindrops') {
    art = `
      <path d="M74 146 C62 118 92 92 122 102 C136 74 184 74 196 104 C226 102 244 128 228 150 C218 162 84 162 74 146 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
      <path d="M108 176 C100 194 100 208 110 208 C120 208 120 194 108 176 Z M150 184 C142 202 142 216 152 216 C162 216 162 202 150 184 Z M192 174 C184 192 184 206 194 206 C204 206 204 192 192 174 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.2"/>`;
  } else {
    art = `
      <path d="M90 88 C118 70 182 70 210 88 C210 104 90 104 90 88 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4"/>
      <path d="M114 100 L114 186 M138 102 L138 206 M162 102 L162 196 M186 100 L186 176" stroke="#3D322C" stroke-width="3"/>
      <path d="M106 132 L122 132 L122 192 L106 192 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M130 144 L146 144 L146 212 L130 212 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M154 136 L170 136 L170 202 L154 202 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M178 126 L194 126 L194 182 L178 182 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.2"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="${quizId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F5E6D3"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M150 24 C226 24 276 74 276 150 C276 226 226 276 150 276 C74 276 24 226 24 150 C24 74 74 24 150 24 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_MUSIC_BAND_PACK16 = {
    INSTRUMENTS_8,
    CONCERT_SCENES_2,
    SOUND_QUIZ_CARDS_4,
    playInstrumentNote,
    playSoundQuizCue,
    renderInstrumentSvg,
    renderConcertSceneSvg,
    renderSoundQuizSvg,
  };
}
