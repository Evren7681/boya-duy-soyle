// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39)
// ---- 16-orman-muzik-grubu (forest-band-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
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

const INSTRUMENTS_8 = Object.freeze([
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

const CONCERT_SCENES_2 = Object.freeze([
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

const SOUND_QUIZ_CARDS_4 = Object.freeze([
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
  const Ctx = __bdsSes();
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
function playInstrumentNote(instrumentId, { lullaby = false } = {}) {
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
function playSoundQuizCue(quizId) {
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
function renderInstrumentSvg(instrumentId = 'xylophone', { uid = 'p16i' } = {}) {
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
function renderConcertSceneSvg(sceneId = 'day_meadow', { uid = 'p16s' } = {}) {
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
function renderSoundQuizSvg(quizId = 'songbird', { uid = 'p16q' } = {}) {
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

})();
// ---- 17-neseli-mutfak-ve-piknik (joyful-kitchen-kit.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 17: Bobo'nun Neşeli Mutfağı & Piknik Sofrası
 * Dosya: src/assets-pack/studio-drops/17-neseli-mutfak-ve-piknik/joyful-kitchen-kit.js
 *
 * 3–7 yaş için kahkaha garantili yemek yapma ve karakterlere yedirme oyunu:
 * - 12 sevimli resimli kitap malzemesi (240×240 SVG, tat kategorisi + TR/EN kelime)
 * - 4 etkileşimli mutfak aracı (280×280 SVG: Karıştırma Kâsesi, Neşeli Fırın, Meyve Sıkacağı, Süsleme Kreması)
 * - 2 adet 16:9 Mutfak & Bahçe Piknik Sahnesi (1280×720 SVG)
 * - 4 komik tadım tepkisi (Bayıldı / Ekşi! / Sürpriz Sıcak! / Uykusu Geldi!) — Paket 14 hareket motoruyla tam uyumlu
 */

const INGREDIENTS_12 = Object.freeze([
  { id: 'strawberry', fileName: 'ing-strawberry.svg', trName: 'Çilek', enName: 'Strawberry', taste: 'sweet', wordTr: 'Tatlı', wordEn: 'Sweet' },
  { id: 'banana', fileName: 'ing-banana.svg', trName: 'Muz', enName: 'Banana', taste: 'sweet', wordTr: 'Yumuşak', wordEn: 'Soft' },
  { id: 'lemon', fileName: 'ing-lemon.svg', trName: 'Limon', enName: 'Lemon', taste: 'sour', wordTr: 'Ekşi', wordEn: 'Sour' },
  { id: 'broccoli', fileName: 'ing-broccoli.svg', trName: 'Brokoli', enName: 'Broccoli', taste: 'crunchy', wordTr: 'Çıtır', wordEn: 'Crunchy' },
  { id: 'cheese', fileName: 'ing-cheese.svg', trName: 'Peynir', enName: 'Cheese', taste: 'savory', wordTr: 'Leziz', wordEn: 'Yummy' },
  { id: 'dough', fileName: 'ing-dough.svg', trName: 'Hamur', enName: 'Dough', taste: 'cozy', wordTr: 'Puf Puf', wordEn: 'Fluffy' },
  { id: 'honey', fileName: 'ing-honey.svg', trName: 'Bal', enName: 'Honey', taste: 'sweet', wordTr: 'Ballı', wordEn: 'Honeyed' },
  { id: 'icecream', fileName: 'ing-icecream.svg', trName: 'Dondurma', enName: 'Ice Cream', taste: 'sweet', wordTr: 'Serin', wordEn: 'Cool' },
  { id: 'blueberry', fileName: 'ing-blueberry.svg', trName: 'Yaban Mersini', enName: 'Blueberry', taste: 'sour', wordTr: 'Mayhoş', wordEn: 'Tangy' },
  { id: 'carrot', fileName: 'ing-carrot.svg', trName: 'Havuç', enName: 'Carrot', taste: 'crunchy', wordTr: 'Kıtır', wordEn: 'Crispy' },
  { id: 'warm_milk', fileName: 'ing-warm-milk.svg', trName: 'Ilık Süt', enName: 'Warm Milk', taste: 'sleepy', wordTr: 'Sıcacık', wordEn: 'Warm' },
  { id: 'cocoa_drop', fileName: 'ing-cocoa-drop.svg', trName: 'Kakao Damlası', enName: 'Cocoa Drop', taste: 'warm_surprise', wordTr: 'Sürpriz', wordEn: 'Surprise' },
]);

const KITCHEN_TOOLS_4 = Object.freeze([
  { id: 'mixing_bowl', fileName: 'ktool-mixing-bowl.svg', trName: 'Karıştırma Kâsesi', enName: 'Mixing Bowl', verbTr: 'Karıştır!', verbEn: 'Mix it!' },
  { id: 'cozy_oven', fileName: 'ktool-cozy-oven.svg', trName: 'Neşeli Fırın', enName: 'Cozy Oven', verbTr: 'Fırınla!', verbEn: 'Bake it!' },
  { id: 'fruit_blender', fileName: 'ktool-fruit-blender.svg', trName: 'Meyve Sıkacağı', enName: 'Fruit Blender', verbTr: 'Bızz Çırp!', verbEn: 'Blend it!' },
  { id: 'frosting_bag', fileName: 'ktool-frosting-bag.svg', trName: 'Süsleme Kreması', enName: 'Frosting Bag', verbTr: 'Süsle!', verbEn: 'Decorate!' },
]);

const TASTE_REACTIONS_4 = Object.freeze([
  {
    id: 'loved_hearts',
    trLabel: 'Bayıldı!',
    enLabel: 'Yummy Love!',
    motion: 'joy_bounce',
    replyTr: 'Mmm! Hayatımın en nefis ikramı! Bir dilim daha alabilir miyim?',
    replyEn: 'Mmm! Best treat ever! May I have one more bite?',
    particle: 'hearts',
  },
  {
    id: 'sour_giggle',
    trLabel: 'Ekşi Kahkaha!',
    enLabel: 'Sour Giggle!',
    motion: 'giggle_wiggle',
    replyTr: 'Brrr! Çok ekşi ama çok komik! Yüzüm buruştu, hihihi!',
    replyEn: 'Brrr! So sour and so funny! My face scrunched up, hehehe!',
    particle: 'stars',
  },
  {
    id: 'spicy_puff',
    trLabel: 'Sıcak Sürpriz!',
    enLabel: 'Warm Surprise!',
    motion: 'curious_lean',
    replyTr: 'Püf püf! Dumanı tütüyor, birlikte üfleyip soğutalım!',
    replyEn: 'Puff puff! It is steamy warm, let us blow on it together!',
    particle: 'steam',
  },
  {
    id: 'sleepy_warm',
    trLabel: 'Sıcacık Uyku!',
    enLabel: 'Cozy Sleepy!',
    motion: 'sleepy_yawn',
    replyTr: 'Ohhh... Sıcacık süt ve puf kurabiye gözlerimi tatlı tatlı kapattı.',
    replyEn: 'Ahhh... Warm milk and fluffy treats made me cozy and sleepy.',
    particle: 'zzz',
  },
]);

const KITCHEN_SCENES_2 = Object.freeze([
  {
    id: 'cozy_kitchen',
    fileName: 'scene-cozy-kitchen.svg',
    trName: 'Sıcak Kasaba Mutfağı',
    enName: 'Cozy Town Kitchen',
    hotspots: [
      { id: 'kettle', xPercent: 22, yPercent: 48, wordTr: 'Çaydanlık', wordEn: 'Kettle', funTr: 'Fıss-fıss! Çaydanlık ıslık çaldı!' },
      { id: 'window_herb', xPercent: 52, yPercent: 26, wordTr: 'Fesleğen Saksısı', wordEn: 'Herb Pot', funTr: 'Mis gibi fesleğen kokusu yayıldı!' },
    ],
  },
  {
    id: 'garden_picnic',
    fileName: 'scene-garden-picnic.svg',
    trName: 'Bahçe Piknik Sofrası',
    enName: 'Garden Picnic Blanket',
    hotspots: [
      { id: 'picnic_basket', xPercent: 20, yPercent: 62, wordTr: 'Piknik Sepeti', wordEn: 'Picnic Basket', funTr: 'Sepetten rengârenk peçeteler çıktı!' },
      { id: 'butterfly_visit', xPercent: 80, yPercent: 28, wordTr: 'Misafir Kelebek', wordEn: 'Friendly Butterfly', funTr: 'Kelebek de çilek kokusuna geldi!' },
    ],
  },
]);

/**
 * Seçilen malzemeler ve mutfak aracına göre karakterin vereceği komik tadım tepkisini belirler.
 * @param {string[]} ingredientIds
 * @param {string} toolId
 */
function evaluateRecipeTaste(ingredientIds = [], toolId = 'mixing_bowl') {
  const list = ingredientIds.map((id) => INGREDIENTS_12.find((i) => i.id === id)).filter(Boolean);
  if (list.some((i) => i.taste === 'sour')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'sour_giggle');
  }
  if (list.some((i) => i.taste === 'sleepy')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'sleepy_warm');
  }
  if (toolId === 'cozy_oven' || list.some((i) => i.taste === 'warm_surprise')) {
    return TASTE_REACTIONS_4.find((r) => r.id === 'spicy_puff');
  }
  return TASTE_REACTIONS_4.find((r) => r.id === 'loved_hearts');
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 12 Sevimli Mutfak Malzemesi SVG üreticisi (240×240).
 * @param {'strawberry'|'banana'|'lemon'|'broccoli'|'cheese'|'dough'|'honey'|'icecream'|'blueberry'|'carrot'|'warm_milk'|'cocoa_drop'} ingId
 * @param {{ uid?: string }} [options]
 */
function renderIngredientSvg(ingId = 'strawberry', { uid = 'p17i' } = {}) {
  const u = `${uid}_${ingId}`;
  let art = '';
  const cuteFace = (cx = 120, cy = 128) => `
    <circle cx="${cx - 14}" cy="${cy}" r="4.2" fill="#3D322C"/>
    <circle cx="${cx + 14}" cy="${cy}" r="4.2" fill="#3D322C"/>
    <path d="M${cx - 8} ${cy + 10} C${cx - 2} ${cy + 18} ${cx + 6} ${cy + 18} ${cx + 10} ${cy + 10}" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="${cx - 22}" cy="${cy + 7}" r="5" fill="#EE9A82" opacity="0.45"/>
    <circle cx="${cx + 22}" cy="${cy + 7}" r="5" fill="#EE9A82" opacity="0.45"/>`;

  switch (ingId) {
    case 'strawberry':
      art = `<path d="M120 198 C82 194 58 144 68 104 C76 74 164 74 172 104 C182 144 158 194 120 198 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
             <path d="M90 82 C104 62 114 70 120 56 C126 70 136 62 150 82 C136 92 104 92 90 82 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
             <circle cx="92" cy="116" r="2.6" fill="#F2CC8F"/><circle cx="148" cy="118" r="2.6" fill="#F2CC8F"/><circle cx="120" cy="172" r="2.6" fill="#F2CC8F"/>
             ${cuteFace(120, 134)}`;
      break;
    case 'banana':
      art = `<path d="M62 156 C86 196 164 192 184 124 C192 98 182 72 172 64 C168 88 156 138 118 152 C94 160 76 154 62 156 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M170 64 L182 54" stroke="#8C5A3C" stroke-width="6" stroke-linecap="round"/>
             ${cuteFace(138, 148)}`;
      break;
    case 'lemon':
      art = `<path d="M54 124 C66 78 174 78 186 124 C174 172 66 172 54 124 Z" fill="#F4D77B" stroke="#3D322C" stroke-width="4"/>
             <path d="M126 84 C138 62 166 64 164 84 C150 92 136 92 126 84 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <path d="M100 116 L112 124 L100 132 M140 116 L128 124 L140 132" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
             <path d="M112 142 C118 136 122 136 128 142" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    case 'broccoli':
      art = `<path d="M104 142 L136 142 L144 196 C132 204 108 204 96 196 Z" fill="#9DC9AF" stroke="#3D322C" stroke-width="4"/>
             <path d="M64 126 C54 96 84 72 108 82 C122 60 162 66 164 92 C190 96 192 134 166 146 C148 156 84 156 64 126 Z" fill="#6F9F85" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 118)}`;
      break;
    case 'cheese':
      art = `<path d="M56 168 L184 168 L174 88 C134 78 86 106 56 168 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <circle cx="152" cy="116" r="10" fill="#E3B368" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="96" cy="148" r="8" fill="#E3B368" stroke="#3D322C" stroke-width="2.6"/>
             ${cuteFace(128, 140)}`;
      break;
    case 'dough':
      art = `<path d="M56 154 C48 112 88 82 124 84 C164 86 194 114 184 156 C176 184 64 184 56 154 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 132)}`;
      break;
    case 'honey':
      art = `<path d="M74 104 C66 132 70 184 94 194 L146 194 C170 184 174 132 166 104 Z" fill="#E9B45B" stroke="#3D322C" stroke-width="4"/>
             <path d="M84 76 L156 76 L160 100 L80 100 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
             <path d="M82 100 C94 120 110 106 122 118 C136 104 150 116 158 100" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>
             ${cuteFace(120, 148)}`;
      break;
    case 'icecream':
      art = `<path d="M90 134 L150 134 L120 206 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M72 126 C68 86 98 64 120 64 C142 64 172 86 168 126 C158 142 82 142 72 126 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
             ${cuteFace(120, 104)}`;
      break;
    case 'blueberry':
      art = `<path d="M120 68 C164 68 184 102 184 134 C184 170 156 194 120 194 C84 194 56 170 56 134 C56 102 76 68 120 68 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
             <path d="M104 70 L114 58 L120 68 L126 58 L136 70" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
             ${cuteFace(120, 134)}`;
      break;
    case 'carrot':
      art = `<path d="M86 84 C112 72 134 72 154 84 L126 198 C122 206 118 206 114 198 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M120 76 C106 54 92 58 98 76 M120 76 C120 48 134 52 128 76 M120 76 C138 56 150 62 138 78" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>
             ${cuteFace(120, 122)}`;
      break;
    case 'warm_milk':
      art = `<path d="M78 96 L162 96 L154 190 C152 200 88 200 86 190 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M160 114 C186 114 186 160 156 160" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
             <path d="M104 78 C100 66 110 60 106 50 M132 78 C128 66 138 60 134 50" fill="none" stroke="#B8A1D9" stroke-width="3.6" stroke-linecap="round"/>
             ${cuteFace(120, 144)}`;
      break;
    default:
      art = `<path d="M120 58 C146 92 174 128 170 162 C166 192 74 192 70 162 C66 128 94 92 120 58 Z" fill="#7B5542" stroke="#3D322C" stroke-width="4"/>
             <circle cx="106" cy="144" r="4.2" fill="#FFFDF7"/><circle cx="134" cy="144" r="4.2" fill="#FFFDF7"/>
             <path d="M112 156 C118 164 122 164 128 156" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${ingId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F6E9D5"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="3.6"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 4 Etkileşimli Mutfak Aracı SVG üreticisi (280×280).
 * @param {'mixing_bowl'|'cozy_oven'|'fruit_blender'|'frosting_bag'} toolId
 * @param {{ uid?: string }} [options]
 */
function renderKitchenToolSvg(toolId = 'mixing_bowl', { uid = 'p17t' } = {}) {
  const u = `${uid}_${toolId}`;
  let art = '';
  if (toolId === 'mixing_bowl') {
    art = `
      <path d="M168 62 L198 134" stroke="#8C5A3C" stroke-width="9" stroke-linecap="round"/>
      <path d="M54 134 L226 134 C222 198 186 226 140 226 C94 226 58 198 54 134 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M62 158 C108 172 172 172 218 158" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round"/>`;
  } else if (toolId === 'cozy_oven') {
    art = `
      <path d="M56 76 C56 64 68 58 80 58 L200 58 C212 58 224 64 224 76 L224 212 C224 222 214 228 202 228 L78 228 C66 228 56 222 56 212 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M78 106 L202 106 L202 204 L78 204 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="96" cy="82" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.8"/>
      <circle cx="122" cy="82" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.8"/>
      <circle cx="184" cy="82" r="7" fill="#81B29A" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M108 178 C114 148 166 148 172 178 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (toolId === 'fruit_blender') {
    art = `
      <path d="M88 76 L192 76 L178 164 L102 164 Z" fill="#E6F4F9" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M98 118 C120 108 160 124 184 114 L178 162 L102 162 Z" fill="#E07A5F" opacity="0.82"/>
      <path d="M82 64 L198 64 L192 76 L88 76 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
      <path d="M86 164 L194 164 L204 222 C204 228 76 228 76 222 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
      <circle cx="140" cy="194" r="10" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>`;
  } else {
    art = `
      <path d="M82 68 C108 58 154 78 176 112 L198 186 L156 198 L108 140 C86 114 70 86 82 68 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M168 194 L192 188 L194 218 L174 214 Z" fill="#EADBC7" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M148 228 C164 216 202 214 216 228 C200 242 160 242 148 228 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" width="280" height="280" role="img" aria-label="${toolId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/>
      <stop offset="100%" stop-color="#F7EAD6"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M140 20 C214 20 260 66 260 140 C260 214 214 260 140 260 C66 260 20 214 20 140 C20 66 66 20 140 20 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 16:9 Mutfak & Piknik Sahnesi SVG üreticisi (1280×720).
 * @param {'cozy_kitchen'|'garden_picnic'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderKitchenSceneSvg(sceneId = 'cozy_kitchen', { uid = 'p17s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'garden_picnic') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="garden_picnic">
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BBE0EE"/><stop offset="100%" stop-color="#FFFDF7"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="url(#${u}_sky)"/>
        <path d="M0 368 C310 310 640 358 960 324 C1120 308 1220 330 1280 350 L1280 720 L0 720 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
        <path d="M196 520 L1084 520 L1180 688 L100 688 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M196 520 L1084 520 L1106 560 L174 560 Z M152 602 L1128 602 L1152 646 L128 646 Z" fill="#E07A5F" opacity="0.28"/>
        <path d="M168 456 L296 456 L284 532 L180 532 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
        <path d="M194 456 C194 402 270 402 270 456" fill="none" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
        <path d="M982 184 C968 158 1004 146 1018 166 C1032 146 1066 158 1052 184 C1038 202 1000 202 982 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="cozy_kitchen">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF7E8"/><stop offset="100%" stop-color="#F6E5CB"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_wall)"/>
      <!-- Sunny kitchen window -->
      <path d="M446 66 L834 66 L834 328 L446 328 Z" fill="#C9E6F2" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M640 66 L640 328 M446 198 L834 198" stroke="#FFFDF7" stroke-width="9"/>
      <path d="M640 66 L640 328 M446 198 L834 198" stroke="#3D322C" stroke-width="3"/>
      <!-- Hanging wooden shelves -->
      <path d="M96 184 L366 184 L366 206 L96 206 Z M914 184 L1184 184 L1184 206 L914 206 Z" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M148 124 L208 124 L202 184 L154 184 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M242 134 L298 134 L294 184 L246 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M968 128 L1026 128 L1022 184 L972 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
      <!-- Warm wooden counter -->
      <path d="M0 478 L1280 478 L1280 720 L0 720 Z" fill="#E5B784" stroke="#3D322C" stroke-width="4.5"/>
      <path d="M0 478 L1280 478 L1280 518 L0 518 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <!-- Kettle on left counter -->
      <path d="M168 412 C164 364 252 364 248 412 L256 476 L160 476 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
      <path d="M180 374 C180 342 236 342 236 374" fill="none" stroke="#3D322C" stroke-width="5" stroke-linecap="round"/>
      <!-- Serving plate mat center -->
      <path d="M460 598 C460 568 820 568 820 598 C820 628 460 628 460 598 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.8"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_KITCHEN_PACK17 = {
    INGREDIENTS_12,
    KITCHEN_TOOLS_4,
    TASTE_REACTIONS_4,
    KITCHEN_SCENES_2,
    evaluateRecipeTaste,
    renderIngredientSvg,
    renderKitchenToolSvg,
    renderKitchenSceneSvg,
  };
}

})();
// ---- 18-kukla-tiyatrosu-ve-hikayeler (puppet-theater-and-tales.js) ----
(function(){'use strict';
/**
 * Boya · Duy · Söyle — Studio Drop Paket 18: Kadife Kukla Tiyatrosu & 6 Yeni Komik Şenlik Hikâyesi
 * Dosya: src/assets-pack/studio-drops/18-kukla-tiyatrosu-ve-hikayeler/puppet-theater-and-tales.js
 *
 * "Söyle" ayağının kalbi:
 * - 4 adet 16:9 Açılır Perdeli Kadife Kukla Tiyatrosu Sahnesi (Şeker Bulutu, Korsan Koyu, Karlı Şato, Dev Bahçe)
 * - 6 adet Masal Çarkı Sürpriz Nesnesi ("Kim + Nerede + Sürpriz Ne?" — çocuğun kendi masalını kurması için)
 * - 6 adet yepyeni 4-sahneli komik "Müzik, Mutfak & Kukla" hikâyesi + 6 kitap kapağı madalyonu SVG
 */

const THEATER_BACKDROPS_4 = Object.freeze([
  { id: 'sugar_cloud', fileName: 'theater-sugar-cloud.svg', trName: 'Şeker Bulutu Diyarı', enName: 'Sugar Cloud Kingdom', promptTr: 'Yumuşacık pamuk bulutların üstünde sence neler uçuyor?' },
  { id: 'pirate_cove', fileName: 'theater-pirate-cove.svg', trName: 'Dostluk Korsan Koyu', enName: 'Friendly Pirate Cove', promptTr: 'Gökkuşağı yelkenli gemide hazine yerine ne saklı?' },
  { id: 'snow_castle', fileName: 'theater-snow-castle.svg', trName: 'Karlı Şeker Şatosu', enName: 'Cozy Snow Castle', promptTr: 'Kar şatosunun kapısını çalınca içeriden kim çıkıyor?' },
  { id: 'giant_garden', fileName: 'theater-giant-garden.svg', trName: 'Dev Çiçek Bahçesi', enName: 'Giant Flower Garden', promptTr: 'Dev papatyanın yaprağında hangi kahraman zıplıyor?' },
]);

const STORY_SURPRISES_6 = Object.freeze([
  { id: 'flying_cake', fileName: 'prop-flying-cake.svg', trName: 'Uçan Çilekli Kek', enName: 'Flying Berry Cake', sparkTr: 'Bir anda kek kanatlanıp masanın üstünde uçmaya başladı!' },
  { id: 'talking_umbrella', fileName: 'prop-talking-umbrella.svg', trName: 'Konuşan Şemsiye', enName: 'Talking Umbrella', sparkTr: 'Şemsiye "Gıdıklanıyorum!" deyip yağmur yerine konfeti yağdırdı!' },
  { id: 'giant_bubble', fileName: 'prop-giant-bubble.svg', trName: 'Dev Sabun Köpüğü', enName: 'Giant Soap Bubble', sparkTr: 'Dev köpük herkesi hafifçe havaya kaldırıp kıkırdattı!' },
  { id: 'missing_sock', fileName: 'prop-missing-sock.svg', trName: 'Dans Eden Çorap', enName: 'Dancing Sock', sparkTr: 'Kayıp çizgili çorap sahneye fırlayıp kendi başına dans etti!' },
  { id: 'rainbow_train', fileName: 'prop-rainbow-train.svg', trName: 'Gökkuşağı Treni', enName: 'Rainbow Train', sparkTr: 'Çuf-çuf! Minik tren gökkuşağı raylarında şarkı söyleyerek geldi!' },
  { id: 'sleepy_dragon', fileName: 'prop-sleepy-dragon.svg', trName: 'Uykucu Ejderha', enName: 'Sleepy Dragon', sparkTr: 'Minik ejderha hapşırınca ateş değil renkli köpükler çıkardı!' },
]);

const CARNIVAL_TALES_6 = Object.freeze([
  {
    id: 'band_ticklish_drum',
    fileName: 'cover-band-ticklish-drum.svg',
    titleTr: 'Gıdıklanan Şeker Davul',
    titleEn: 'The Ticklish Sugar Drum',
    taglineTr: 'Pipo dikenleriyle çalınca davul kahkaha atmaya başladı!',
    valueTr: 'Birlikte Ritim Tutmak',
    backdropId: 'giant_garden',
    coStarFriendId: 'pipo',
    propId: 'giant_bubble',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'clap_dance',
        friendMotion: 'curious_lean',
        age34Tr: 'Orman konseri başlıyor! Bobo ksilofona tın-tın vurdu.',
        age34En: 'Forest concert begins! Bobo tapped the xylophone ting-ting.',
        age57Tr: 'Bobo ve Kirpi Pipo güneşli çayırda ilk orman konserlerini vermek için sahneye çıktı.',
        age57En: 'Bobo and Pipo stepped onto the sunny meadow stage for their very first forest concert.',
        interactiveActionTr: 'Davula Güm-Güm Vur!',
        funnyTwistTr: 'Pipo hafifçe dokununca davuldan "Hihihi!" diye kahkaha sesi çıktı!',
      },
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        age34Tr: 'Pipo şaşırdı: "Davul neden gülüyor Bobo?"',
        age34En: 'Pipo wondered: "Why is the drum giggling, Bobo?"',
        age57Tr: 'Meğer davulun üstüne minik bir tüy konmuş! Pipo her vurduğunda tüy davulu gıdıklıyormuş.',
        age57En: 'A tiny feather had landed on the drum, tickling it with every beat!',
        interactiveActionTr: 'Tüyü Üfle!',
        funnyTwistTr: 'Tüy uçup Bobo’nun burnuna konunca bu kez Bobo hapşırıp güldü!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'clap_dance',
        age34Tr: 'Tın-tın, güm-büm! İkisi birlikte harika şarkı çaldı.',
        age34En: 'Ting-ting, boom-bap! Together they played a happy song.',
        age57Tr: 'Bobo ksilofonla melodi çaldı, Pipo şeker davulla ritim tuttu; bütün kuşlar dansa katıldı!',
        age57En: 'Bobo played the melody while Pipo kept the beat, and all the forest birds danced along!',
        interactiveActionTr: 'Büyük Alkış Yap!',
        funnyTwistTr: 'Gökten renkli müzik notaları yağdı ve herkes el çırptı!',
      },
      {
        speaker: 'Bobo & Pipo',
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        age34Tr: 'Yaşasın orman grubu! Şimdi sıra senin şarkında.',
        age34En: 'Hooray for the forest band! Now it is your turn to play.',
        age57Tr: 'Konser alkışlarla bitti. Bobo "Sen bizimle hangi enstrümanı çalmak istersin?" diye sordu.',
        age57En: 'The concert ended with cheers. Bobo asked which instrument you want to play next!',
        interactiveActionTr: 'Final Şarkısını Çal!',
        funnyTwistTr: 'Şeker davul son kez neşeyle zıplayıp kalp çıkardı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ksilofonla Gökkuşağı Şarkısı', replyTr: 'Harika seçim! Tın-tın-tın notalar gökyüzüne uçtu!', replyEn: 'Great choice! Rainbow notes floated up!' },
      { id: 'c2', labelTr: 'Davulla Dans Ritmi', replyTr: 'Güm-büm! Bütün kasaba senin ritminle zıplıyor!', replyEn: 'Boom-bap! The whole town is dancing to your beat!' },
    ],
  },
  {
    id: 'band_lullaby_fireflies',
    fileName: 'cover-band-lullaby-fireflies.svg',
    titleTr: 'Ateşböceklerinin Ninnisi',
    titleEn: 'Lullaby of the Fireflies',
    taglineTr: 'Lulu flüt çalarken ateşböcekleri gökte kalp çizdi!',
    valueTr: 'Sakinleşme & Huzur',
    backdropId: 'sugar_cloud',
    coStarFriendId: 'lulu',
    propId: 'rainbow_train',
    scenes: [
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'curious_lean',
        friendMotion: 'idle_alive',
        age34Tr: 'Akşam oldu, fenerler yandı. Lulu orman flütünü aldı.',
        age34En: 'Evening arrived, lanterns glowed. Lulu picked up her forest flute.',
        age57Tr: 'Alacakaranlık çökünce Bobo ve Baykuş Lulu kasaba için yumuşak bir ninni sahnesi kurdu.',
        age57En: 'As twilight settled, Bobo and Lulu set up a gentle lullaby stage for the town.',
        interactiveActionTr: 'Fenerleri Yak!',
        funnyTwistTr: 'Üç meraklı ateşböceği flütün deliklerine bakıp ışıl ışıl parladı!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'clap_dance',
        age34Tr: 'Füü-lü-lü! Tatlı müzik duyulunca ateşböcekleri dans etti.',
        age34En: 'Toot-loo-loo! Fireflies danced to the gentle tune.',
        age57Tr: 'Lulu yumuşak notalar üfledikçe ateşböcekleri havada kocaman ışıklı bir kalp çizdi.',
        age57En: 'As Lulu blew soft notes, the fireflies drew a glowing heart in the twilight sky.',
        interactiveActionTr: 'Derin Nefes Al!',
        funnyTwistTr: 'Hilal ay bile gülümseyip yumuşacık göz kırptı!',
      },
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'sleepy_yawn',
        friendMotion: 'sleepy_yawn',
        age34Tr: 'Bobo tatlı tatlı esnedi: "Bu ninni çok huzurlu!"',
        age34En: 'Bobo yawned softly: "This lullaby is so peaceful!"',
        age57Tr: 'Rüzgâr çanları da ninniye katılınca Bobo’nun göz kapakları pamuk gibi ağırlaştı.',
        age57En: 'When the wind chimes joined in, Bobo’s eyelids grew soft as cotton clouds.',
        interactiveActionTr: 'Yıldızlara İyi Geceler De!',
        funnyTwistTr: 'Minik bir ateşböceği Bobo’nun başucunda gece lambası oldu!',
      },
      {
        speaker: 'Bobo & Lulu',
        boboMotion: 'warm_hug',
        friendMotion: 'sleepy_yawn',
        age34Tr: 'Tatlı rüyalar dostum, yarın yine oynayacağız.',
        age34En: 'Sweet dreams friend, we will play again tomorrow.',
        age57Tr: 'Ninni tamamlandı. Şimdi sessizce hangi tatlı rüyayı seçmek istersin?',
        age57En: 'The lullaby is complete. Which cozy dream would you like to pick tonight?',
        interactiveActionTr: 'Ninniyi Bitir!',
        funnyTwistTr: 'Gökyüzünden pırıl pırıl uyku yıldızları yağdı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bulutlarda Salıncak Rüyası', replyTr: 'Yumuşacık bulut salıncağı seni bekliyor, iyi geceler!', replyEn: 'A fluffy cloud swing awaits you, goodnight!' },
      { id: 'c2', labelTr: 'Yıldız Treni Rüyası', replyTr: 'Çuf-çuf! Sessiz yıldız treni tatlı rüyalara doğru gidiyor.', replyEn: 'Choo-choo! The quiet star train glides into sweet dreams.' },
    ],
  },
  {
    id: 'kitchen_lemon_giggle',
    fileName: 'cover-kitchen-lemon-giggle.svg',
    titleTr: 'Ekşi Limonlu Kahkaha Keki',
    titleEn: 'The Sour Lemon Giggle Cake',
    taglineTr: 'Toto bal yerine limon sıkınca herkesin yüzü buruştu!',
    valueTr: 'Hatalara Gülümsemek',
    backdropId: 'giant_garden',
    coStarFriendId: 'toto',
    propId: 'flying_cake',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'idle_alive',
        age34Tr: 'Mutfakta kek yapıyoruz! Un, çilek ve kocaman kâse hazır.',
        age34En: 'Baking a cake! Flour, berries, and a big bowl are ready.',
        age57Tr: 'Bobo ile Kaplumbağa Toto, kasaba pikniği için dünyanın en kabarık kekini pişirmeye karar verdi.',
        age57En: 'Bobo and Toto decided to bake the fluffiest cake in town for the garden picnic.',
        interactiveActionTr: 'Hamuru Karıştır!',
        funnyTwistTr: 'Kâsedeki hamur "Pof!" diye sıçrayıp Toto’nun burnuna beyaz bıyık yaptı!',
      },
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        age34Tr: 'Eyvah! Toto bal yerine kocaman sarı limon sıktı!',
        age34En: 'Oops! Toto squeezed a big yellow lemon instead of honey!',
        age57Tr: 'Toto tadına bakınca gözleri kısıldı, yanakları büzüldü: "Brrr! Çok ekşi ama çok komik!"',
        age57En: 'When Toto tasted it, his cheeks scrunched right up: "Brrr! So sour and so funny!"',
        interactiveActionTr: 'Ekşi Yüz Yap!',
        funnyTwistTr: 'Bobo da tadına bakınca ikisi birden kahkahaya boğuldu!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'joy_bounce',
        friendMotion: 'clap_dance',
        age34Tr: 'Üstüne tatlı çilek ve bal ekleyelim! Şimdi harika oldu!',
        age34En: 'Let us add sweet berries and honey! Now it is yummy!',
        age57Tr: 'Bobo "Limon + bal + çilek harika bir takım!" dedi. Fırından mis gibi limonlu çilekli kek çıktı!',
        age57En: 'Bobo smiled: "Lemon, honey, and berries make a great team!" Out came a delicious sunny cake!',
        interactiveActionTr: 'Fırının Kapağını Aç!',
        funnyTwistTr: 'Kek o kadar hafif oldu ki masanın üstünde puf puf zıpladı!',
      },
      {
        speaker: 'Bobo & Toto',
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        age34Tr: 'Küçük hatalar bazen en nefis sürpriz olur!',
        age34En: 'Little oopsies sometimes make the yummiest surprises!',
        age57Tr: 'İki dost güle güle keklerini paylaştı. Şimdi senin dilimini nasıl süsleyelim?',
        age57En: 'The two friends shared their giggle cake. How shall we decorate your slice?',
        interactiveActionTr: 'Krema Sık!',
        funnyTwistTr: 'Kremadan minik bir gülümseyen güneş çizildi!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bol Çilekli Süsle', replyTr: 'Kıpkırmızı tatlı çilekler eklendi, afiyet olsun!', replyEn: 'Sweet red strawberries added, enjoy!' },
      { id: 'c2', labelTr: 'Bir Damla Daha Ekşi Limon!', replyTr: 'Hihihi! Cesur ekşi şef sensin!', replyEn: 'Hehehe! You are the brave sour chef!' },
    ],
  },
  {
    id: 'kitchen_picnic_sharing',
    fileName: 'cover-kitchen-picnic-sharing.svg',
    titleTr: 'Dev Piknik Sepeti Sürprizi',
    titleEn: 'The Giant Picnic Basket Surprise',
    taglineTr: 'Rüzgâr örtüyü uçurdu ama dostlar paylaşarak şölen kurdu!',
    valueTr: 'Paylaşmak & Yardımlaşmak',
    backdropId: 'pirate_cove',
    coStarFriendId: 'pipo',
    propId: 'talking_umbrella',
    scenes: [
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        age34Tr: 'Bahçede piknik var! Sepet meyve ve peynirle dolu.',
        age34En: 'Garden picnic time! The basket is full of fruit and cheese.',
        age57Tr: 'Bobo ve Kirpi Pipo kareli piknik örtüsünü çiçekli çayıra serip lezzetli ikramları dizdi.',
        age57En: 'Bobo and Pipo spread the checkered blanket on the meadow and arranged all the treats.',
        interactiveActionTr: 'Piknik Sepetini Aç!',
        funnyTwistTr: 'Sepetten tatlı bir kelebek uçup çileklerin etrafında dans etti!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        age34Tr: 'Vuuu! Şakacı rüzgâr örtünün ucunu havalandırdı!',
        age34En: 'Whoosh! A playful breeze lifted the blanket corner!',
        age57Tr: 'Şakacı bahar rüzgârı örtüyü yelken gibi şişirince muzlar yuvarlanmaya başladı!',
        age57En: 'A playful spring breeze puffed the blanket like a sail and sent bananas rolling!',
        interactiveActionTr: 'Örtüyü Tut!',
        funnyTwistTr: 'Pipo gökkuşağı şemsiyesini açıp rüzgârı nazikçe yakaladı!',
      },
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'clap_dance',
        friendMotion: 'tool_action',
        age34Tr: 'Herkes el ele verdi, meyvelerden neşeli bir kule yaptık!',
        age34En: 'Everyone helped and built a happy fruit tower!',
        age57Tr: 'Bobo, Pipo ve gelen kelebekler el ele verip meyve şişlerinden rengârenk bir şölen kurdu.',
        age57En: 'Bobo, Pipo, and friendly butterflies teamed up to build a colorful fruit feast!',
        interactiveActionTr: 'Meyveleri Paylaş!',
        funnyTwistTr: 'Her paylaşılan çilekte havada sıcacık kalpler parladı!',
      },
      {
        speaker: 'Bobo & Pipo',
        boboMotion: 'warm_hug',
        friendMotion: 'warm_hug',
        age34Tr: 'Paylaşınca her lokma iki kat lezzetli!',
        age34En: 'Sharing makes every bite twice as yummy!',
        age57Tr: 'Piknik kahkahalarla bitti. Sepete yarın için hangi sağlıklı lezzeti koyalım?',
        age57En: 'The picnic ended in laughter. Which healthy treat shall we pack for tomorrow?',
        interactiveActionTr: 'Sepeti Kapat!',
        funnyTwistTr: 'Sepet "Teşekkürler!" der gibi neşeyle zıpladı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kıtır Havuç & Peynir', replyTr: 'Kıtır kıtır enerji dolu harika seçim!', replyEn: 'Crunchy and full of energy, great pick!' },
      { id: 'c2', labelTr: 'Muz & Yaban Mersini', replyTr: 'Renkli ve tatlı meyve şöleni hazır!', replyEn: 'A colorful sweet fruit feast is ready!' },
    ],
  },
  {
    id: 'theater_flying_sock',
    fileName: 'cover-theater-flying-sock.svg',
    titleTr: 'Kayıp Çorabın Sahne Gösterisi',
    titleEn: 'The Dancing Sock Show',
    taglineTr: 'Kadife perde açılınca Bobo’nun çizgili çorabı kukla oldu!',
    valueTr: 'Hayal Gücü & Özgüven',
    backdropId: 'sugar_cloud',
    coStarFriendId: 'lulu',
    propId: 'missing_sock',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'curious_lean',
        friendMotion: 'idle_alive',
        age34Tr: 'Perde açılıyor! Ama Bobo’nun çizgili çorabının teki yok!',
        age34En: 'Curtains up! Wait, Bobo’s striped sock is missing!',
        age57Tr: 'Kadife kukla tiyatrosunda büyük gösteri başlamak üzereydi ama Bobo tek çorabını bulamıyordu.',
        age57En: 'The big puppet theater show was about to start, yet Bobo could not find his other striped sock!',
        interactiveActionTr: 'Kadife Perdeyi Aç!',
        funnyTwistTr: 'Sahne arkasından çizgili çorap "Merhaba seyirciler!" diye zıplayıp çıktı!',
      },
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'clap_dance',
        age34Tr: 'Meğer Lulu çoraba düğme göz yapıp sevimli kukla yapmış!',
        age34En: 'Lulu turned the sock into a cute smiling puppet!',
        age57Tr: 'Baykuş Lulu çorabı eline geçirip komik sesle konuşunca Bobo gülmekten yere oturdu.',
        age57En: 'Owl Lulu slipped the sock onto her wing and did a silly voice that made Bobo burst out laughing!',
        interactiveActionTr: 'Kuklayı Konuştur!',
        funnyTwistTr: 'Çorap kukla "Ben Kaptan Çizgi, gökkuşağı arıyorum!" dedi!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        age34Tr: 'Bobo da diğer çorabı kukla yaptı! İkisi birlikte dans etti.',
        age34En: 'Bobo made a puppet too! Both socks danced together.',
        age57Tr: 'Bobo hemen hayal gücünü kullandı, bulut dekorunu seçti ve iki çorap kukla uzaya uçtu!',
        age57En: 'Bobo used his imagination, picked the cloud backdrop, and the two sock puppets flew to the stars!',
        interactiveActionTr: 'Sahne Işıklarını Parlat!',
        funnyTwistTr: 'Seyirciler o kadar güldü ki sahneye kağıt yıldızlar yağdı!',
      },
      {
        speaker: 'Bobo & Lulu',
        boboMotion: 'warm_hug',
        friendMotion: 'clap_dance',
        age34Tr: 'Harika gösteri! Şimdi kendi masalını anlatma sırası sende.',
        age34En: 'Wonderful show! Now it is your turn to tell a story.',
        age57Tr: 'Kukla gösterisi büyük alkış aldı. Sence Kaptan Çizgi şimdi nereye yolculuk yapsın?',
        age57En: 'The puppet show earned big cheers. Where should Captain Stripe travel next?',
        interactiveActionTr: 'Selam Ver!',
        funnyTwistTr: 'Çorap kukla havada takla atıp eğilerek selam verdi!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Şeker Bulutu Diyarına', replyTr: 'Pamuk bulutların üstünde yeni masal başlıyor!', replyEn: 'A new tale begins upon the fluffy clouds!' },
      { id: 'c2', labelTr: 'Dostluk Korsan Koyuna', replyTr: 'Yelkenler fora! Kahkaha hazinesini bulmaya gidiyoruz!', replyEn: 'Set sail! Off to find the treasure of giggles!' },
    ],
  },
  {
    id: 'theater_sleepy_dragon',
    fileName: 'cover-theater-sleepy-dragon.svg',
    titleTr: 'Uykucu Ejderhanın Köpük Hapşırığı',
    titleEn: 'The Sleepy Dragon’s Bubble Sneeze',
    taglineTr: 'Minik ejderha hapşırınca ateş değil sabun köpüğü çıkardı!',
    valueTr: 'Önyargısız Dostluk',
    backdropId: 'snow_castle',
    coStarFriendId: 'toto',
    propId: 'sleepy_dragon',
    scenes: [
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'curious_lean',
        friendMotion: 'curious_lean',
        age34Tr: 'Karlı şatoda minik bir ejderha burnunu kaşıyor!',
        age34En: 'In the snowy castle, a tiny dragon is wiggling its nose!',
        age57Tr: 'Bobo ve Toto karlı şato dekorunun önünde uyuklayan puf yanaklı minik bir ejderha gördü.',
        age57En: 'In front of the snowy castle backdrop, Bobo and Toto spotted a puffy-cheeked little dragon.',
        interactiveActionTr: 'Ejderhaya Merhaba De!',
        funnyTwistTr: 'Minik ejderha "Hapşuuu!" dedi ve etrafa rengârenk sabun köpükleri saçıldı!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        age34Tr: 'Köpükler çok komik! Bobo ile Toto köpük yakalıyor.',
        age34En: 'Bubbles are so funny! Bobo and Toto pop the bubbles.',
        age57Tr: 'Meğer bu dost canlısı ejderha soğuk havada ateş değil mis kokulu çilekli köpük hapşırıyormuş!',
        age57En: 'Turns out this friendly dragon does not breathe fire—it sneezes sweet strawberry bubbles!',
        interactiveActionTr: 'Köpükleri Patlat!',
        funnyTwistTr: 'Dev bir köpük Toto’nun şapkasını havaya uçurup nazikçe geri kondurdu!',
      },
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'warm_hug',
        friendMotion: 'warm_hug',
        age34Tr: 'Bobo ejderhaya yumuşak atkı örttü. Artık üşümüyor!',
        age34En: 'Bobo wrapped a cozy scarf on the dragon. So warm now!',
        age57Tr: 'Bobo minik ejderhaya sıcak süt ikram edip atkı sarınca ejderha mırıldanarak gülümsedi.',
        age57En: 'Bobo offered warm milk and a cozy scarf, and the little dragon purred with joy!',
        interactiveActionTr: 'Atkıyı Sar!',
        funnyTwistTr: 'Ejderha teşekkür etmek için havada kocaman kalp şeklinde köpük üfledi!',
      },
      {
        speaker: 'Bobo & Toto',
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        age34Tr: 'Yeni dostumuzla en güzel oyun başladı!',
        age34En: 'The happiest playtime began with our new friend!',
        age57Tr: 'Tiyatro perdesi kahkahalarla kapandı. Minik ejderhaya nasıl bir isim vermek istersin?',
        age57En: 'The theater curtain closed to cheers. What name would you give the little dragon?',
        interactiveActionTr: 'Alkışla!',
        funnyTwistTr: 'Bütün salon rengârenk köpüklerle doldu!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Adı "Köpük" Olsun!', replyTr: 'Köpük kulaklarını sallayıp sana kocaman sarıldı!', replyEn: 'Bubbles wiggled its ears and gave you a big hug!' },
      { id: 'c2', labelTr: 'Adı "Pufcuk" Olsun!', replyTr: 'Pufcuk sevincinden bir sürü yıldız köpüğü üfledi!', replyEn: 'Puff blew a sky full of starry bubbles!' },
    ],
  },
]);

function getCarnivalTaleById(taleId) {
  return CARNIVAL_TALES_6.find((t) => t.id === taleId) || CARNIVAL_TALES_6[0];
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 4 adet 16:9 Kadife Perdeli Kukla Tiyatrosu Sahnesi SVG üreticisi (1280×720).
 * @param {'sugar_cloud'|'pirate_cove'|'snow_castle'|'giant_garden'} backdropId
 * @param {{ uid?: string, curtainsOpen?: boolean }} [options]
 */
function renderPuppetStageSvg(backdropId = 'sugar_cloud', { uid = 'p18b', curtainsOpen = true } = {}) {
  const u = `${uid}_${backdropId}`;
  let scene = '';

  if (backdropId === 'sugar_cloud') {
    scene = `
      <rect width="1280" height="720" fill="#E8EEF9"/>
      <path d="M160 510 C180 410 340 390 420 448 C490 368 680 374 740 446 C840 388 1030 406 1090 510 L1140 640 L140 640 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
      <path d="M296 420 C360 220 920 220 984 420" fill="none" stroke="#E07A5F" stroke-width="24" stroke-linecap="round" opacity="0.55"/>
      <path d="M324 426 C384 252 896 252 956 426" fill="none" stroke="#F2CC8F" stroke-width="22" stroke-linecap="round" opacity="0.65"/>
      <path d="M352 432 C408 284 872 284 928 432" fill="none" stroke="#81B29A" stroke-width="20" stroke-linecap="round" opacity="0.65"/>
      <path d="M380 438 C432 316 848 316 900 438" fill="none" stroke="#B8A1D9" stroke-width="18" stroke-linecap="round" opacity="0.65"/>`;
  } else if (backdropId === 'pirate_cove') {
    scene = `
      <rect width="1280" height="720" fill="#CBE7F4"/>
      <path d="M100 448 C340 416 560 468 820 434 C980 412 1120 444 1180 456 L1180 650 L100 650 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
      <path d="M760 426 C790 370 960 360 1018 426 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M888 380 L888 262" stroke="#8C5A3C" stroke-width="10" stroke-linecap="round"/>
      <path d="M890 264 C832 246 804 282 818 308 M890 264 C946 244 974 282 958 310" fill="none" stroke="#81B29A" stroke-width="16" stroke-linecap="round"/>
      <path d="M274 446 C310 492 496 492 530 446 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="4"/>
      <path d="M402 446 L402 276 L504 374 L402 396 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>`;
  } else if (backdropId === 'snow_castle') {
    scene = `
      <rect width="1280" height="720" fill="#D5D0EA"/>
      <path d="M100 470 C360 410 920 410 1180 470 L1180 650 L100 650 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
      <path d="M460 446 L460 278 L544 278 L544 446 Z M736 446 L736 278 L820 278 L820 446 Z M544 446 L544 246 L736 246 L736 446 Z" fill="#F6F0E6" stroke="#3D322C" stroke-width="4"/>
      <path d="M452 278 L502 184 L552 278 Z M728 278 L778 184 L828 278 Z M582 246 L640 144 L698 246 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M606 446 L606 368 C606 336 674 336 674 368 L674 446 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    scene = `
      <rect width="1280" height="720" fill="#DEF2E6"/>
      <path d="M100 470 C400 414 880 414 1180 470 L1180 650 L100 650 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
      <path d="M312 468 L312 296 M968 468 L968 296" stroke="#5B8C72" stroke-width="14" stroke-linecap="round"/>
      <path d="M312 246 C348 246 364 282 340 310 C316 336 276 318 278 282 C280 256 294 246 312 246 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M968 246 C1004 246 1020 282 996 310 C972 336 932 318 934 282 C936 256 950 246 968 246 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>`;
  }

  const leftCurtain = curtainsOpen
    ? `<path d="M0 0 L248 0 C228 190 190 360 120 590 L0 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>
       <path d="M66 0 C58 180 44 360 28 590 M142 0 C128 180 102 360 76 590" fill="none" stroke="#9F3F2E" stroke-width="4" opacity="0.65"/>
       <path d="M126 394 C160 404 184 402 204 388" fill="none" stroke="#F2CC8F" stroke-width="11" stroke-linecap="round"/>`
    : `<path d="M0 0 L640 0 L640 590 L0 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>`;

  const rightCurtain = curtainsOpen
    ? `<path d="M1280 0 L1032 0 C1052 190 1090 360 1160 590 L1280 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>
       <path d="M1214 0 C1222 180 1236 360 1252 590 M1138 0 C1152 180 1178 360 1204 590" fill="none" stroke="#9F3F2E" stroke-width="4" opacity="0.65"/>
       <path d="M1154 394 C1120 404 1096 402 1076 388" fill="none" stroke="#F2CC8F" stroke-width="11" stroke-linecap="round"/>`
    : `<path d="M640 0 L1280 0 L1280 590 L640 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="theater_${backdropId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    ${scene}
    <!-- Velvet curtains & valance -->
    ${leftCurtain}
    ${rightCurtain}
    <path d="M0 0 L1280 0 L1280 86 C1160 124 1040 124 960 86 C860 128 740 128 640 86 C540 128 420 128 320 86 C220 124 120 124 0 86 Z" fill="#B54936" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Wooden puppet stage lip & glowing warm footlights -->
    <path d="M0 584 L1280 584 L1280 720 L0 720 Z" fill="#C98A51" stroke="#3D322C" stroke-width="5"/>
    <path d="M0 584 L1280 584 L1280 616 L0 616 Z" fill="#E3B37A" stroke="#3D322C" stroke-width="4"/>
    <g fill="#F2CC8F" stroke="#3D322C" stroke-width="3">
      <circle cx="280" cy="600" r="14"/><circle cx="460" cy="600" r="14"/><circle cx="640" cy="600" r="14"/><circle cx="820" cy="600" r="14"/><circle cx="1000" cy="600" r="14"/>
    </g>
  </g>
</svg>`;
}

/**
 * 6 Masal Çarkı Sürpriz Nesnesi SVG üreticisi (240×240).
 * @param {'flying_cake'|'talking_umbrella'|'giant_bubble'|'missing_sock'|'rainbow_train'|'sleepy_dragon'} propId
 * @param {{ uid?: string }} [options]
 */
function renderStorySurpriseSvg(propId = 'flying_cake', { uid = 'p18p' } = {}) {
  const u = `${uid}_${propId}`;
  let art = '';

  if (propId === 'flying_cake') {
    art = `
      <path d="M50 116 C30 88 54 70 82 94 L82 132 C64 134 56 126 50 116 Z M190 116 C210 88 186 70 158 94 L158 132 C176 134 184 126 190 116 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M76 116 L164 116 L160 176 C158 184 82 184 80 176 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M74 116 C86 134 104 118 120 132 C136 118 154 134 166 116 C160 100 80 100 74 116 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
      <circle cx="120" cy="92" r="12" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (propId === 'talking_umbrella') {
    art = `
      <path d="M46 132 C56 68 184 68 194 132 C176 122 158 122 144 132 C130 122 110 122 96 132 C82 122 64 122 46 132 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 132 C104 78 136 78 144 132" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M120 128 L120 190 C120 206 142 206 142 190" fill="none" stroke="#8C5A3C" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="108" cy="104" r="3.8" fill="#3D322C"/><circle cx="132" cy="104" r="3.8" fill="#3D322C"/>
      <path d="M114 114 C118 120 122 120 126 114" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>`;
  } else if (propId === 'giant_bubble') {
    art = `
      <path d="M120 48 C166 48 194 78 194 120 C194 162 166 192 120 192 C74 192 46 162 46 120 C46 78 74 48 120 48 Z" fill="#DDF0F9" stroke="#6BA3BE" stroke-width="4"/>
      <path d="M120 48 C166 48 194 78 194 120 C194 162 166 192 120 192 C74 192 46 162 46 120 C46 78 74 48 120 48 Z" fill="none" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M78 88 C90 70 112 64 128 68" fill="none" stroke="#FFFDF7" stroke-width="9" stroke-linecap="round"/>
      <circle cx="164" cy="154" r="14" fill="#B8A1D9" opacity="0.45"/>`;
  } else if (propId === 'missing_sock') {
    art = `
      <path d="M98 54 L144 54 L144 134 C166 138 188 156 178 180 C168 202 124 194 102 174 C92 164 96 144 98 130 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M98 76 L144 76 M98 98 L144 98 M98 120 L144 120" stroke="#E07A5F" stroke-width="8"/>
      <circle cx="114" cy="150" r="4.5" fill="#3D322C"/><circle cx="136" cy="154" r="4.5" fill="#3D322C"/>
      <path d="M116 168 C124 176 132 176 138 168" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (propId === 'rainbow_train') {
    art = `
      <path d="M58 112 L144 112 L144 168 L58 168 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M144 82 L188 82 L188 168 L144 168 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 80 L102 80 L98 112 L80 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
      <circle cx="84" cy="176" r="15" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
      <circle cx="126" cy="176" r="15" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
      <circle cx="168" cy="176" r="15" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    art = `
      <path d="M76 156 C62 112 96 76 134 86 C168 94 184 134 168 172 C154 198 88 198 76 156 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M158 122 C188 100 202 128 176 150 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M98 122 C104 128 112 128 116 122 M132 122 C138 128 146 128 150 122" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="62" cy="118" r="12" fill="#DDF0F9" stroke="#3D322C" stroke-width="3"/>
      <circle cx="46" cy="96" r="8" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${propId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F6E8D4"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Yeni Şenlik Hikâyesi Kitap Kapağı Madalyonu SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderCarnivalTaleCoverSvg(taleId, { uid = 'p18c' } = {}) {
  const tale = getCarnivalTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const palettes = {
    band_ticklish_drum: { bg: '#FFF0DC', band: '#E07A5F', accent: '#F2CC8F' },
    band_lullaby_fireflies: { bg: '#EAE3F5', band: '#6B6094', accent: '#F2CC8F' },
    kitchen_lemon_giggle: { bg: '#FFF7D8', band: '#F2CC8F', accent: '#81B29A' },
    kitchen_picnic_sharing: { bg: '#E6F3EC', band: '#81B29A', accent: '#E07A5F' },
    theater_flying_sock: { bg: '#FCEAE4', band: '#C95944', accent: '#F2CC8F' },
    theater_sleepy_dragon: { bg: '#E6F0F7', band: '#6BA3BE', accent: '#B8A1D9' },
  };
  const p = palettes[tale.id] || palettes.band_ticklish_drum;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${p.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 144 C96 122 224 166 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${p.band}" opacity="0.28"/>
    <!-- Storybook crest emblem (no text inside art!) -->
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 54 L170 84 L202 86 L176 106 L186 138 L160 118 L134 138 L144 106 L118 86 L150 84 Z" fill="${p.accent}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
    <circle cx="58" cy="54" r="10" fill="${p.band}" stroke="#3D322C" stroke-width="2.8"/>
    <circle cx="262" cy="54" r="10" fill="${p.accent}" stroke="#3D322C" stroke-width="2.8"/>
    <path d="M48 170 C74 156 96 178 122 164 M198 164 C224 178 246 156 272 170" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PUPPET_THEATER_PACK18 = {
    THEATER_BACKDROPS_4,
    STORY_SURPRISES_6,
    CARNIVAL_TALES_6,
    getCarnivalTaleById,
    renderPuppetStageSvg,
    renderStorySurpriseSvg,
    renderCarnivalTaleCoverSvg,
  };
}

})();
// ---- 19-gunesli-ciftlik-ve-hayvanlar (sunny-farm-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 19: Bobo'nun Güneşli Çiftliği & 8 Sevimli Hayvan
 * Dosya: src/assets-pack/studio-drops/19-gunesli-ciftlik-ve-hayvanlar/sunny-farm-kit.js
 *
 * Faz 5 (Büyük Keşif Gezisi):
 * - 8 gülümseyen resimli kitap çiftlik hayvanı (300×300 SVG + ses taklitleri + Web Audio API tınıları)
 * - 2 adet 16:9 Çiftlik Sahnesi (Güneşli Kırmızı Ahır & Ördek Göleti)
 * - 4 adet etkileşimli bakım aracı (Saman, Elma Sepeti, Tımar Fırçası, Su Kovası)
 */

const FARM_ANIMALS_8 = Object.freeze([
  { id: 'cow', fileName: 'animal-cow.svg', trName: 'Benekli İnek', enName: 'Spotted Cow', soundTr: 'Mööö!', soundEn: 'Mooo!', favCare: 'hay_bundle', factTr: 'Taze otları ve sıcak sütü çok sever!', freqHz: 155 },
  { id: 'sheep', fileName: 'animal-sheep.svg', trName: 'Puf Koyun', enName: 'Fluffy Sheep', soundTr: 'Meee!', soundEn: 'Baaa!', favCare: 'soft_brush', factTr: 'Bulut gibi yumuşacık yünleri vardır!', freqHz: 330 },
  { id: 'duck', fileName: 'animal-duck.svg', trName: 'Sarı Ördek', enName: 'Yellow Duck', soundTr: 'Vak-vak!', soundEn: 'Quack-quack!', favCare: 'water_bucket', factTr: 'Gölette şıp-şıp yüzmeye bayılır!', freqHz: 466 },
  { id: 'chick', fileName: 'animal-chick.svg', trName: 'Minik Civciv', enName: 'Little Chick', soundTr: 'Cik-cik!', soundEn: 'Peep-peep!', favCare: 'apple_basket', factTr: 'Minik kanatlarını çırpıp zıplar!', freqHz: 988 },
  { id: 'pony', fileName: 'animal-pony.svg', trName: 'Neşeli Midilli', enName: 'Happy Pony', soundTr: 'İhaaa!', soundEn: 'Neigh!', favCare: 'apple_basket', factTr: 'Kıtır kırmızı elmalara bayılır!', freqHz: 415 },
  { id: 'goat', fileName: 'animal-goat.svg', trName: 'Zıplayan Keçi', enName: 'Bouncy Goat', soundTr: 'Meee-he!', soundEn: 'Maa-haa!', favCare: 'hay_bundle', factTr: 'Tepelere hop-hop tırmanmayı sever!', freqHz: 370 },
  { id: 'bunny', fileName: 'animal-bunny.svg', trName: 'Pamuk Tavşan', enName: 'Cotton Bunny', soundTr: 'Pıt-pıt!', soundEn: 'Hop-hop!', favCare: 'soft_brush', factTr: 'Uzun kulaklarını neşeyle oynatır!', freqHz: 622 },
  { id: 'bee', fileName: 'animal-bee.svg', trName: 'Bal Arısı', enName: 'Honey Bee', soundTr: 'Vızzz!', soundEn: 'Bzzzz!', favCare: 'water_bucket', factTr: 'Çiçeklerden altın gibi tatlı bal toplar!', freqHz: 523 },
]);

const FARM_SCENES_2 = Object.freeze([
  {
    id: 'morning_barn',
    fileName: 'farm-morning-barn.svg',
    trName: 'Güneşli Kırmızı Ahır',
    enName: 'Sunny Red Barn',
    hotspots: [
      { id: 'windmill', xPercent: 84, yPercent: 26, wordTr: 'Yel Değirmeni', wordEn: 'Windmill', funTr: 'Fır-fır! Değirmen rüzgârla döndü!' },
      { id: 'barn_door', xPercent: 22, yPercent: 52, wordTr: 'Ahır Kapısı', wordEn: 'Barn Door', funTr: 'Kapı açıldı, samanlıktan mis koku geldi!' },
    ],
  },
  {
    id: 'duck_pond',
    fileName: 'farm-duck-pond.svg',
    trName: 'Ördek Göleti & Elma Bahçesi',
    enName: 'Duck Pond & Orchard',
    hotspots: [
      { id: 'apple_tree', xPercent: 18, yPercent: 34, wordTr: 'Elma Ağacı', wordEn: 'Apple Tree', funTr: 'Pıt! Sepete iki kıtır elma düştü!' },
      { id: 'lily_pad', xPercent: 68, yPercent: 72, wordTr: 'Nilüfer Yaprağı', wordEn: 'Lily Pad', funTr: 'Gölette minik su halkaları oluştu!' },
    ],
  },
]);

const FARM_CARE_PROPS_4 = Object.freeze([
  { id: 'hay_bundle', fileName: 'care-hay-bundle.svg', trName: 'Altın Saman', enName: 'Hay Bundle', verbTr: 'Besle!' },
  { id: 'apple_basket', fileName: 'care-apple-basket.svg', trName: 'Elma Sepeti', enName: 'Apple Basket', verbTr: 'İkram Et!' },
  { id: 'soft_brush', fileName: 'care-soft-brush.svg', trName: 'Yumuşak Fırça', enName: 'Soft Brush', verbTr: 'Sev & Tara!' },
  { id: 'water_bucket', fileName: 'care-water-bucket.svg', trName: 'Serin Su', enName: 'Fresh Water', verbTr: 'Su Ver!' },
]);

let farmAudioCtx = null;

/**
 * Çocuk dostu çiftlik hayvanı tını sentezi (Web Audio API).
 * @param {string} animalId
 */
function playFarmAnimalCue(animalId) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!farmAudioCtx) farmAudioCtx = new Ctx();
  if (farmAudioCtx.state === 'suspended') farmAudioCtx.resume().catch(() => {});

  const animal = FARM_ANIMALS_8.find((a) => a.id === animalId) || FARM_ANIMALS_8[0];
  const now = farmAudioCtx.currentTime;
  const osc = farmAudioCtx.createOscillator();
  const gain = farmAudioCtx.createGain();
  osc.type = animal.id === 'cow' || animal.id === 'bee' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(animal.freqHz, now);
  osc.frequency.exponentialRampToValueAtTime(
    animal.id === 'cow' ? animal.freqHz * 0.8 : animal.freqHz * 1.28,
    now + 0.16,
  );
  osc.frequency.exponentialRampToValueAtTime(animal.freqHz * 0.95, now + 0.34);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(gain);
  gain.connect(farmAudioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.4);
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
 * 8 Sevimli Çiftlik Hayvanı SVG üreticisi (300×300).
 * @param {'cow'|'sheep'|'duck'|'chick'|'pony'|'goat'|'bunny'|'bee'} animalId
 * @param {{ uid?: string }} [options]
 */
function renderFarmAnimalSvg(animalId = 'cow', { uid = 'p19a' } = {}) {
  const u = `${uid}_${animalId}`;
  let art = '';
  const eyesSmile = (cx = 150, cy = 148) => `
    <circle cx="${cx - 18}" cy="${cy}" r="5.5" fill="#3D322C"/><circle cx="${cx - 20}" cy="${cy - 2}" r="1.8" fill="#FFFDF7"/>
    <circle cx="${cx + 18}" cy="${cy}" r="5.5" fill="#3D322C"/><circle cx="${cx + 16}" cy="${cy - 2}" r="1.8" fill="#FFFDF7"/>
    <circle cx="${cx - 28}" cy="${cy + 10}" r="6.5" fill="#EE9A82" opacity="0.45"/>
    <circle cx="${cx + 28}" cy="${cy + 10}" r="6.5" fill="#EE9A82" opacity="0.45"/>
    <path d="M${cx - 9} ${cy + 14} C${cx - 2} ${cy + 22} ${cx + 6} ${cy + 22} ${cx + 11} ${cy + 14}" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>`;

  switch (animalId) {
    case 'cow':
      art = `
        <path d="M98 86 C86 64 106 54 114 74 M202 86 C214 64 194 54 186 74" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
        <path d="M84 112 C56 106 54 134 80 134 M216 112 C244 106 246 134 220 134" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
        <path d="M84 128 C78 86 114 72 150 72 C186 72 222 86 216 128 L218 206 C218 232 82 232 82 206 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M90 102 C112 94 126 116 110 134 C96 144 82 132 90 102 Z M184 176 C202 164 218 184 206 208 C190 218 174 202 184 176 Z" fill="#6E5A4F"/>
        <path d="M104 166 C104 146 196 146 196 166 C196 194 104 194 104 166 Z" fill="#F6C8B8" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="132" cy="166" r="4" fill="#3D322C"/><circle cx="168" cy="166" r="4" fill="#3D322C"/>
        ${eyesSmile(150, 128)}`;
      break;
    case 'sheep':
      art = `
        <path d="M74 174 C56 144 74 104 104 102 C114 74 150 68 172 86 C204 78 234 108 222 142 C242 168 222 214 188 214 C168 234 124 234 108 214 C78 214 62 194 74 174 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M104 148 C102 118 124 104 150 104 C176 104 198 118 196 148 C194 180 106 180 104 148 Z" fill="#F2D9BE" stroke="#3D322C" stroke-width="4"/>
        <path d="M118 106 C126 88 152 84 166 96 C178 90 190 102 184 114 C164 118 134 118 118 106 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
        ${eyesSmile(150, 140)}`;
      break;
    case 'duck':
      art = `
        <path d="M84 186 C74 144 108 128 148 130 C196 132 232 152 224 192 C216 226 94 228 84 186 Z" fill="#F4D57A" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M104 122 C104 82 140 68 168 78 C194 88 200 124 180 144 C158 160 104 152 104 122 Z" fill="#F4D57A" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M182 110 C210 106 224 116 218 128 C210 138 184 134 178 126 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M116 172 C142 158 176 164 186 184 C166 202 126 198 116 172 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
        <circle cx="158" cy="108" r="5.5" fill="#3D322C"/><circle cx="156" cy="106" r="1.8" fill="#FFFDF7"/>`;
      break;
    case 'chick':
      art = `
        <path d="M138 78 C144 58 158 60 156 80 M154 80 C166 64 176 74 164 86" fill="none" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>
        <path d="M90 154 C84 102 118 78 150 78 C182 78 216 102 210 154 C204 206 96 206 90 154 Z" fill="#F6DC86" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M84 148 C62 138 62 172 90 174 M216 148 C238 138 238 172 210 174" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M138 150 L162 150 L150 168 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M132 204 L126 228 M168 204 L174 228" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>
        ${eyesSmile(150, 130)}`;
      break;
    case 'pony':
      art = `
        <path d="M104 88 L118 60 L132 88 M168 88 L182 60 L196 88" fill="#D59A62" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
        <path d="M92 140 C88 94 120 76 150 76 C180 76 212 94 208 140 L204 214 C202 232 98 232 96 214 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M126 76 C138 56 172 56 178 86 C166 96 138 98 126 76 Z" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.6"/>
        <path d="M110 172 C110 152 190 152 190 172 C190 202 110 202 110 172 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="3.6"/>
        ${eyesSmile(150, 134)}`;
      break;
    case 'goat':
      art = `
        <path d="M114 84 C102 58 118 52 128 76 M186 84 C198 58 182 52 172 76" fill="#EADBC7" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
        <path d="M94 140 C88 92 120 76 150 76 C180 76 212 92 206 140 L198 212 C194 228 106 228 102 212 Z" fill="#EFE4D6" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M140 214 L150 236 L160 214 Z" fill="#D5C4B0" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M104 188 L196 188" stroke="#81B29A" stroke-width="8" stroke-linecap="round"/>
        ${eyesSmile(150, 136)}`;
      break;
    case 'bunny':
      art = `
        <path d="M116 116 C100 56 124 44 138 96 M184 116 C200 56 176 44 162 96" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M118 106 C110 68 124 62 132 94 M182 106 C190 68 176 62 168 94" fill="#F4C7BA"/>
        <path d="M92 166 C86 118 118 96 150 96 C182 96 214 118 208 166 C202 220 98 220 92 166 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
        <circle cx="150" cy="156" r="5" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/>
        ${eyesSmile(150, 144)}`;
      break;
    default:
      art = `
        <path d="M126 112 C98 72 64 94 94 128 M174 112 C202 72 236 94 206 128" fill="#E6F4FA" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M84 158 C84 112 118 94 150 94 C182 94 216 112 216 158 C216 202 182 218 150 218 C118 218 84 202 84 158 Z" fill="#F4D26B" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M90 144 C126 154 174 154 210 144 M94 176 C128 186 172 186 206 176" fill="none" stroke="#3D322C" stroke-width="11" stroke-linecap="round"/>
        ${eyesSmile(150, 126)}`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="${animalId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F5E8D3"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M150 20 C228 20 280 72 280 150 C280 228 228 280 150 280 C72 280 20 228 20 150 C20 72 72 20 150 20 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Güneşli Çiftlik Sahnesi SVG üreticisi (1280×720).
 * @param {'morning_barn'|'duck_pond'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderFarmSceneSvg(sceneId = 'morning_barn', { uid = 'p19s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'duck_pond') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="duck_pond">
      <defs>
        ${paperFilter(u)}
        <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BCE0EE"/><stop offset="100%" stop-color="#FFFDF7"/>
        </linearGradient>
      </defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="url(#${u}_sky)"/>
        <path d="M0 374 C320 318 680 370 1000 328 C1130 312 1220 336 1280 352 L1280 720 L0 720 Z" fill="#8CC0A4" stroke="#3D322C" stroke-width="4"/>
        <!-- Cozy blue duck pond -->
        <path d="M360 544 C380 460 940 454 1024 548 C1080 618 900 688 680 684 C450 680 340 614 360 544 Z" fill="#7FB8D0" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M460 564 C520 554 580 574 640 564 M760 598 C820 588 880 606 930 594" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
        <!-- Apple tree left -->
        <path d="M174 320 L174 510" stroke="#8C5A3C" stroke-width="28" stroke-linecap="round"/>
        <path d="M72 288 C52 214 126 154 196 184 C256 164 314 224 284 294 C298 352 222 384 168 368 C108 380 58 338 72 288 Z" fill="#73A88C" stroke="#3D322C" stroke-width="4.2"/>
        <circle cx="136" cy="248" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
        <circle cx="218" cy="236" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
        <circle cx="182" cy="306" r="14" fill="#E07A5F" stroke="#3D322C" stroke-width="3"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="morning_barn">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <circle cx="640" cy="116" r="44" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M0 398 C280 342 620 374 960 346 C1100 334 1200 356 1280 374 L1280 720 L0 720 Z" fill="#92C4A8" stroke="#3D322C" stroke-width="4"/>
      <!-- Cozy red storybook barn left -->
      <path d="M98 334 L244 214 L390 334 L390 494 L98 494 Z" fill="#D96B52" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M84 342 L244 202 L404 342" fill="none" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M188 380 L300 380 L300 494 L188 494 Z" fill="#FFF4E0" stroke="#3D322C" stroke-width="4"/>
      <path d="M188 380 L300 494 M300 380 L188 494" stroke="#D96B52" stroke-width="5"/>
      <!-- Wooden fence & windmill right -->
      <path d="M1066 254 L1116 254 L1132 454 L1050 454 Z" fill="#E3B37A" stroke="#3D322C" stroke-width="4"/>
      <path d="M1091 254 L1026 184 M1091 254 L1156 184 M1091 254 L1026 324 M1091 254 L1156 324" stroke="#3D322C" stroke-width="8" stroke-linecap="round"/>
      <circle cx="1091" cy="254" r="14" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M410 478 L1260 478 M410 518 L1260 518" stroke="#C98A51" stroke-width="10" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/**
 * 4 Çiftlik Bakım Aracı SVG üreticisi (240×240).
 * @param {'hay_bundle'|'apple_basket'|'soft_brush'|'water_bucket'} propId
 * @param {{ uid?: string }} [options]
 */
function renderFarmCarePropSvg(propId = 'hay_bundle', { uid = 'p19p' } = {}) {
  const u = `${uid}_${propId}`;
  let art = '';
  if (propId === 'hay_bundle') {
    art = `<path d="M56 96 L184 96 L184 176 L56 176 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M96 96 L96 176 M144 96 L144 176" stroke="#E07A5F" stroke-width="7"/>`;
  } else if (propId === 'apple_basket') {
    art = `<circle cx="94" cy="112" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="144" cy="112" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="120" cy="96" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
           <path d="M64 126 L176 126 L162 186 L78 186 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>`;
  } else if (propId === 'soft_brush') {
    art = `<path d="M74 114 C74 86 166 86 166 114 C166 138 74 138 74 114 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 134 L156 134 L162 174 L78 174 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
           <path d="M98 138 L96 172 M120 138 L120 172 M142 138 L144 172" stroke="#3D322C" stroke-width="3"/>`;
  } else {
    art = `<path d="M76 96 L164 96 L154 186 L86 186 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M82 96 C82 54 158 54 158 96" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
           <path d="M84 114 C106 106 134 122 156 112" fill="none" stroke="#FFFDF7" stroke-width="5" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${propId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_FARM_PACK19 = {
    FARM_ANIMALS_8,
    FARM_SCENES_2,
    FARM_CARE_PROPS_4,
    playFarmAnimalCue,
    renderFarmAnimalSvg,
    renderFarmSceneSvg,
    renderFarmCarePropSvg,
  };
}

})();
// ---- 20-okyanus-alti-kesif (ocean-discovery-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 20: Bobo'nun Okyanus Altı Keşif & Hazine Avı
 * Dosya: src/assets-pack/studio-drops/20-okyanus-alti-kesif/ocean-discovery-kit.js
 *
 * - 8 gülümseyen deniz canlısı (300×300 SVG, sıfır korkutucu unsur, çift dilli ses & bilgi)
 * - 2 adet 16:9 Sualtı Sahnesi (Mercan Resifi & Işıltılı Akşam Lagünü)
 * - 6 adet gizli Okyanus Hazinesi (240×240 SVG — Hazine Avı oyunu)
 */

const SEA_CREATURES_8 = Object.freeze([
  { id: 'whale', fileName: 'sea-whale.svg', trName: 'Mavi Balina', enName: 'Blue Whale', soundTr: 'Fışşş-blup!', factTr: 'Sırtından gökkuşağı gibi su fışkırtır!', freqHz: 220 },
  { id: 'octopus', fileName: 'sea-octopus.svg', trName: 'Dansçı Ahtapot', enName: 'Dancing Octopus', soundTr: 'Şıp-şap!', factTr: 'Sekiz koluyla aynı anda alkış yapabilir!', freqHz: 349 },
  { id: 'turtle', fileName: 'sea-turtle.svg', trName: 'Deniz Kaplumbağası', enName: 'Sea Turtle', soundTr: 'Süzül-süzül!', factTr: 'Sakin akıntılarda keyifle yüzer!', freqHz: 294 },
  { id: 'clownfish', fileName: 'sea-clownfish.svg', trName: 'Palyaço Balığı', enName: 'Clownfish', soundTr: 'Blup-blup!', factTr: 'Mercanların arasında saklambaç oynar!', freqHz: 587 },
  { id: 'seahorse', fileName: 'sea-seahorse.svg', trName: 'Sihirli Denizatı', enName: 'Seahorse', soundTr: 'Tık-tık!', factTr: 'Kıvrık kuyruğuyla yosunlara tutunur!', freqHz: 659 },
  { id: 'starfish', fileName: 'sea-starfish.svg', trName: 'Denizyıldızı', enName: 'Starfish', soundTr: 'Parla-parla!', factTr: 'Beş koluyla deniz tabanında parlar!', freqHz: 784 },
  { id: 'crab', fileName: 'sea-crab.svg', trName: 'Neşeli Yengeç', enName: 'Happy Crab', soundTr: 'Çıt-çıt!', factTr: 'Yana yana yürüyüp ritim tutar!', freqHz: 440 },
  { id: 'jellyfish', fileName: 'sea-jellyfish.svg', trName: 'Fener Denizanası', enName: 'Lantern Jelly', soundTr: 'Işıl-ışıl!', factTr: 'Gece lagününde fener gibi yumuşak parlar!', freqHz: 523 },
]);

const OCEAN_SCENES_2 = Object.freeze([
  { id: 'coral_reef', fileName: 'ocean-coral-reef.svg', trName: 'Güneşli Mercan Resifi', enName: 'Sunny Coral Reef' },
  { id: 'twilight_lagoon', fileName: 'ocean-twilight-lagoon.svg', trName: 'Işıltılı Akşam Lagünü', enName: 'Glowing Twilight Lagoon' },
]);

const OCEAN_TREASURES_6 = Object.freeze([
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
function playOceanBubbleCue(baseHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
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
function renderSeaCreatureSvg(creatureId = 'whale', { uid = 'p20c' } = {}) {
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
function renderOceanSceneSvg(sceneId = 'coral_reef', { uid = 'p20s' } = {}) {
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
function renderOceanTreasureSvg(trId = 'pearl_shell', { uid = 'p20t' } = {}) {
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

})();
// ---- 21-uzay-yolculugu-ve-hikayeler (space-explorer-and-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 21: Uzay Yolculuğu, 8 Gezegen & 6 Büyük Keşif Hikâyesi
 * Dosya: src/assets-pack/studio-drops/21-uzay-yolculugu-ve-hikayeler/space-explorer-and-tales.js
 *
 * - 8 gülümseyen resimli kitap gezegeni ve gök cismi (260×260 SVG, TR/EN eğlenceli bilgi + uzay tınısı)
 * - 2 adet 16:9 Sakin Alacakaranlık Uzay Sahnesi (Yıldız Tarlası & Ay Pikniği — korkutucu siyah yok!)
 * - 2 adet Uzay Aracı (Yıldız Roketi & Puf Ay Arabası)
 * - 6 adet 4-sahneli neşeli "Çiftlik, Okyanus & Uzay" keşif hikâyesi (`EXPLORER_TALES_6`) + 6 kapak SVG
 */

const SOLAR_PLANETS_8 = Object.freeze([
  { id: 'sun', fileName: 'planet-sun.svg', trName: 'Sıcacık Güneş', enName: 'Warm Sun', factTr: 'Bütün gezegenlere sıcak ışık ve neşe verir!', freqHz: 523.25 },
  { id: 'earth', fileName: 'planet-earth.svg', trName: 'Mavi Yuvamız Dünya', enName: 'Blue Earth', factTr: 'Denizlerin, ağaçların ve bizim güzel evimiz!', freqHz: 587.33 },
  { id: 'moon', fileName: 'planet-moon.svg', trName: 'Ay Dede', enName: 'Cozy Moon', factTr: 'Geceleri penceremizden yumuşak ışıkla bakar!', freqHz: 659.25 },
  { id: 'mars', fileName: 'planet-mars.svg', trName: 'Kızıl Mars', enName: 'Red Mars', factTr: 'Kırmızı kumlarında zıpzıp yürümek çok eğlenceli!', freqHz: 440.0 },
  { id: 'saturn', fileName: 'planet-saturn.svg', trName: 'Halkalı Satürn', enName: 'Ringed Saturn', factTr: 'Etrafında ışıl ışıl buzdan hulahop halkası vardır!', freqHz: 783.99 },
  { id: 'jupiter', fileName: 'planet-jupiter.svg', trName: 'Dev Jüpiter', enName: 'Giant Jupiter', factTr: 'Çizgili pijamalı en büyük gezegen dostumuz!', freqHz: 329.63 },
  { id: 'neptune', fileName: 'planet-neptune.svg', trName: 'Mavi Neptün', enName: 'Blue Neptune', factTr: 'Masal gibi masmavi rüzgârların dans ettiği gezegen!', freqHz: 698.46 },
  { id: 'comet', fileName: 'planet-comet.svg', trName: 'Dilek Yıldızı', enName: 'Wish Comet', factTr: 'Kuyruğundan pırıltılar saçarak gökyüzünde uçar!', freqHz: 880.0 },
]);

const SPACE_SCENES_2 = Object.freeze([
  { id: 'star_meadow', fileName: 'space-star-meadow.svg', trName: 'Yıldız Tarlası & Yörüngeler', enName: 'Starlight Orbits' },
  { id: 'moon_picnic', fileName: 'space-moon-picnic.svg', trName: 'Ay Yüzeyinde Zıplama', enName: 'Moon Bounce Picnic' },
]);

const SPACE_GEAR_2 = Object.freeze([
  { id: 'star_rocket', fileName: 'gear-star-rocket.svg', trName: 'Yıldız Roketi', enName: 'Star Rocket', actionTr: '3-2-1 Fırlat!' },
  { id: 'moon_rover', fileName: 'gear-moon-rover.svg', trName: 'Puf Ay Arabası', enName: 'Moon Rover', actionTr: 'Zıp-zıp Sür!' },
]);

const EXPLORER_TALES_6 = Object.freeze([
  {
    id: 'farm_counting_sheep',
    fileName: 'cover-farm-counting-sheep.svg',
    titleTr: 'Zıplayan Puf Koyunların Dansı',
    titleEn: 'Dance of the Bouncy Sheep',
    taglineTr: 'Koyunlar çitin üstünden atlarken Pipo’yla komik bir ritim tuttu!',
    valueTr: 'Neşeyle Saymak',
    realm: 'farm',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Günaydın çiftlik! Puf koyunlar çayırda hop-hop zıplıyor.', age34En: 'Good morning farm! Fluffy sheep hop on the meadow.', age57Tr: 'Bobo ve Kirpi Pipo güneşli kırmızı ahıra varınca bulut gibi koyunların dans ettiğini gördü.', age57En: 'When Bobo and Pipo reached the sunny red barn, they saw fluffy sheep dancing!', interactiveActionTr: 'Koyunları Say: 1-2-3!', funnyTwistTr: 'Üçüncü koyun havada takla atıp Pipo’ya göz kırptı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Pipo yumuşak fırçayı aldı, koyunun yününü taradı!', age34En: 'Pipo picked the soft brush to comb the fluffy wool!', age57Tr: 'Pipo koyunun bulut yününü tararken fırçanın ucundan pamuk gibi bir bukle fırladı!', age57En: 'As Pipo brushed the cloud-soft wool, a silly fluffy curl popped right up!', interactiveActionTr: 'Yumuşak Fırçayla Tara!', funnyTwistTr: 'Koyunun başında komik bir yıldız saç modeli oluştu!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Bobo saman balyası getirdi, koyunlar "Meee!" dedi.', age34En: 'Bobo brought golden hay, and the sheep cheered "Baaa!"', age57Tr: 'İki dost altın samanları paylaştırdı; ahırın yel değirmeni bile neşeyle dönmeye başladı.', age57En: 'The friends shared golden hay, and even the barn windmill spun happily!', interactiveActionTr: 'Saman İkram Et!', funnyTwistTr: 'Koyunlar teşekkür etmek için el ele verip çember dansı yaptı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Hayvan dostlara iyi bakmak kalbimizi ısıtır!', age34En: 'Caring for animal friends warms our hearts!', age57Tr: 'Çiftlik sabahı kahkahalarla doldu. Şimdi hangi hayvan dostu ziyaret edelim?', age57En: 'The farm morning glowed with laughter. Which animal friend shall we visit next?', interactiveActionTr: 'Meee Diye Selamla!', funnyTwistTr: 'Bütün ahır hep bir ağızdan neşeli bir koro yaptı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Benekli İneğe Saman Ver', replyTr: 'Mööö! İnek sevinçle kulaklarını salladı!', replyEn: 'Mooo! The cow wiggled her ears happily!' },
      { id: 'c2', labelTr: 'Midilliye Kıtır Elma Ver', replyTr: 'İhaaa! Midilli kıtır elmaya bayıldı!', replyEn: 'Neigh! The pony loved the crunchy apple!' },
    ],
  },
  {
    id: 'farm_duck_parade',
    fileName: 'cover-farm-duck-parade.svg',
    titleTr: 'Şapkalı Ördeklerin Gölet Geçidi',
    titleEn: 'Parade of the Hat-Wearing Ducks',
    taglineTr: 'Nilüfer yaprağını şapka yapan ördekler Toto’yla yarıştı!',
    valueTr: 'Sabır & Keyifle İlerlemek',
    realm: 'farm',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'idle_alive', friendMotion: 'joy_bounce', age34Tr: 'Vak-vak! Sarı ördekler gölette sıra olmuş yüzüyor.', age34En: 'Quack-quack! Yellow ducks swim in a happy line.', age57Tr: 'Bobo ve Toto elma bahçesinin yanındaki gölette nilüfer şapkalı üç ördek gördü!', age57En: 'At the orchard pond, Bobo and Toto spotted three ducks wearing lily-pad hats!', interactiveActionTr: 'Ördeklerle Vak-Vak De!', funnyTwistTr: 'En küçük ördek şapkasını rüzgârla havalandırıp tekrar kafasına kondurdu!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'curious_lean', age34Tr: 'Ördekler Toto’yu görünce: "Sen de geçide katıl!" dedi.', age34En: 'The ducks smiled at Toto: "Join our parade!"', age57Tr: 'Toto yavaş ama çok düzenli yüzüyordu; ördekler onun neşeli ritmine bayıldı!', age57En: 'Toto swam slowly and steadily, and the ducks loved his calm rhythm!', interactiveActionTr: 'Suya Şıp-Şıp Dokun!', funnyTwistTr: 'Gölette rengârenk su halkaları kalp şekline dönüştü!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Elma ağacından kıtır elmalar düştü, piknik başladı!', age34En: 'Crunchy apples fell from the tree—picnic time!', age57Tr: 'Bobo ağaçtan düşen elmaları sepete topladı; gölet kenarında herkes şarkı söyledi.', age57En: 'Bobo gathered sweet apples in the basket while everyone sang by the pond.', interactiveActionTr: 'Elma Sepetini Salla!', funnyTwistTr: 'İki bal arısı da vızıldayarak şarkıya korodan katıldı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'joy_bounce', age34Tr: 'Herkesin kendi hızı çok özeldir!', age34En: 'Everyone’s own pace is wonderfully special!', age57Tr: 'Gölet geçidi alkışlarla bitti. Sence ördeklere yeni şapka ne olsun?', age57En: 'The pond parade ended with cheers. What new hat should the ducks try?', interactiveActionTr: 'Geçidi Alkışla!', funnyTwistTr: 'Ördekler sırayla suya dalıp neşeli kabarcıklar çıkardı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Papatya Tacı Şapka', replyTr: 'Vak-vak! Çiçekli ördekler çok şık oldu!', replyEn: 'Quack! The daisy-crowned ducks look lovely!' },
      { id: 'c2', labelTr: 'Kâğıt Kaptan Şapkası', replyTr: 'Kaptan Ördekler gölette selam veriyor!', replyEn: 'Captain Ducks salute across the pond!' },
    ],
  },
  {
    id: 'ocean_giggle_whale',
    fileName: 'cover-ocean-giggle-whale.svg',
    titleTr: 'Köpük Üfleyen Şakacı Balina',
    titleEn: 'The Bubble-Blowing Whale',
    taglineTr: 'Mavi balina her güldüğünde gökkuşağı köpükleri yükseldi!',
    valueTr: 'Merakla Keşfetmek',
    realm: 'ocean',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Blup-blup! Sarı denizaltıyla mercan resifine daldık.', age34En: 'Bloop-bloop! We dived to the coral reef in our submarine.', age57Tr: 'Bobo ve Baykuş Lulu mercan bahçesinde dev ama çok sevimli bir mavi balinayla tanıştı.', age57En: 'In the coral garden, Bobo and Lulu met a giant, smiling blue whale!', interactiveActionTr: 'Balinaya El Salla!', funnyTwistTr: 'Balina "Fışşş!" diye su püskürttü ve kocaman bir gökkuşağı köpüğü çıktı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Köpüğün içinde minik palyaço balığı takla atıyor!', age34En: 'A tiny clownfish is flipping inside the bubble!', age57Tr: 'Lulu köpüklerin resmini çizerken dansçı ahtapot sekiz koluyla aynı anda selam verdi!', age57En: 'While Lulu sketched the bubbles, a dancing octopus waved with all eight arms!', interactiveActionTr: 'Köpükleri Patlat!', funnyTwistTr: 'Her patlayan köpükten tatlı bir sualtı melodisi duyuldu!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'İncili istiridye açıldı! İçinde parlayan yıldız var.', age34En: 'The pearl shell opened! A shiny pearl glows inside.', age57Tr: 'Mavi balina onlara gizli hazine köşesini gösterdi; herkes incili kabuğa hayran kaldı.', age57En: 'The blue whale showed them the secret treasure cove with a glowing pearl!', interactiveActionTr: 'İstiridyeyi Aç!', funnyTwistTr: 'İnci parlayınca bütün denizyıldızları ışıl ışıl dans etti!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Okyanus ne kadar renkli ve dostça!', age34En: 'The ocean is so colorful and friendly!', age57Tr: 'Sualtı gezisi tamamlandı. Hazine sandığına hangi deniz hatırasını çizelim?', age57En: 'The ocean trip ended happily. Which sea treasure shall we draw?', interactiveActionTr: 'Fışşş Diye Veda Et!', funnyTwistTr: 'Mavi balina son kez kalp şeklinde dev bir kabarcık üfledi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlak İncili Kabuk', replyTr: 'Işıl ışıl inci defterimize eklendi!', replyEn: 'The glowing pearl is in our sketchbook!' },
      { id: 'c2', labelTr: 'Altın Pusula', replyTr: 'Yeni deniz maceralarına pusulamız hazır!', replyEn: 'Our compass is ready for new sea adventures!' },
    ],
  },
  {
    id: 'ocean_crab_band',
    fileName: 'cover-ocean-crab-band.svg',
    titleTr: 'Yengeçlerin Kabuk Orkestrası',
    titleEn: 'The Crabs’ Shell Orchestra',
    taglineTr: 'Yana yana yürüyen yengeçler deniz kabuğuyla konser verdi!',
    valueTr: 'Takım Ruhu',
    realm: 'ocean',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Kirpi Pipo', boboMotion: 'curious_lean', friendMotion: 'clap_dance', age34Tr: 'Çıt-çıt! Kumsalda neşeli bir yengeç ritim tutuyor!', age34En: 'Click-clack! A happy crab taps a beat on the sand!', age57Tr: 'Bobo ve Pipo akşam lagününde deniz kabuğu borazanlarıyla prova yapan yengeçleri buldu.', age57En: 'In the glowing lagoon, Bobo and Pipo found crabs rehearsing with shell trumpets!', interactiveActionTr: 'Çıt-Çıt Ritim Tut!', funnyTwistTr: 'Yengeç yana doğru yürürken heyecandan kendi gölgesiyle çarpışıp güldü!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Fener denizanası sahneye yumuşak ışık verdi!', age34En: 'The lantern jellyfish lit up the stage softly!', age57Tr: 'Fener denizanaları yukarıda renkli lambalar gibi parladı; denizatı da melodiye katıldı!', age57En: 'Lantern jellies glowed overhead like warm lamps as a seahorse joined the tune!', interactiveActionTr: 'Kabuk Borazanı Çal!', funnyTwistTr: 'Tuuu sesi çıkınca kumdaki denizyıldızları yıldız gibi sıçradı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Bobo ve Pipo yengeç yürüyüşü yapıp kahkaha attı!', age34En: 'Bobo and Pipo did the silly crab walk and giggled!', age57Tr: 'İki dost yana yana yengeç dansı yapınca bütün mercan resifi alkışla çınladı.', age57En: 'Both friends did the sideways crab dance and the whole coral reef cheered!', interactiveActionTr: 'Yengeç Dansı Yap!', funnyTwistTr: 'Bobo’nun kesesinden minik bir su kabarcığı fırlayıp şapka oldu!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Birlikte çalınca okyanus bile dans ediyor!', age34En: 'When we play together, even the ocean dances!', age57Tr: 'Sualtı konseri harika geçti. Şimdi hangi deniz dostuna alkış gönderelim?', age57En: 'The underwater concert was a hit. Which sea friend gets our biggest cheer?', interactiveActionTr: 'Büyük Alkış Gönder!', funnyTwistTr: 'Lagün yüzlerce minik ışıklı kabarcıkla parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Dansçı Ahtapota Alkış', replyTr: 'Ahtapot sekiz koluyla eğilip selam verdi!', replyEn: 'The octopus bowed with all eight arms!' },
      { id: 'c2', labelTr: 'Fener Denizanalarına Alkış', replyTr: 'Denizanaları gökkuşağı gibi parıldadı!', replyEn: 'The lantern jellies shimmered like a rainbow!' },
    ],
  },
  {
    id: 'space_saturn_hula',
    fileName: 'cover-space-saturn-hula.svg',
    titleTr: 'Satürn’ün Hulahop Halkası',
    titleEn: 'Saturn’s Hula-Hoop Ring',
    taglineTr: 'Yıldız roketiyle uçan Bobo, Satürn’le hulahop çevirdi!',
    valueTr: 'Cesaret & Hayal Etmek',
    realm: 'space',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: '3-2-1 Fırlat! Yıldız roketi gökyüzüne uçtu!', age34En: '3-2-1 Blast off! The star rocket soared into the sky!', age57Tr: 'Bobo ve Kaplumbağa Toto puf koltuklu yıldız roketine binip alacakaranlık uzayına uçtu.', age57En: 'Bobo and Toto hopped into their cozy star rocket and zoomed into twilight space!', interactiveActionTr: 'Roketi Fırlat: 3-2-1!', funnyTwistTr: 'Roketin arkasından duman yerine ışıl ışıl yıldız şekerleri çıktı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'giggle_wiggle', age34Tr: 'Bak Bobo! Satürn belinde parlak hulahop çeviriyor!', age34En: 'Look Bobo! Saturn is spinning a shiny hula hoop!', age57Tr: 'Halkalı Satürn onlara el sallayıp "Halkamda benimle dönmek ister misiniz?" diye sordu.', age57En: 'Ringed Saturn waved and asked if they wanted to twirl along the sparkly ring!', interactiveActionTr: 'Halkada Dön!', funnyTwistTr: 'Toto havada süzülüp yavaş çekimde komik bir takla attı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Kuyruklu dilek yıldızı yanlarından vınn geçti!', age34En: 'A wishing comet zoomed right past them!', age57Tr: 'Bobo, Toto ve Satürn birlikte gülerek Mavi Yuvamız Dünya’ya uzaktan el salladı.', age57En: 'Bobo, Toto, and Saturn laughed together and waved back to Blue Earth!', interactiveActionTr: 'Dünyaya El Salla!', funnyTwistTr: 'Kuyruklu yıldız havada kocaman gülen bir yüz çizdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Uzay çok büyük ama dostlarla sıcacık!', age34En: 'Space is big, yet cozy with friends!', age57Tr: 'Uzay macerası neşeyle sürdü. Sırada hangi gezegene uğrayalım?', age57En: 'The space voyage was joyful. Which planet shall we visit next?', interactiveActionTr: 'Yıldız Dileği Tut!', funnyTwistTr: 'Roket pırıl pırıl parlayıp neşeli bir melodi çaldı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kızıl Mars’ta Zıplayalım', replyTr: 'Zıp-zıp! Kızıl kumlarda dev sıçrayışlar yapıyoruz!', replyEn: 'Boing! Giant happy jumps on Red Mars!' },
      { id: 'c2', labelTr: 'Mavi Yuvamız Dünya’ya Dönelim', replyTr: 'Yuvamıza tatlı bir iniş yaptık, hoş geldik!', replyEn: 'A gentle landing right back home on Earth!' },
    ],
  },
  {
    id: 'space_moon_cheese',
    fileName: 'cover-space-moon-cheese.svg',
    titleTr: 'Ay Dede’nin Sütlü Kurabiyesi',
    titleEn: 'Moon’s Cozy Milk & Cookies',
    taglineTr: 'Ay yüzeyinde zıplayan Bobo ve Lulu, Ay Dede’yle piknik yaptı!',
    valueTr: 'Huzurlu Akşam & Paylaşım',
    realm: 'space',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'idle_alive', friendMotion: 'curious_lean', age34Tr: 'Ay Dede’ye geldik! Burada adımlarımız pamuk gibi hafif.', age34En: 'We reached the Moon! Our steps feel light as cotton.', age57Tr: 'Bobo ve Baykuş Lulu puf tekerlekli ay arabasıyla Ay Dede’nin ışıklı tepesine çıktı.', age57En: 'Bobo and Lulu drove the fluffy moon rover up to Moon’s glowing hilltop.', interactiveActionTr: 'Ayda Zıpla!', funnyTwistTr: 'Bobo tek zıplayışta havada kelebek gibi yavaşça süzüldü!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Ay Dede güldü: "Hoş geldiniz, sıcak süt ister misiniz?"', age34En: 'Moon smiled: "Welcome friends, would you like warm milk?"', age57Tr: 'Meğer Ay Dede’nin kraterlerinden birinde yıldız şeklinde puf kurabiyeler pişiyormuş!', age57En: 'Inside a cozy moon crater, star-shaped fluffy cookies were baking!', interactiveActionTr: 'Yıldız Kurabiye Al!', funnyTwistTr: 'Kurabiye havada uçup Lulu’nun kanadına kondu, ikisi de kıkırdadı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'sleepy_yawn', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızlar parladı, Bobo tatlı tatlı esnedi.', age34En: 'Stars twinkled, and Bobo let out a cozy yawn.', age57Tr: 'Sütlü kurabiye pikniği bitince gökyüzünde yumuşak bir ninni esintisi başladı.', age57En: 'After the cozy cookie picnic, a gentle lullaby breeze floated across the stars.', interactiveActionTr: 'Yıldızlara İyi Geceler De!', funnyTwistTr: 'Ay Dede üstlerine yıldız tozundan sıcacık bir battaniye örttü!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'İyi geceler Ay Dede, yarın yine keşfe çıkalım!', age34En: 'Goodnight Moon, let us explore again tomorrow!', age57Tr: 'Ay pikniği huzurla bitti. Yıldız battaniyeni hangi renkte seçersin?', age57En: 'The moon picnic ended peacefully. Which color star blanket do you pick?', interactiveActionTr: 'Ay’a El Salla!', funnyTwistTr: 'Ay Dede tatlı tatlı göz kırpıp iyi geceler diledi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Lavanta Yıldızlı Battaniye', replyTr: 'Yumuşacık lavanta rüyalar seni sarıyor!', replyEn: 'Soft lavender dreams wrap around you!' },
      { id: 'c2', labelTr: 'Bal Sarısı Güneş Battaniyesi', replyTr: 'Sıcacık bal sarısı yıldızlar sabaha kadar parlasın!', replyEn: 'Warm honey stars glow until morning!' },
    ],
  },
]);

function getExplorerTaleById(taleId) {
  return EXPLORER_TALES_6.find((t) => t.id === taleId) || EXPLORER_TALES_6[0];
}

let spaceAudioCtx = null;

/**
 * Yumuşak uzay çanı & yıldız arpeji (Web Audio API).
 * @param {number} [baseHz]
 */
function playSpaceChimeCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!spaceAudioCtx) spaceAudioCtx = new Ctx();
  if (spaceAudioCtx.state === 'suspended') spaceAudioCtx.resume().catch(() => {});

  const now = spaceAudioCtx.currentTime;
  [1, 1.25, 1.5].forEach((m, i) => {
    const osc = spaceAudioCtx.createOscillator();
    const gain = spaceAudioCtx.createGain();
    const st = now + i * 0.08;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.11, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.45);
    osc.connect(gain);
    gain.connect(spaceAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.48);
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
 * 8 Gülümseyen Gezegen & Gök Cismi SVG üreticisi (260×260).
 * @param {'sun'|'earth'|'moon'|'mars'|'saturn'|'jupiter'|'neptune'|'comet'} planetId
 * @param {{ uid?: string }} [options]
 */
function renderPlanetSvg(planetId = 'saturn', { uid = 'p21p' } = {}) {
  const u = `${uid}_${planetId}`;
  const face = `<circle cx="116" cy="126" r="4.8" fill="#3D322C"/><circle cx="144" cy="126" r="4.8" fill="#3D322C"/>
    <path d="M122 138 C128 146 134 146 140 138" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  let art = '';

  if (planetId === 'sun') {
    art = `<g stroke="#F2CC8F" stroke-width="9" stroke-linecap="round">
             <path d="M130 42 L130 62 M130 198 L130 218 M42 130 L62 130 M198 130 L218 130 M68 68 L82 82 M178 178 L192 192 M192 68 L178 82 M82 178 L68 192"/>
           </g>
           <circle cx="130" cy="130" r="56" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>${face}`;
  } else if (planetId === 'earth') {
    art = `<circle cx="130" cy="130" r="62" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 114 C98 92 128 96 122 124 C116 142 94 148 84 114 Z M148 134 C166 118 186 132 176 158 C164 176 140 162 148 134 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3"/>${face}`;
  } else if (planetId === 'moon') {
    art = `<circle cx="130" cy="130" r="60" fill="#F6E9CE" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="100" cy="100" r="10" fill="#E6D2AE" stroke="#3D322C" stroke-width="2.4"/>
           <circle cx="164" cy="152" r="12" fill="#E6D2AE" stroke="#3D322C" stroke-width="2.4"/>${face}`;
  } else if (planetId === 'mars') {
    art = `<circle cx="130" cy="130" r="58" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="158" cy="104" r="10" fill="#C9644A" opacity="0.7"/>
           <circle cx="102" cy="154" r="12" fill="#C9644A" opacity="0.7"/>${face}`;
  } else if (planetId === 'saturn') {
    art = `<ellipse cx="130" cy="136" rx="96" ry="28" transform="rotate(-14 130 136)" fill="none" stroke="#F2CC8F" stroke-width="16"/>
           <ellipse cx="130" cy="136" rx="96" ry="28" transform="rotate(-14 130 136)" fill="none" stroke="#3D322C" stroke-width="3.6"/>
           <circle cx="130" cy="130" r="50" fill="#E6B27B" stroke="#3D322C" stroke-width="4.2"/>${face}`;
  } else if (planetId === 'jupiter') {
    art = `<circle cx="130" cy="130" r="66" fill="#E9B886" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M70 108 C110 100 150 100 190 108 M68 154 C110 162 150 162 192 154" fill="none" stroke="#E07A5F" stroke-width="10" stroke-linecap="round" opacity="0.65"/>${face}`;
  } else if (planetId === 'neptune') {
    art = `<circle cx="130" cy="130" r="58" fill="#5D8BB0" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 152 C112 144 148 160 176 148" fill="none" stroke="#B7DCEB" stroke-width="7" stroke-linecap="round"/>${face}`;
  } else {
    art = `<path d="M56 178 C92 162 126 142 158 112" fill="none" stroke="#F2CC8F" stroke-width="20" stroke-linecap="round"/>
           <path d="M158 70 L170 102 L204 106 L178 128 L186 162 L158 142 L130 162 L138 128 L112 106 L146 102 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="260" height="260" role="img" aria-label="${planetId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#6B6491"/><stop offset="100%" stop-color="#4A446B"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M130 18 C198 18 242 62 242 130 C242 198 198 242 130 242 C62 242 18 198 18 130 C18 62 62 18 130 18 Z" fill="url(#${u}_bg)" stroke="#9C87C2" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Alacakaranlık Uzay Sahnesi SVG üreticisi (1280×720 — korkutucu siyah yok!).
 * @param {'star_meadow'|'moon_picnic'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderSpaceSceneSvg(sceneId = 'star_meadow', { uid = 'p21s' } = {}) {
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4B567C"/><stop offset="55%" stop-color="#6E6599"/><stop offset="100%" stop-color="#9C87C2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <!-- Gentle orbital paths -->
    <ellipse cx="640" cy="360" rx="540" ry="210" fill="none" stroke="#F6F0E6" stroke-width="3" stroke-dasharray="10 14" opacity="0.35"/>
    <ellipse cx="640" cy="360" rx="360" ry="138" fill="none" stroke="#F2CC8F" stroke-width="3" stroke-dasharray="8 12" opacity="0.4"/>
    <!-- Twinkling stars -->
    <g fill="#F2CC8F">
      <path d="M180 120 Q184 106 188 120 Q202 124 188 128 Q184 142 180 128 Q166 124 180 120 Z"/>
      <path d="M1060 144 Q1064 130 1068 144 Q1082 148 1068 152 Q1064 166 1060 152 Q1046 148 1060 144 Z"/>
      <circle cx="420" cy="96" r="5"/><circle cx="880" cy="108" r="6"/><circle cx="290" cy="240" r="4"/>
    </g>
    ${
      sceneId === 'moon_picnic'
        ? `<path d="M0 510 C320 434 960 434 1280 510 L1280 720 L0 720 Z" fill="#F6E9CE" stroke="#3D322C" stroke-width="4.5"/>
           <ellipse cx="260" cy="586" rx="68" ry="22" fill="#E3D0AB" stroke="#3D322C" stroke-width="3"/>
           <ellipse cx="980" cy="596" rx="82" ry="26" fill="#E3D0AB" stroke="#3D322C" stroke-width="3"/>
           <circle cx="1040" cy="170" r="56" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
           <path d="M1012 158 C1028 140 1054 146 1050 172 C1042 188 1018 184 1012 158 Z" fill="#81B29A"/>`
        : `<circle cx="220" cy="510" r="78" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="1060" cy="480" r="92" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <ellipse cx="1060" cy="488" rx="146" ry="32" transform="rotate(-14 1060 488)" fill="none" stroke="#F2CC8F" stroke-width="14"/>
           <path d="M140 620 C420 564 860 564 1140 620 L1280 720 L0 720 Z" fill="#FFFDF7" opacity="0.22"/>`
    }
  </g>
</svg>`;
}

/**
 * 2 Uzay Aracı SVG üreticisi (280×280).
 * @param {'star_rocket'|'moon_rover'} gearId
 * @param {{ uid?: string }} [options]
 */
function renderSpaceGearSvg(gearId = 'star_rocket', { uid = 'p21g' } = {}) {
  const u = `${uid}_${gearId}`;
  const art =
    gearId === 'star_rocket'
      ? `<path d="M98 182 L64 218 L104 212 Z M182 182 L216 218 L176 212 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M140 48 C176 82 186 142 178 206 L102 206 C94 142 104 82 140 48 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M112 94 C128 84 152 84 168 94 C160 72 150 56 140 48 C130 56 120 72 112 94 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
         <circle cx="140" cy="134" r="24" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
         <path d="M118 206 C126 238 154 238 162 206 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>`
      : `<path d="M74 142 L206 142 L216 184 L64 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M94 142 C102 98 178 98 186 142 Z" fill="#B7DCEB" stroke="#3D322C" stroke-width="4"/>
         <circle cx="96" cy="196" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
         <circle cx="184" cy="196" r="22" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" width="280" height="280" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M140 20 C214 20 260 66 260 140 C260 214 214 260 140 260 C66 260 20 214 20 140 C20 66 66 20 140 20 Z" fill="#5D5682" stroke="#9C87C2" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Büyük Keşif Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderExplorerTaleCoverSvg(taleId, { uid = 'p21c' } = {}) {
  const tale = getExplorerTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const colors =
    tale.realm === 'farm'
      ? { bg: '#FFF4E0', band: '#81B29A', star: '#E07A5F' }
      : tale.realm === 'ocean'
        ? { bg: '#E3F3FA', band: '#6BA3BE', star: '#F2CC8F' }
        : { bg: '#EAE4F6', band: '#6E6599', star: '#F2CC8F' };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${colors.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${colors.band}" opacity="0.32"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${colors.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
    <circle cx="56" cy="54" r="10" fill="${colors.band}" stroke="#3D322C" stroke-width="2.8"/>
    <circle cx="264" cy="54" r="10" fill="${colors.star}" stroke="#3D322C" stroke-width="2.8"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SPACE_EXPLORER_PACK21 = {
    SOLAR_PLANETS_8,
    SPACE_SCENES_2,
    SPACE_GEAR_2,
    EXPLORER_TALES_6,
    getExplorerTaleById,
    playSpaceChimeCue,
    renderPlanetSvg,
    renderSpaceSceneSvg,
    renderSpaceGearSvg,
    renderExplorerTaleCoverSvg,
  };
}

})();
// ---- 22-bobo-gunluk-rutin-ve-bakim (daily-routine-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 22: Bobo'nun Sabah-Akşam Neşeli Rutinleri
 * Dosya: src/assets-pack/studio-drops/22-bobo-gunluk-rutin-ve-bakim/daily-routine-kit.js
 *
 * 3–7 yaş için günlük öz-bakımı eğlenceli oyuna çeviren paket:
 * - 8 Etkileşimli Rutin Adımı & Aracı (260×260 SVG, sabah/akşam kategorisi + Web Audio neşeli ses efekti)
 * - 2 adet 16:9 Ev İçi Sıcak Sahne (Köpüklü Banyo Köşesi & Sıcak Masal Odası)
 * - 4 adet Rutin Başarı Madalyonu (240×240 SVG)
 */

const ROUTINE_STEPS_8 = Object.freeze([
  { id: 'toothbrush', fileName: 'routine-toothbrush.svg', trName: 'Köpüklü Diş Fırçası', enName: 'Sparkle Brush', period: 'both', verbTr: 'Fırçala!', cheerTr: 'Fırç-fırç! İnci gibi pırıl pırıl dişler!', motion: 'tool_action', badgeId: 'sparkle_teeth', freqHz: 523.25 },
  { id: 'bubble_soap', fileName: 'routine-bubble-soap.svg', trName: 'Baloncuklu Sabun', enName: 'Bubble Soap', period: 'both', verbTr: 'Ellerini Yıka!', cheerTr: 'Şıp-şap! Köpükler dans ediyor, eller tertemiz!', motion: 'giggle_wiggle', badgeId: 'clean_hands', freqHz: 587.33 },
  { id: 'warm_towel', fileName: 'routine-warm-towel.svg', trName: 'Yumuşak Havlu', enName: 'Cozy Towel', period: 'morning', verbTr: 'Kurulan!', cheerTr: 'Puf puf yumuşacık havluyla kurulandık!', motion: 'warm_hug', badgeId: 'clean_hands', freqHz: 659.25 },
  { id: 'sunny_breakfast', fileName: 'routine-sunny-breakfast.svg', trName: 'Güneşli Kahvaltı', enName: 'Sunny Breakfast', period: 'morning', verbTr: 'Enerji Al!', cheerTr: 'Mmm! Güne süper enerjiyle başladık!', motion: 'joy_bounce', badgeId: 'sparkle_teeth', freqHz: 698.46 },
  { id: 'toy_basket', fileName: 'routine-toy-basket.svg', trName: 'Oyuncak Sepeti', enName: 'Toy Basket', period: 'evening', verbTr: 'Odanı Topla!', cheerTr: 'Basket! Bütün oyuncaklar yuvasına yerleşti!', motion: 'clap_dance', badgeId: 'tidy_room', freqHz: 783.99 },
  { id: 'cozy_pajamas', fileName: 'routine-cozy-pajamas.svg', trName: 'Yıldızlı Pijama', enName: 'Starry Pajamas', period: 'evening', verbTr: 'Pijamanı Giy!', cheerTr: 'Yıldızlı pijamalarla çok rahat olduk!', motion: 'joy_bounce', badgeId: 'dream_keeper', freqHz: 440.0 },
  { id: 'story_lamp', fileName: 'routine-story-lamp.svg', trName: 'Gece Lambası', enName: 'Story Lamp', period: 'evening', verbTr: 'Işığı Kıs!', cheerTr: 'Sıcak fener ışığı odayı huzurla sardı.', motion: 'curious_lean', badgeId: 'dream_keeper', freqHz: 392.0 },
  { id: 'goodnight_pillow', fileName: 'routine-goodnight-pillow.svg', trName: 'Bulut Yastık', enName: 'Cloud Pillow', period: 'evening', verbTr: 'Tatlı Rüyalar!', cheerTr: 'Ohhh... İyi geceler dostum, yarın görüşürüz!', motion: 'sleepy_yawn', badgeId: 'dream_keeper', freqHz: 329.63 },
]);

const HOME_SCENES_2 = Object.freeze([
  { id: 'bubble_bath', fileName: 'home-bubble-bath.svg', trName: 'Köpüklü Banyo Köşesi', enName: 'Bubble Wash Corner' },
  { id: 'cozy_bedroom', fileName: 'home-cozy-bedroom.svg', trName: 'Sıcak Masal Odası', enName: 'Cozy Storybook Room' },
]);

const ROUTINE_BADGES_4 = Object.freeze([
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
function playRoutineCheerCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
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
function renderRoutineStepSvg(stepId = 'toothbrush', { uid = 'p22r' } = {}) {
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
function renderHomeSceneSvg(sceneId = 'bubble_bath', { uid = 'p22s' } = {}) {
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
function renderRoutineBadgeSvg(badgeId = 'sparkle_teeth', { uid = 'p22b' } = {}) {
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

})();
// ---- 23-eglenceli-sekil-sayi-zeka-oyunlari (shapes-numbers-play-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 23: Bobo'nun Eğlenceli Şekil, Sayı & Hafıza Oyun Parkı
 * Dosya: src/assets-pack/studio-drops/23-eglenceli-sekil-sayi-zeka-oyunlari/shapes-numbers-play-kit.js
 *
 * - 6 Gülümseyen Şekil Arkadaşı (240×240 SVG — TR/EN şekil eşleştirme oyunu)
 * - 10 Sayılabilir Noktalı Sayı Balonu (1–10 · 220×220 SVG — görsel içi metin olmadan organik nokta grupları + artan nota skalası)
 * - 2 adet 16:9 Oyun Parkı & Ahşap Yapboz Masası Sahnesi (1280×720 SVG)
 */

const SHAPE_FRIENDS_6 = Object.freeze([
  { id: 'circle', fileName: 'shape-circle.svg', trName: 'Daire', enName: 'Circle', color: '#E07A5F', clueTr: 'Güneş ve tekerlek gibi yuvarlacık!' },
  { id: 'square', fileName: 'shape-square.svg', trName: 'Kare', enName: 'Square', color: '#6BA3BE', clueTr: 'Dört kenarı da eşit, pencere gibi!' },
  { id: 'triangle', fileName: 'shape-triangle.svg', trName: 'Üçgen', enName: 'Triangle', color: '#81B29A', clueTr: 'Çatı ve parti şapkası gibi üç köşeli!' },
  { id: 'star', fileName: 'shape-star.svg', trName: 'Yıldız', enName: 'Star', color: '#F2CC8F', clueTr: 'Gece gökyüzünde pırıl pırıl parlar!' },
  { id: 'heart', fileName: 'shape-heart.svg', trName: 'Kalp', enName: 'Heart', color: '#E07A5F', clueTr: 'Sevgi ve sarılma şeklimiz!' },
  { id: 'crescent', fileName: 'shape-crescent.svg', trName: 'Hilal', enName: 'Crescent', color: '#B8A1D9', clueTr: 'Gülümseyen Ay Dede gibi kıvrımlı!' },
]);

const NUMBER_BALLOONS_10 = Object.freeze([
  { n: 1, fileName: 'num-01.svg', trName: 'Bir', enName: 'One', color: '#E07A5F', freqHz: 261.63 },
  { n: 2, fileName: 'num-02.svg', trName: 'İki', enName: 'Two', color: '#F2CC8F', freqHz: 293.66 },
  { n: 3, fileName: 'num-03.svg', trName: 'Üç', enName: 'Three', color: '#81B29A', freqHz: 329.63 },
  { n: 4, fileName: 'num-04.svg', trName: 'Dört', enName: 'Four', color: '#6BA3BE', freqHz: 349.23 },
  { n: 5, fileName: 'num-05.svg', trName: 'Beş', enName: 'Five', color: '#B8A1D9', freqHz: 392.0 },
  { n: 6, fileName: 'num-06.svg', trName: 'Altı', enName: 'Six', color: '#E07A5F', freqHz: 440.0 },
  { n: 7, fileName: 'num-07.svg', trName: 'Yedi', enName: 'Seven', color: '#F2CC8F', freqHz: 493.88 },
  { n: 8, fileName: 'num-08.svg', trName: 'Sekiz', enName: 'Eight', color: '#81B29A', freqHz: 523.25 },
  { n: 9, fileName: 'num-09.svg', trName: 'Dokuz', enName: 'Nine', color: '#6BA3BE', freqHz: 587.33 },
  { n: 10, fileName: 'num-10.svg', trName: 'On', enName: 'Ten', color: '#B8A1D9', freqHz: 659.25 },
]);

const PLAY_SCENES_2 = Object.freeze([
  { id: 'treehouse_park', fileName: 'play-treehouse-park.svg', trName: 'Ağaç Evli Oyun Parkı', enName: 'Treehouse Play Park' },
  { id: 'wooden_puzzle', fileName: 'play-wooden-puzzle.svg', trName: 'Ahşap Şekil & Sayı Masası', enName: 'Wooden Puzzle Table' },
]);

let playAudioCtx = null;

/**
 * Sayı balonlarına veya şekillere dokununca tatlı ksilofon notası çalar.
 * @param {number} [freqHz]
 */
function playCountNote(freqHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!playAudioCtx) playAudioCtx = new Ctx();
  if (playAudioCtx.state === 'suspended') playAudioCtx.resume().catch(() => {});

  const now = playAudioCtx.currentTime;
  const osc = playAudioCtx.createOscillator();
  const gain = playAudioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freqHz, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
  osc.connect(gain);
  gain.connect(playAudioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.36);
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
 * 6 Gülümseyen Şekil Arkadaşı SVG üreticisi (240×240).
 * @param {'circle'|'square'|'triangle'|'star'|'heart'|'crescent'} shapeId
 * @param {{ uid?: string }} [options]
 */
function renderShapeFriendSvg(shapeId = 'circle', { uid = 'p23s' } = {}) {
  const u = `${uid}_${shapeId}`;
  const face = (cy = 122) => `
    <circle cx="106" cy="${cy}" r="4.6" fill="#3D322C"/><circle cx="134" cy="${cy}" r="4.6" fill="#3D322C"/>
    <path d="M112 ${cy + 12} C118 ${cy + 20} 124 ${cy + 20} 130 ${cy + 12}" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  let body = '';
  if (shapeId === 'circle') {
    body = `<circle cx="120" cy="120" r="68" fill="#E07A5F" stroke="#3D322C" stroke-width="4.4"/>${face(118)}`;
  } else if (shapeId === 'square') {
    body = `<rect x="56" y="56" width="128" height="128" rx="22" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.4"/>${face(118)}`;
  } else if (shapeId === 'triangle') {
    body = `<path d="M120 46 L192 178 C196 186 190 192 182 192 L58 192 C50 192 44 186 48 178 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>${face(144)}`;
  } else if (shapeId === 'star') {
    body = `<path d="M120 40 L142 94 L198 100 L156 138 L168 194 L120 164 L72 194 L84 138 L42 100 L98 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>${face(122)}`;
  } else if (shapeId === 'heart') {
    body = `<path d="M120 190 C70 156 46 120 56 88 C66 56 102 58 120 84 C138 58 174 56 184 88 C194 120 170 156 120 190 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>${face(118)}`;
  } else {
    body = `<path d="M148 52 C98 56 64 96 68 138 C72 178 118 202 166 182 C132 178 112 152 114 118 C116 86 130 66 148 52 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
            <circle cx="92" cy="122" r="4.4" fill="#3D322C"/><path d="M88 136 C94 142 102 142 106 136" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${shapeId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 16 C184 16 224 56 224 120 C224 184 184 224 120 224 C56 224 16 184 16 120 C16 56 56 16 120 16 Z" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${body}
  </g>
</svg>`;
}

/**
 * 1–10 Sayılabilir Noktalı Balon SVG üreticisi (220×220 — görsel içi metin olmadan saf sayma noktaları).
 * @param {number} n
 * @param {{ uid?: string }} [options]
 */
function renderNumberBalloonSvg(n = 1, { uid = 'p23n' } = {}) {
  const item = NUMBER_BALLOONS_10.find((x) => x.n === n) || NUMBER_BALLOONS_10[0];
  const u = `${uid}_${item.n}`;
  const cols = item.n <= 3 ? item.n : item.n <= 6 ? 3 : item.n <= 8 ? 4 : 5;
  const rows = Math.ceil(item.n / cols);
  let dots = '';
  for (let i = 0; i < item.n; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const itemsInRow = r === rows - 1 ? item.n - r * cols : cols;
    const cx = 110 + (c - (itemsInRow - 1) / 2) * 22;
    const cy = 96 + (r - (rows - 1) / 2) * 24;
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="count_${item.n}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M110 172 C106 188 118 196 110 212" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M110 26 C160 26 186 60 184 102 C182 142 146 168 110 172 C74 168 38 142 36 102 C34 60 60 26 110 26 Z" fill="${item.color}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M102 170 L118 170 L114 180 L106 180 Z" fill="${item.color}" stroke="#3D322C" stroke-width="3"/>
    ${dots}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Oyun Parkı & Ahşap Yapboz Masası Sahnesi SVG üreticisi (1280×720).
 * @param {'treehouse_park'|'wooden_puzzle'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderPlaySceneSvg(sceneId = 'treehouse_park', { uid = 'p23p' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'wooden_puzzle') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="wooden_puzzle">
      <defs>${paperFilter(u)}</defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="#FFF8EC"/>
        <rect x="64" y="64" width="1152" height="592" rx="44" fill="#E6BE8A" stroke="#3D322C" stroke-width="5"/>
        <rect x="104" y="104" width="1072" height="512" rx="30" fill="#F5DFC0" stroke="#3D322C" stroke-width="3.6"/>
        <!-- Subtle recessed puzzle cutouts -->
        <circle cx="290" cy="360" r="88" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
        <rect x="552" y="272" width="176" height="176" rx="28" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
        <path d="M990 272 L1076 446 L904 446 Z" fill="#E5CBA6" stroke="#3D322C" stroke-width="3" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="treehouse_park">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BEE2F0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <path d="M0 440 C320 384 960 384 1280 440 L1280 720 L0 720 Z" fill="#8CC0A4" stroke="#3D322C" stroke-width="4.2"/>
      <!-- Cozy treehouse left -->
      <path d="M230 270 L230 560" stroke="#8C5A3C" stroke-width="46" stroke-linecap="round"/>
      <path d="M110 218 L230 130 L350 218 L350 326 L110 326 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
      <circle cx="230" cy="248" r="30" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
      <!-- Rainbow slide right -->
      <path d="M840 310 C910 310 950 480 1120 536" fill="none" stroke="#E07A5F" stroke-width="28" stroke-linecap="round"/>
      <path d="M840 310 C910 310 950 480 1120 536" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
      <path d="M812 308 L812 536 M864 308 L864 536" stroke="#C98A51" stroke-width="10" stroke-linecap="round"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PLAY_PARK_PACK23 = {
    SHAPE_FRIENDS_6,
    NUMBER_BALLOONS_10,
    PLAY_SCENES_2,
    playCountNote,
    renderShapeFriendSvg,
    renderNumberBalloonSvg,
    renderPlaySceneSvg,
  };
}

})();
// ---- 24-dogum-gunu-senligi-ve-hikayeler (birthday-party-and-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 24: Doğum Günü & Arkadaşlık Şenliği + 6 Yeni Hikâye
 * Dosya: src/assets-pack/studio-drops/24-dogum-gunu-senligi-ve-hikayeler/birthday-party-and-tales.js
 *
 * - 8 Etkileşimli Parti & Kutlama Öğesi (240×240 SVG — mum üfle, balon patlat, hediye aç, pinyata salla!)
 * - 2 adet 16:9 Parti Bahçesi Sahnesi (Güneşli Doğum Günü Bahçesi & Fenerli Akşam Şenliği)
 * - 6 adet yepyeni 4-sahneli "Rutin, Oyun Parkı & Doğum Günü" hikâyesi (`PARTY_ROUTINE_TALES_6`) + 6 kapak SVG
 */

const PARTY_ITEMS_8 = Object.freeze([
  { id: 'birthday_cake', fileName: 'party-birthday-cake.svg', trName: 'Mumlu Pasta', enName: 'Birthday Cake', actionTr: 'Mumu Üfle!', cheerTr: 'Püüüf! Dileğin yıldızlara uçtu, iyi ki doğdun!' },
  { id: 'balloon_bunch', fileName: 'party-balloon-bunch.svg', trName: 'Şenlik Balonları', enName: 'Party Balloons', actionTr: 'Balon Zıplat!', cheerTr: 'Pıt-pıt! Balonlardan renkli konfetiler saçıldı!' },
  { id: 'gift_box', fileName: 'party-gift-box.svg', trName: 'Sürpriz Hediye', enName: 'Surprise Gift', actionTr: 'Hediyeyi Aç!', cheerTr: 'Yaşasın! Kutudan sıcacık dostluk rozeti çıktı!' },
  { id: 'party_hat', fileName: 'party-hat.svg', trName: 'Ponpon Şapka', enName: 'Party Hat', actionTr: 'Şapka Tak!', cheerTr: 'Ponponlar zıplıyor, harika görünüyorsun!' },
  { id: 'confetti_popper', fileName: 'party-confetti-popper.svg', trName: 'Konfeti Borusu', enName: 'Confetti Popper', actionTr: 'Konfeti Patlat!', cheerTr: 'Paaat! Gökkuşağı kâğıtları yağıyor!' },
  { id: 'pinata_star', fileName: 'party-pinata-star.svg', trName: 'Yıldız Pinyata', enName: 'Star Pinata', actionTr: 'Pinyata Salla!', cheerTr: 'Şıngır! İçinden parlayan çıkartmalar yağdı!' },
  { id: 'lemonade_jug', fileName: 'party-lemonade-jug.svg', trName: 'Çilekli Limonata', enName: 'Berry Lemonade', actionTr: 'İkram Et!', cheerTr: 'Ferah ferah! Dostlarla paylaşmak çok güzel!' },
  { id: 'friendship_banner', fileName: 'party-friendship-banner.svg', trName: 'Dostluk Süsü', enName: 'Party Banner', actionTr: 'Bahçeyi Süsle!', cheerTr: 'Rengârenk süslerle bahçemiz şenlendi!' },
]);

const PARTY_SCENES_2 = Object.freeze([
  { id: 'party_garden', fileName: 'party-garden-stage.svg', trName: 'Güneşli Doğum Günü Bahçesi', enName: 'Sunny Party Garden' },
  { id: 'party_evening', fileName: 'party-lantern-evening.svg', trName: 'Fenerli Akşam Şenliği', enName: 'Lantern Evening Party' },
]);

const PARTY_ROUTINE_TALES_6 = Object.freeze([
  {
    id: 'routine_bubble_beard',
    fileName: 'cover-routine-bubble-beard.svg',
    titleTr: 'Köpük Sakallı Diş Fırçalama',
    titleEn: 'The Bubble-Beard Brushing Fun',
    taglineTr: 'Bobo ile Pipo diş fırçalarken köpükten komik sakal yaptı!',
    valueTr: 'Öz-Bakım & Neşe',
    stageType: 'bath',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'curious_lean', age34Tr: 'Günaydın! Köpüklü diş fırçamız göreve hazır.', age34En: 'Good morning! Our bubbly toothbrush is ready.', age57Tr: 'Bobo ve Kirpi Pipo güneşli banyoda ayna karşısına geçip diş fırçalama oyununu başlattı.', age57En: 'Bobo and Pipo stood before the sunny mirror to begin their toothbrushing game.', interactiveActionTr: 'Fırç-Fırç Fırçala!', funnyTwistTr: 'Pipo’nun çenesinde bulut gibi bembeyaz bir köpük sakal oluştu!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Pipo güldü: "Aynadaki dede kim Bobo? Hihihi!"', age34En: 'Pipo laughed: "Who is that bubble grandpa? Hehehe!"', age57Tr: 'Bobo da yanağına minik köpük bıyık yapınca ikisi birden aynaya bakıp kıkırdadı.', age57En: 'Bobo added a tiny bubble mustache and both friends giggled in the mirror!', interactiveActionTr: 'Ellerini Köpürt!', funnyTwistTr: 'Lavabodan üç parlak sabun baloncuğu uçup tavana kondu!' },
      { speaker: 'Bobo', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Yumuşacık havluyla kurulandık, dişlerimiz parlıyor!', age34En: 'We dried with a cozy towel—sparkly clean teeth!', age57Tr: 'Pırıl pırıl gülümsemeler ortaya çıkınca banyo köşesinde Pırıl Diş Yıldızı parladı!', age57En: 'Their bright smiles unlocked the shiny Sparkle Smile Star!', interactiveActionTr: 'Gülümse & Parla!', funnyTwistTr: 'Ayna kenarından altın gibi iki minik yıldız parladı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Temiz olmak çok keyifli! Şimdi güneşli kahvaltı vakti.', age34En: 'Being clean is so fun! Now sunny breakfast time.', age57Tr: 'Sabah rutini kahkahayla tamamlandı. Kahvaltıda tabağına ne koyalım?', age57En: 'Morning routine complete with giggles. What shall we put on your breakfast plate?', interactiveActionTr: 'Kahvaltıya Koş!', funnyTwistTr: 'Güneş pencereden girip masaya sıcacık ışık serdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ballı Muzlu Tost', replyTr: 'Mmm! Süper enerjiyle oyuna hazırsın!', replyEn: 'Mmm! Ready to play with happy energy!' },
      { id: 'c2', labelTr: 'Peynir & Kıtır Havuç', replyTr: 'Kıtır kıtır harika bir sabah seçimi!', replyEn: 'A crunchy wonderful morning pick!' },
    ],
  },
  {
    id: 'routine_tidy_race',
    fileName: 'cover-routine-tidy-race.svg',
    titleTr: 'Zıplayan Oyuncakların Saklambacı',
    titleEn: 'Hide-and-Seek of the Bouncy Toys',
    taglineTr: 'Odayı toplarken renkli toplar sepete basket gibi uçtu!',
    valueTr: 'Sorumluluk & Düzen',
    stageType: 'bedroom',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Oyun bitti, oda rengârenk oyuncaklarla dolu!', age34En: 'Playtime is done, toys are all around the room!', age57Tr: 'Bobo ve Toto gün boyu oynadıktan sonra odalarını toplamak için eğlenceli bir basket oyunu kurdu.', age57En: 'After playing all day, Bobo and Toto turned tidying up into a fun basket game!', interactiveActionTr: 'Topu Sepete At!', funnyTwistTr: 'Kırmızı top sepete girip "Yaşasın!" der gibi zıpladı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Mavi küp de yuvaya! Bir, iki, üç—harika gidiyoruz!', age34En: 'Blue block into the basket! One, two, three—great job!', age57Tr: 'Toto yastığın altında saklanan minik sarı bloğu bulunca ikisi de alkış tuttu.', age57En: 'Toto found a tiny yellow block hiding under the pillow and both cheered!', interactiveActionTr: 'Gizli Bloğu Bul!', funnyTwistTr: 'Oyuncak sepeti dolunca etrafında Düzenli Oda Yıldızı parladı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızlı pijamalar giyildi, gece lambası yandı.', age34En: 'Starry pajamas are on and the night lamp glows.', age57Tr: 'Oda tertemiz olunca gece lambasının yumuşak ışığı altında masal vakti geldi.', age57En: 'With the room tidy and cozy, story time began under the warm lamp glow.', interactiveActionTr: 'Gece Lambasını Yak!', funnyTwistTr: 'Tavanda yıldız ve ay gölgeleri tatlı tatlı dönmeye başladı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'sleepy_yawn', friendMotion: 'sleepy_yawn', age34Tr: 'Düzenli odada uyumak pamuk gibi rahat!', age34En: 'Sleeping in a tidy room feels soft as cotton!', age57Tr: 'Harika iş çıkardın! Şimdi uyku öncesi hangi sakin adımı seçelim?', age57En: 'Great job! Which calm bedtime step shall we pick now?', interactiveActionTr: 'İyi Geceler De!', funnyTwistTr: 'Bulut yastık puf diye kabarıp iyi geceler fısıldadı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Derin Nefes & Yıldız Sayma', replyTr: 'Bir, iki, üç yıldız... Tatlı rüyalar!', replyEn: 'One, two, three stars... Sweet dreams!' },
      { id: 'c2', labelTr: 'Kısa Bir Uyku Masalı', replyTr: 'Fener ışığında en huzurlu masal başlıyor!', replyEn: 'The coziest lantern story begins!' },
    ],
  },
  {
    id: 'play_triangle_hat',
    fileName: 'cover-play-triangle-hat.svg',
    titleTr: 'Üçgen Şapkalı Ağaç Ev',
    titleEn: 'The Triangle-Hat Treehouse',
    taglineTr: 'Kare, üçgen ve daire birleşip harika bir ağaç ev oldu!',
    valueTr: 'Şekilleri Keşfetmek',
    stageType: 'park',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Oyun parkındayız! Kare duvar, üçgen çatı oluyor!', age34En: 'At the play park! Square walls and a triangle roof!', age57Tr: 'Bobo ve Ressam Baykuş Lulu dev ahşap şekillerle ağaç evlerini süslemeye başladı.', age57En: 'Bobo and Owl Lulu decorated their treehouse using giant friendly wooden shapes!', interactiveActionTr: 'Üçgen Çatıyı Koy!', funnyTwistTr: 'Üçgen çatı gülümsedi: "Ben aynı zamanda parti şapkasıyım!"' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Yuvarlak daire pencere oldu! Bak, güneş gibi!', age34En: 'The round circle became a sunny window!', age57Tr: 'Daire pencereden gökyüzüne bakınca parlak yıldız ve tatlı hilal de oyuna katıldı.', age57En: 'Peeking through the circle window, Star and Crescent joined the fun too!', interactiveActionTr: 'Daire Pencereyi Tak!', funnyTwistTr: 'Pencereden iki neşeli kelebek geçip alkış yaptı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Gökkuşağı kaydıraktan vııın diye kaydık!', age34En: 'Wheee! We zoomed down the rainbow slide!', age57Tr: 'Ağaç ev bitince ikisi de rengârenk kaydıraktan kahkahalarla kaydı!', age57En: 'Once the treehouse was done, both zoomed down the rainbow slide laughing!', interactiveActionTr: 'Kaydıraktan Kay!', funnyTwistTr: 'Kaydırağın sonunda kalp şeklinde yumuşak yastık onları karşıladı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Şekillerle her şeyi kurabiliriz!', age34En: 'With shapes we can build anything!', age57Tr: 'Ağaç ev şahane oldu. Kapısına hangi şekil arkadaşını asalım?', age57En: 'The treehouse looks awesome. Which shape friend shall we hang on the door?', interactiveActionTr: 'Kapıyı Süsle!', funnyTwistTr: 'Bütün şekil arkadaşları el sallayarak selam verdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlak Yıldız Asalım', replyTr: 'Yıldız ağaç evin kapısında ışıl ışıl parladı!', replyEn: 'Star sparkled brightly on the treehouse door!' },
      { id: 'c2', labelTr: 'Sıcacık Kalp Asalım', replyTr: 'Dostluk kalbi herkesi sevgiyle karşılıyor!', replyEn: 'The warm heart welcomes every friend!' },
    ],
  },
  {
    id: 'play_counting_balloons',
    fileName: 'cover-play-counting-balloons.svg',
    titleTr: 'On Balonluk Uçuş Macerası',
    titleEn: 'The Ten-Balloon Float',
    taglineTr: '1’den 10’a sayarken balonlar Pipo’yu puf diye havalandırdı!',
    valueTr: '1–10 Sayma Keyfi',
    stageType: 'park',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Bir, iki, üç! Rengârenk sayı balonları hazır.', age34En: 'One, two, three! Colorful counting balloons are ready.', age57Tr: 'Bobo oyun masasında üstünde noktalar olan on tane neşeli balon şişirdi.', age57En: 'At the play table, Bobo inflated ten cheerful balloons covered in countable dots.', interactiveActionTr: '5’e Kadar Say!', funnyTwistTr: 'Her balona dokundukça do-re-mi gibi tatlı bir nota çaldı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Altı, yedi, sekiz! Balonlar Pipo’nun şapkasını kaldırdı!', age34En: 'Six, seven, eight! Balloons lifted Pipo’s hat!', age57Tr: 'Dokuz ve onuncu balon da eklenince Pipo’nun şapkası havada komikçe süzülmeye başladı!', age57En: 'When balloons nine and ten joined in, Pipo’s hat floated right into the air!', interactiveActionTr: '10’a Kadar Tamamla!', funnyTwistTr: 'Bobo zıplayıp şapkayı yakaladı ve ikisi birden kahkaha attı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Yaşasın! On balonu da hep birlikte saydık!', age34En: 'Hooray! We counted all ten balloons together!', age57Tr: 'Bobo ile Pipo her sayıyı alkışla kutladı; gökyüzü notalarla doldu.', age57En: 'Bobo and Pipo celebrated every number with claps and musical notes!', interactiveActionTr: 'Müzikli Sayma Yap!', funnyTwistTr: 'On balon birden gökkuşağı sırasına dizildi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Saymak oyun gibi, çok eğlenceli!', age34En: 'Counting feels like a joyful game!', age57Tr: 'Süper saydın! En çok hangi sayı balonunun rengini sevdin?', age57En: 'Super counting! Which balloon color was your favorite?', interactiveActionTr: 'Balonları Selamla!', funnyTwistTr: 'Balonlar neşeyle sallanıp konfeti yağdırdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Beş Numaralı Lavanta Balon', replyTr: 'Beş noktalı lavanta balon sana özel parladı!', replyEn: 'The five-dot lavender balloon glowed for you!' },
      { id: 'c2', labelTr: 'On Numaralı Şenlik Balonu', replyTr: 'On üzerinden on! Harikasın!', replyEn: 'Ten out of ten! You are amazing!' },
    ],
  },
  {
    id: 'party_surprise_cake',
    fileName: 'cover-party-surprise-cake.svg',
    titleTr: 'Sürpriz Doğum Günü Pastası',
    titleEn: 'The Surprise Birthday Cake',
    taglineTr: 'Dostlar gizlice dev bir çilekli pasta hazırlayıp sürpriz yaptı!',
    valueTr: 'Arkadaşlık & Kutlama',
    stageType: 'party',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Şşşt! Bahçede sürpriz parti hazırlıyoruz!', age34En: 'Shhh! We are setting up a surprise garden party!', age57Tr: 'Bobo ve Toto, bahçeyi rengârenk bayraklarla süsleyip en sevimli dostluk pastasını hazırladı.', age57En: 'Bobo and Toto decorated the garden with banners and prepared the happiest berry cake.', interactiveActionTr: 'Bahçeyi Süsle!', funnyTwistTr: 'Toto’nun başına ponponlu parti şapkası konunca ponpon zıp zıp oynadı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Sürpriiiz! Bütün dostlar bahçeye geldi!', age34En: 'Surprise! All the friends arrived in the garden!', age57Tr: 'Kirpi Pipo ve Baykuş Lulu bahçeye adım atınca herkes hep bir ağızdan "Yaşasın!" dedi.', age57En: 'When Pipo and Lulu stepped into the garden, everyone cheered together!', interactiveActionTr: 'Konfeti Patlat!', funnyTwistTr: 'Konfetiler havada süzülüp çilekli limonatanın üstünde dans etti!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bir dilek tut ve mumları püüüf diye üfle!', age34En: 'Make a wish and blow out the candles—poof!', age57Tr: 'Herkes gözlerini kapayıp güzel bir dilek tuttu; tek nefeste tüm mumlar neşeyle söndü!', age57En: 'Everyone made a happy wish and blew out the glowing candles together!', interactiveActionTr: 'Mumları Üfle!', funnyTwistTr: 'Mumların dumanı havada kocaman gülen bir kalp çizdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'En güzel hediye dostlarla gülmek!', age34En: 'The best gift is laughing with friends!', age57Tr: 'Parti harika geçti! Şimdi sürpriz hediye kutusundan ne çıksın istersin?', age57En: 'The party was wonderful! What should pop out of the gift box?', interactiveActionTr: 'Hediyeyi Aç!', funnyTwistTr: 'Kutudan rengârenk müzik notaları ve kucak dolusu sevgi çıktı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlayan Boya Kalemi Seti', replyTr: 'Yeni resimler çizmek için harika bir hediye!', replyEn: 'A wonderful gift for drawing new worlds!' },
      { id: 'c2', labelTr: 'Kocaman Bir Dostluk Sarılması', replyTr: 'Bobo ve tüm dostlar sana sımsıkı sarıldı!', replyEn: 'Bobo and all friends gave you a giant warm hug!' },
    ],
  },
  {
    id: 'party_star_pinata',
    fileName: 'cover-party-star-pinata.svg',
    titleTr: 'Yıldız Pinyatadan Yağan Çıkartmalar',
    titleEn: 'Stickers from the Star Piñata',
    taglineTr: 'Fenerli akşam şenliğinde pinyatadan ışıl ışıl çıkartmalar yağdı!',
    valueTr: 'Paylaşma Sevinci',
    stageType: 'party_evening',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'idle_alive', friendMotion: 'joy_bounce', age34Tr: 'Fenerler yandı! Ağaçta kocaman yıldız pinyata sallanıyor.', age34En: 'Lanterns glow! A big star piñata sways on the tree.', age57Tr: 'Akşam şenliğinde bahçe fenerleri yanınca Bobo ve Lulu parlayan yıldız pinyatayı astı.', age57En: 'As warm lanterns glowed at the evening party, Bobo and Lulu hung the shiny star piñata.', interactiveActionTr: 'Pinyatayı Salla!', funnyTwistTr: 'Pinyata sallandıkça içinden tatlı çıngırak sesleri geldi!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Bir, iki, üç—tık! Pinyata açıldı, yıldızlar yağıyor!', age34En: 'One, two, three—tap! The piñata opened with starry stickers!', age57Tr: 'Bobo yumuşak çubukla nazikçe dokununca pinyatadan şeker yerine parlayan dostluk çıkartmaları yağdı!', age57En: 'With one gentle tap, glowing friendship stickers rained down from the star piñata!', interactiveActionTr: 'Çıkartmaları Topla!', funnyTwistTr: 'Minik bir yıldız çıkartması tam Lulu’nun burnuna yapıştı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Herkes çıkartmasını dostuyla paylaştı!', age34En: 'Everyone shared their stickers with a friend!', age57Tr: 'Bobo, Lulu, Pipo ve Toto çıkartmalarını değiş tokuş edip albümlerine yapıştırdı.', age57En: 'Bobo, Lulu, Pipo, and Toto traded stickers and placed them in their album.', interactiveActionTr: 'Albüme Yapıştır!', funnyTwistTr: 'Bahçedeki bütün fenerler alkışla parlayıp gökyüzünü aydınlattı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Ne güzel bir şenlik oldu, teşekkürler dostum!', age34En: 'What a joyful celebration, thank you friend!', age57Tr: 'Şenlik kahkahalarla bitti. Son olarak bahçede hangi kutlamayı yapalım?', age57En: 'The celebration ended happily. What final cheer shall we do?', interactiveActionTr: 'Şenliği Kutla!', funnyTwistTr: 'Gökten yumuşacık altın yıldız konfetileri yağdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Birlikte Şarkı Söyleyelim', replyTr: 'La-la-la! Orman şenliği şarkısı gökyüzüne yükseldi!', replyEn: 'La-la-la! The forest celebration song rose to the stars!' },
      { id: 'c2', labelTr: 'Fenerlerle İyi Geceler Yürüyüşü', replyTr: 'Sıcak fener ışığında huzurlu bir akşam sonu!', replyEn: 'A peaceful lantern stroll to end the evening!' },
    ],
  },
]);

function getPartyRoutineTaleById(taleId) {
  return PARTY_ROUTINE_TALES_6.find((t) => t.id === taleId) || PARTY_ROUTINE_TALES_6[0];
}

let partyAudioCtx = null;

/**
 * Parti & kutlama fanfarı (Web Audio API).
 */
function playPartyFanfareCue() {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!partyAudioCtx) partyAudioCtx = new Ctx();
  if (partyAudioCtx.state === 'suspended') partyAudioCtx.resume().catch(() => {});

  const now = partyAudioCtx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((hz, idx) => {
    const osc = partyAudioCtx.createOscillator();
    const gain = partyAudioCtx.createGain();
    const st = now + idx * 0.08;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.13, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.32);
    osc.connect(gain);
    gain.connect(partyAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.35);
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
 * 8 Parti & Kutlama Öğesi SVG üreticisi (240×240).
 * @param {'birthday_cake'|'balloon_bunch'|'gift_box'|'party_hat'|'confetti_popper'|'pinata_star'|'lemonade_jug'|'friendship_banner'} itemId
 * @param {{ uid?: string, candlesLit?: boolean }} [options]
 */
function renderPartyItemSvg(itemId = 'birthday_cake', { uid = 'p24p', candlesLit = true } = {}) {
  const u = `${uid}_${itemId}`;
  let art = '';
  switch (itemId) {
    case 'birthday_cake':
      art = `<path d="M58 134 L182 134 L178 190 C176 198 64 198 62 190 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M56 134 C72 152 94 134 112 148 C130 132 152 152 184 134 C178 112 62 112 56 134 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M96 86 L106 86 L106 118 L96 118 Z M134 86 L144 86 L144 118 L134 118 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3"/>
             ${candlesLit ? '<path d="M101 62 C108 72 108 82 101 86 C94 82 94 72 101 62 Z M139 62 C146 72 146 82 139 86 C132 82 132 72 139 62 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>' : ''}`;
      break;
    case 'balloon_bunch':
      art = `<path d="M90 134 L118 198 M152 130 L122 198 M120 118 L120 198" stroke="#3D322C" stroke-width="3"/>
             <ellipse cx="86" cy="100" rx="28" ry="34" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
             <ellipse cx="154" cy="96" rx="28" ry="34" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>
             <ellipse cx="120" cy="82" rx="30" ry="36" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>`;
      break;
    case 'gift_box':
      art = `<rect x="64" y="102" width="112" height="88" rx="12" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="56" y="84" width="128" height="24" rx="8" fill="#6FA38A" stroke="#3D322C" stroke-width="4"/>
             <rect x="108" y="84" width="24" height="106" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
             <path d="M120 84 C98 54 74 68 94 84 M120 84 C142 54 166 68 146 84" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>`;
      break;
    case 'party_hat':
      art = `<path d="M120 56 L176 184 C150 194 90 194 64 184 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="120" cy="52" r="14" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
             <circle cx="106" cy="128" r="8" fill="#FFFDF7"/><circle cx="136" cy="152" r="8" fill="#F2CC8F"/>`;
      break;
    case 'confetti_popper':
      art = `<path d="M68 182 L106 106 L160 156 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="144" cy="78" r="9" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="176" cy="100" r="8" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="118" cy="68" r="7" fill="#81B29A" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="184" cy="68" r="8" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.6"/>`;
      break;
    case 'pinata_star':
      art = `<path d="M120 34 L120 62" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M120 58 L138 102 L186 106 L150 138 L160 186 L120 160 L80 186 L90 138 L54 106 L102 102 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M84 114 L156 114 M78 136 L162 136" stroke="#E07A5F" stroke-width="6"/>`;
      break;
    case 'lemonade_jug':
      art = `<path d="M86 84 L154 84 L164 186 C164 194 76 194 76 186 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M82 126 L158 126 L162 184 L78 184 Z" fill="#F2CC8F"/>
             <circle cx="110" cy="156" r="10" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/>
             <path d="M156 106 C184 106 184 156 160 156" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>`;
      break;
    default:
      art = `<path d="M40 94 C94 128 146 128 200 94" fill="none" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M56 104 L88 114 L68 148 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <path d="M104 116 L136 116 L120 154 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <path d="M152 114 L184 104 L172 148 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${itemId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Parti Bahçesi Sahnesi SVG üreticisi (1280×720).
 * @param {'party_garden'|'party_evening'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderPartySceneSvg(sceneId = 'party_garden', { uid = 'p24s' } = {}) {
  const isEvening = sceneId === 'party_evening';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isEvening ? '#6B6094' : '#BDE1EF'}"/>
      <stop offset="100%" stop-color="${isEvening ? '#B8A1D9' : '#FFFDF7'}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <path d="M0 436 C320 384 960 384 1280 436 L1280 720 L0 720 Z" fill="${isEvening ? '#6B9982' : '#8DC2A6'}" stroke="#3D322C" stroke-width="4.2"/>
    <!-- Festive bunting across top -->
    <path d="M60 110 C420 210 860 210 1220 110" fill="none" stroke="#3D322C" stroke-width="4"/>
    <g stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round">
      <path d="M180 144 L244 158 L206 206 Z" fill="#E07A5F"/>
      <path d="M360 174 L424 182 L390 232 Z" fill="#F2CC8F"/>
      <path d="M590 186 L656 186 L623 238 Z" fill="#6BA3BE"/>
      <path d="M840 182 L904 174 L876 232 Z" fill="#B8A1D9"/>
      <path d="M1030 158 L1094 144 L1072 206 Z" fill="#E07A5F"/>
    </g>
    <!-- Party table center -->
    <path d="M350 538 L930 538 L956 684 L324 684 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M350 538 L930 538 L938 584 L342 584 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
  </g>
</svg>`;
}

/**
 * 6 Yeni Rutin/Oyun/Parti Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderPartyRoutineCoverSvg(taleId, { uid = 'p24c' } = {}) {
  const tale = getPartyRoutineTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    bath: { bg: '#E6F5FA', band: '#6BA3BE', star: '#F2CC8F' },
    bedroom: { bg: '#EFE7F8', band: '#B8A1D9', star: '#F2CC8F' },
    park: { bg: '#E7F5EC', band: '#81B29A', star: '#E07A5F' },
    party: { bg: '#FFF2E0', band: '#E07A5F', star: '#F2CC8F' },
    party_evening: { bg: '#EAE3F6', band: '#6B6094', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.party;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${c.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${c.band}" opacity="0.3"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${c.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PARTY_PACK24 = {
    PARTY_ITEMS_8,
    PARTY_SCENES_2,
    PARTY_ROUTINE_TALES_6,
    getPartyRoutineTaleById,
    playPartyFanfareCue,
    renderPartyItemSvg,
    renderPartySceneSvg,
    renderPartyRoutineCoverSvg,
  };
}

})();
// ---- 25-doga-kampi-ve-orman-kesfi (nature-camp-kit.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 25: Bobo'nun Doğa Kampı & Yıldızlı Çadırı
 * Dosya: src/assets-pack/studio-drops/25-doga-kampi-ve-orman-kesfi/nature-camp-kit.js
 *
 * 3–7 yaş için doğa sevgisi ve orman keşfi paketi:
 * - 8 Etkileşimli Kamp & Doğa Aracı (240×240 SVG + Web Audio doğa/marimba tınısı)
 * - 6 Orman Keşif Hazinesi (220×220 SVG — kozalak, palamut, uğur böceği, mantar, tüy, çınar yaprağı)
 * - 2 adet 16:9 Doğa Kampı Sahnesi (Güneşli Çamlık Kampı & Yıldızlı Kamp Ateşi)
 */

const CAMP_GEAR_8 = Object.freeze([
  { id: 'tent', fileName: 'camp-tent.svg', trName: 'Üçgen Çadır', enName: 'Cozy Tent', actionTr: 'Çadır Kur!', cheerTr: 'Tık-tık! Yumuşacık orman çadırımız hazır!', motion: 'clap_dance', freqHz: 392.0 },
  { id: 'lantern', fileName: 'camp-lantern.svg', trName: 'Kamp Feneri', enName: 'Camp Lantern', actionTr: 'Feneri Yak!', cheerTr: 'Sıcacık altın ışık çadırın önünü aydınlattı!', motion: 'curious_lean', freqHz: 440.0 },
  { id: 'binoculars', fileName: 'camp-binoculars.svg', trName: 'Ahşap Dürbün', enName: 'Binoculars', actionTr: 'Kuşları Gözle!', cheerTr: 'Bak! Çam dalında mavi bir serçe şarkı söylüyor!', motion: 'curious_lean', freqHz: 523.25 },
  { id: 'compass', fileName: 'camp-compass.svg', trName: 'Doğa Pusulası', enName: 'Nature Compass', actionTr: 'Yönünü Bul!', cheerTr: 'İbre kuzeyi gösteriyor, macera patikası burası!', motion: 'tool_action', freqHz: 587.33 },
  { id: 'campfire', fileName: 'camp-campfire.svg', trName: 'Kamp Ateşi', enName: 'Campfire', actionTr: 'Marshmallow Kızart!', cheerTr: 'Çıtır çıtır ateş! Pamuk gibi sıcak marshmallow hazır!', motion: 'joy_bounce', freqHz: 329.63 },
  { id: 'magnifying_glass', fileName: 'camp-magnifying-glass.svg', trName: 'Kâşif Büyüteci', enName: 'Explorer Glass', actionTr: 'Yaprağı İncele!', cheerTr: 'Vay canına! Yaprağın üstünde minik bir uğur böceği var!', motion: 'curious_lean', freqHz: 659.25 },
  { id: 'backpack', fileName: 'camp-backpack.svg', trName: 'Kâşif Çantası', enName: 'Explorer Pack', actionTr: 'Çantanı Hazırla!', cheerTr: 'Matara, harita ve elma tamam; yürüyüşe hazırız!', motion: 'joy_bounce', freqHz: 493.88 },
  { id: 'firefly_jar', fileName: 'camp-firefly-jar.svg', trName: 'Ateşböceği Feneri', enName: 'Firefly Glow', actionTr: 'Özgür Bırak!', cheerTr: 'Pır-pır! Ateşböceklerine teşekkür edip gökyüzüne uğurladık!', motion: 'warm_hug', freqHz: 783.99 },
]);

const WOODLAND_FINDS_6 = Object.freeze([
  { id: 'pinecone', fileName: 'find-pinecone.svg', trName: 'Çam Kozalağı', enName: 'Pinecone', factTr: 'Sincapların en sevdiği orman hazinesi!' },
  { id: 'acorn', fileName: 'find-acorn.svg', trName: 'Meşe Palamudu', enName: 'Acorn', factTr: 'Şapkalı minik tohumdan dev meşe ağacı büyür!' },
  { id: 'ladybug', fileName: 'find-ladybug.svg', trName: 'Uğur Böceği', enName: 'Ladybug', factTr: 'Benekli kanatlarıyla bahçedeki çiçekleri korur!' },
  { id: 'mushroom', fileName: 'find-mushroom.svg', trName: 'Benekli Mantar', enName: 'Forest Mushroom', factTr: 'Yağmurdan sonra yosunların yanında şemsiye gibi açar!' },
  { id: 'feather', fileName: 'find-feather.svg', trName: 'Mavi Kuş Tüyü', enName: 'Bluebird Feather', factTr: 'Rüzgârda tüy gibi hafifçe süzülür!' },
  { id: 'maple_leaf', fileName: 'find-maple-leaf.svg', trName: 'Altın Yaprak', enName: 'Maple Leaf', factTr: 'Sonbahar esintisinde dans ederek toprağa iner!' },
]);

const CAMP_SCENES_2 = Object.freeze([
  { id: 'pine_clearing', fileName: 'camp-pine-clearing.svg', trName: 'Güneşli Çamlık Kampı', enName: 'Sunny Pine Clearing' },
  { id: 'starlight_fire', fileName: 'camp-starlight-fire.svg', trName: 'Yıldızlı Kamp Ateşi', enName: 'Starry Campfire Night' },
]);

let campAudioCtx = null;

/**
 * Kamp aracı veya orman keşfi tınısı çalar (Web Audio API).
 * @param {number} [baseHz]
 */
function playCampNatureCue(baseHz = 440) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!campAudioCtx) campAudioCtx = new Ctx();
  if (campAudioCtx.state === 'suspended') campAudioCtx.resume().catch(() => {});

  const now = campAudioCtx.currentTime;
  [1, 1.25].forEach((m, idx) => {
    const osc = campAudioCtx.createOscillator();
    const gain = campAudioCtx.createGain();
    const st = now + idx * 0.09;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
    osc.connect(gain);
    gain.connect(campAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.32);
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
 * 8 Kamp & Doğa Aracı SVG üreticisi (240×240).
 * @param {'tent'|'lantern'|'binoculars'|'compass'|'campfire'|'magnifying_glass'|'backpack'|'firefly_jar'} gearId
 * @param {{ uid?: string }} [options]
 */
function renderCampGearSvg(gearId = 'tent', { uid = 'p25g' } = {}) {
  const u = `${uid}_${gearId}`;
  let art = '';
  switch (gearId) {
    case 'tent':
      art = `<path d="M120 56 L194 182 L46 182 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M120 96 L152 182 L88 182 Z" fill="#FFF8EC" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
             <path d="M120 56 L120 182" stroke="#3D322C" stroke-width="3"/>
             <path d="M120 42 L144 50 L120 60 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6" stroke-linejoin="round"/>`;
      break;
    case 'lantern':
      art = `<path d="M92 64 C92 42 148 42 148 64" fill="none" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
             <rect x="86" y="64" width="68" height="16" rx="6" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M90 80 L150 80 L158 164 L82 164 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <circle cx="120" cy="122" r="22" fill="#FFFDF7" opacity="0.88"/>
             <rect x="78" y="164" width="84" height="20" rx="8" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>`;
      break;
    case 'binoculars':
      art = `<rect x="58" y="76" width="48" height="94" rx="18" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="134" y="76" width="48" height="94" rx="18" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="98" y="104" width="44" height="26" rx="8" fill="#E39B5A" stroke="#3D322C" stroke-width="3.8"/>
             <circle cx="82" cy="148" r="18" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.4"/>
             <circle cx="158" cy="148" r="18" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.4"/>`;
      break;
    case 'compass':
      art = `<circle cx="120" cy="124" r="64" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="120" cy="124" r="48" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.2"/>
             <path d="M120 82 L134 124 L120 166 L106 124 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
             <path d="M120 124 L134 124 L120 166 L106 124 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
             <circle cx="120" cy="124" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>`;
      break;
    case 'campfire':
      art = `<path d="M62 174 L178 148 M62 148 L178 174" stroke="#8C5A3C" stroke-width="16" stroke-linecap="round"/>
             <path d="M62 174 L178 148 M62 148 L178 174" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
             <path d="M120 56 C154 92 162 132 148 156 C136 168 104 168 92 156 C78 132 86 92 120 56 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M120 94 C138 114 140 138 132 152 C124 158 116 158 108 152 C100 138 102 114 120 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3"/>`;
      break;
    case 'magnifying_glass':
      art = `<path d="M148 148 L188 188" stroke="#8C5A3C" stroke-width="18" stroke-linecap="round"/>
             <path d="M148 148 L188 188" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
             <circle cx="108" cy="108" r="52" fill="#EBF7FC" stroke="#E07A5F" stroke-width="10"/>
             <circle cx="108" cy="108" r="56" fill="none" stroke="#3D322C" stroke-width="4"/>
             <circle cx="108" cy="108" r="46" fill="none" stroke="#3D322C" stroke-width="3"/>
             <path d="M84 92 C92 78 112 74 126 82" fill="none" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round"/>`;
      break;
    case 'backpack':
      art = `<path d="M96 64 C96 44 144 44 144 64" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
             <rect x="66" y="64" width="108" height="122" rx="34" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M66 112 C96 128 144 128 174 112 L174 92 C174 74 158 64 140 64 L100 64 C82 64 66 74 66 92 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
             <rect x="86" y="136" width="68" height="36" rx="12" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>`;
      break;
    default:
      art = `<rect x="88" y="62" width="64" height="18" rx="6" fill="#D59A62" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M82 80 L158 80 C170 86 172 172 158 186 L82 186 C68 172 70 86 82 80 Z" fill="#EBF7FC" stroke="#3D322C" stroke-width="4"/>
             <circle cx="104" cy="120" r="10" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="138" cy="144" r="9" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="122" cy="100" r="7" fill="#FFFDF7" stroke="#3D322C" stroke-width="2.4"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Orman Keşif Hazinesi SVG üreticisi (220×220).
 * @param {'pinecone'|'acorn'|'ladybug'|'mushroom'|'feather'|'maple_leaf'} findId
 * @param {{ uid?: string }} [options]
 */
function renderWoodlandFindSvg(findId = 'pinecone', { uid = 'p25f' } = {}) {
  const u = `${uid}_${findId}`;
  let art = '';
  switch (findId) {
    case 'pinecone':
      art = `<ellipse cx="110" cy="116" rx="44" ry="58" fill="#A67452" stroke="#3D322C" stroke-width="4"/>
             <path d="M74 96 C98 110 122 110 146 96 M70 122 C96 138 124 138 150 122 M80 148 C100 160 120 160 140 148" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
    case 'acorn':
      art = `<path d="M110 46 L110 66" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>
             <path d="M72 96 L148 96 C150 144 128 168 110 174 C92 168 70 144 72 96 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4"/>
             <path d="M62 96 C62 66 158 66 158 96 Z" fill="#8C5A3C" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>`;
      break;
    case 'ladybug':
      art = `<circle cx="110" cy="74" r="24" fill="#3D322C"/>
             <circle cx="110" cy="122" r="48" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M110 74 L110 170" stroke="#3D322C" stroke-width="4"/>
             <circle cx="88" cy="108" r="8" fill="#3D322C"/><circle cx="132" cy="108" r="8" fill="#3D322C"/>
             <circle cx="92" cy="142" r="7" fill="#3D322C"/><circle cx="128" cy="142" r="7" fill="#3D322C"/>`;
      break;
    case 'mushroom':
      art = `<path d="M90 116 L130 116 L136 172 C136 178 84 178 84 172 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
             <path d="M48 118 C50 62 170 62 172 118 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="88" cy="92" r="9" fill="#FFFDF7"/><circle cx="128" cy="86" r="10" fill="#FFFDF7"/><circle cx="112" cy="106" r="7" fill="#FFFDF7"/>`;
      break;
    case 'feather':
      art = `<path d="M66 164 C78 102 126 62 162 54 C156 96 128 140 76 160 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M58 174 C92 134 128 96 156 60" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>`;
      break;
    default:
      art = `<path d="M110 46 L124 84 L162 76 L142 112 L166 136 L126 140 L110 164 L94 140 L54 136 L78 112 L58 76 L96 84 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
             <path d="M110 148 L110 182" stroke="#3D322C" stroke-width="4.4" stroke-linecap="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${findId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Doğa Kampı Sahnesi SVG üreticisi (1280×720).
 * @param {'pine_clearing'|'starlight_fire'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderCampSceneSvg(sceneId = 'pine_clearing', { uid = 'p25s' } = {}) {
  const isNight = sceneId === 'starlight_fire';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isNight ? '#5C5B8B' : '#BBE0EE'}"/>
      <stop offset="100%" stop-color="${isNight ? '#9C8CC0' : '#FFFDF7'}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    ${
      isNight
        ? '<circle cx="1020" cy="130" r="44" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/><circle cx="260" cy="110" r="6" fill="#FFFDF7"/><circle cx="540" cy="90" r="5" fill="#FFFDF7"/><circle cx="780" cy="136" r="6" fill="#F2CC8F"/>'
        : '<circle cx="1040" cy="124" r="52" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>'
    }
    <!-- Distant rolling pines -->
    <path d="M0 420 C340 350 940 350 1280 420 L1280 720 L0 720 Z" fill="${isNight ? '#5C8572' : '#81B29A'}" stroke="#3D322C" stroke-width="4.2"/>
    <g fill="${isNight ? '#446A5A' : '#65967E'}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round">
      <path d="M160 200 L240 390 L80 390 Z"/>
      <path d="M310 240 L376 394 L244 394 Z"/>
      <path d="M1080 210 L1164 404 L996 404 Z"/>
    </g>
    <!-- Cozy meadow foreground -->
    <path d="M0 500 C420 462 860 462 1280 500 L1280 720 L0 720 Z" fill="${isNight ? '#6E9A84' : '#A4CFAF'}" stroke="#3D322C" stroke-width="4"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CAMP_PACK25 = {
    CAMP_GEAR_8,
    WOODLAND_FINDS_6,
    CAMP_SCENES_2,
    playCampNatureCue,
    renderCampGearSvg,
    renderWoodlandFindSvg,
    renderCampSceneSvg,
  };
}

})();
// ---- 26-hava-durumu-ve-gokkusagi-atolyesi (weather-rainbow-lab.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 26: Gökkuşağı & Hava Durumu Laboratuvarı
 * Dosya: src/assets-pack/studio-drops/26-hava-durumu-ve-gokkusagi-atolyesi/weather-rainbow-lab.js
 *
 * - 6 Gülümseyen Hava Durumu Arkadaşı (240×240 SVG — Güneşli, Bulutlu, Yağmurlu, Gökkuşağı, Karlı, Rüzgârlı)
 * - 6 Renk Karışım Kavanozu (220×220 SVG — Kırmızı, Sarı, Mavi + Turuncu, Yeşil, Mor + canlı renk karıştırma fonksiyonu)
 * - 2 Hava Durumu Aksesuarı (220×220 SVG — Gökkuşağı Şemsiye & Yumuşak Atkı)
 * - 2 adet 16:9 Gökyüzü Gözlem Sahnesi (1280×720 SVG — Gökkuşağı Tepesi & Kar Tanesi Çayırı)
 */

const WEATHER_FRIENDS_6 = Object.freeze([
  { id: 'sunny', fileName: 'weather-sunny.svg', trName: 'Güneşli', enName: 'Sunny', soundTr: 'Işıl ışıl!', tipTr: 'Sıcacık güneş çiçekleri ve oyun parkını ısıtıyor!', freqHz: 523.25 },
  { id: 'cloudy', fileName: 'weather-fluffy-cloud.svg', trName: 'Bulutlu', enName: 'Cloudy', soundTr: 'Puf puf!', tipTr: 'Pamuk bulutlar gökyüzünde gemi gibi yüzüyor!', freqHz: 392.0 },
  { id: 'rainy', fileName: 'weather-gentle-rain.svg', trName: 'Yağmurlu', enName: 'Rainy', soundTr: 'Şıp şıp!', tipTr: 'Yağmur damlaları ağaçlara su veriyor; şemsiyeler açılsın!', freqHz: 440.0 },
  { id: 'rainbow', fileName: 'weather-rainbow.svg', trName: 'Gökkuşağı', enName: 'Rainbow', soundTr: 'Vuuuv!', tipTr: 'Güneş ile yağmur el ele verince gökkuşağı doğar!', freqHz: 659.25 },
  { id: 'snowy', fileName: 'weather-soft-snow.svg', trName: 'Karlı', enName: 'Snowy', soundTr: 'Lapa lapa!', tipTr: 'Yumuşacık kar taneleri çayırı beyaz battaniyeyle örter!', freqHz: 587.33 },
  { id: 'windy', fileName: 'weather-breezy-wind.svg', trName: 'Rüzgârlı', enName: 'Windy', soundTr: 'Fiuuu!', tipTr: 'Neşeli esinti uçurtmaları gökyüzüne yükseltir!', freqHz: 493.88 },
]);

const COLOR_JARS_6 = Object.freeze([
  { id: 'red', fileName: 'jar-red.svg', trName: 'Kırmızı', enName: 'Red', hex: '#E07A5F', primary: true, freqHz: 261.63 },
  { id: 'yellow', fileName: 'jar-yellow.svg', trName: 'Sarı', enName: 'Yellow', hex: '#F2CC8F', primary: true, freqHz: 329.63 },
  { id: 'blue', fileName: 'jar-blue.svg', trName: 'Mavi', enName: 'Blue', hex: '#6BA3BE', primary: true, freqHz: 392.0 },
  { id: 'orange', fileName: 'jar-orange.svg', trName: 'Turuncu', enName: 'Orange', hex: '#E39B5A', primary: false, freqHz: 440.0 },
  { id: 'green', fileName: 'jar-green.svg', trName: 'Yeşil', enName: 'Green', hex: '#81B29A', primary: false, freqHz: 493.88 },
  { id: 'purple', fileName: 'jar-purple.svg', trName: 'Mor', enName: 'Purple', hex: '#B8A1D9', primary: false, freqHz: 523.25 },
]);

const WEATHER_GEAR_2 = Object.freeze([
  { id: 'rainbow_umbrella', fileName: 'gear-rainbow-umbrella.svg', trName: 'Gökkuşağı Şemsiye', enName: 'Rainbow Umbrella', tipTr: 'Yağmurda şıp-şıp şarkısı söylemek için!' },
  { id: 'cozy_scarf', fileName: 'gear-cozy-scarf.svg', trName: 'Yumuşak Atkı', enName: 'Cozy Scarf', tipTr: 'Karlı ve rüzgârlı günlerde sıcacık tutar!' },
]);

const SKY_SCENES_2 = Object.freeze([
  { id: 'rainbow_hill', fileName: 'sky-rainbow-hill.svg', trName: 'Gökkuşağı Tepesi', enName: 'Rainbow Hill' },
  { id: 'snowy_meadow', fileName: 'sky-snowy-meadow.svg', trName: 'Kar Tanesi Çayırı', enName: 'Snowy Meadow' },
]);

/**
 * İki ana rengi karıştırarak yeni rengi döndürür.
 * @param {'red'|'yellow'|'blue'} c1
 * @param {'red'|'yellow'|'blue'} c2
 */
function mixPrimaryColors(c1, c2) {
  const pair = [c1, c2].sort().join('+');
  if (pair === 'red+yellow') return { resultId: 'orange', cheerTr: 'Kırmızı + Sarı = Sıcacık Turuncu!' };
  if (pair === 'blue+yellow') return { resultId: 'green', cheerTr: 'Sarı + Mavi = Yaprak Yeşili!' };
  if (pair === 'blue+red') return { resultId: 'purple', cheerTr: 'Kırmızı + Mavi = Masal Moru!' };
  const same = COLOR_JARS_6.find((j) => j.id === c1) || COLOR_JARS_6[0];
  return { resultId: same.id, cheerTr: `İkisi de ${same.trName}! Farklı bir renk ekleyip sihri gör!` };
}

let weatherAudioCtx = null;

/**
 * Hava durumu & renk karışımı melodi tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
function playWeatherChimeCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!weatherAudioCtx) weatherAudioCtx = new Ctx();
  if (weatherAudioCtx.state === 'suspended') weatherAudioCtx.resume().catch(() => {});

  const now = weatherAudioCtx.currentTime;
  [1, 1.2, 1.5].forEach((m, idx) => {
    const osc = weatherAudioCtx.createOscillator();
    const gain = weatherAudioCtx.createGain();
    const st = now + idx * 0.07;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(weatherAudioCtx.destination);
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
 * 6 Gülümseyen Hava Durumu Arkadaşı SVG üreticisi (240×240).
 * @param {'sunny'|'cloudy'|'rainy'|'rainbow'|'snowy'|'windy'} weatherId
 * @param {{ uid?: string }} [options]
 */
function renderWeatherFriendSvg(weatherId = 'sunny', { uid = 'p26w' } = {}) {
  const u = `${uid}_${weatherId}`;
  let art = '';
  if (weatherId === 'sunny') {
    art = `<g stroke="#E39B5A" stroke-width="8" stroke-linecap="round">
             <path d="M120 38 L120 56 M120 184 L120 202 M38 120 L56 120 M184 120 L202 120 M62 62 L76 76 M164 164 L178 178 M178 62 L164 76 M76 164 L62 178"/>
           </g>
           <circle cx="120" cy="120" r="48" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="106" cy="116" r="4.5" fill="#3D322C"/><circle cx="134" cy="116" r="4.5" fill="#3D322C"/>
           <path d="M110 128 C116 136 124 136 130 128" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (weatherId === 'cloudy') {
    art = `<path d="M68 154 C46 154 44 120 66 114 C68 84 106 72 128 92 C148 80 184 96 178 122 C196 128 192 154 170 154 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <circle cx="106" cy="126" r="4.4" fill="#3D322C"/><circle cx="134" cy="126" r="4.4" fill="#3D322C"/>
           <path d="M112 136 C118 142 122 142 128 136" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  } else if (weatherId === 'rainy') {
    art = `<path d="M68 130 C48 130 46 98 68 92 C70 64 108 54 128 72 C148 62 182 76 176 100 C194 106 190 130 170 130 Z" fill="#D5E7F0" stroke="#3D322C" stroke-width="4.2"/>
           <g fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6">
             <path d="M88 146 C96 160 96 172 88 176 C80 172 80 160 88 146 Z"/>
             <path d="M120 152 C128 166 128 178 120 182 C112 178 112 166 120 152 Z"/>
             <path d="M152 146 C160 160 160 172 152 176 C144 172 144 160 152 146 Z"/>
           </g>`;
  } else if (weatherId === 'rainbow') {
    art = `<path d="M46 164 C46 96 194 96 194 164" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
           <path d="M62 164 C62 114 178 114 178 164" fill="none" stroke="#F2CC8F" stroke-width="14" stroke-linecap="round"/>
           <path d="M78 164 C78 132 162 132 162 164" fill="none" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
           <path d="M94 164 C94 148 146 148 146 164" fill="none" stroke="#6BA3BE" stroke-width="12" stroke-linecap="round"/>
           <circle cx="52" cy="164" r="18" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
           <circle cx="188" cy="164" r="18" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (weatherId === 'snowy') {
    art = `<g stroke="#6BA3BE" stroke-width="8" stroke-linecap="round">
             <path d="M120 56 L120 184 M56 120 L184 120 M74 74 L166 166 M166 74 L74 166"/>
           </g>
           <circle cx="120" cy="120" r="24" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.8"/>
           <circle cx="112" cy="118" r="3.6" fill="#3D322C"/><circle cx="128" cy="118" r="3.6" fill="#3D322C"/>
           <path d="M114 128 C118 132 122 132 126 128" fill="none" stroke="#3D322C" stroke-width="2.8" stroke-linecap="round"/>`;
  } else {
    art = `<g fill="none" stroke="#6BA3BE" stroke-width="9" stroke-linecap="round">
             <path d="M48 102 L148 102 C172 102 172 72 148 74"/>
             <path d="M44 132 L172 132 C194 132 194 160 168 158"/>
             <path d="M64 162 L132 162"/>
           </g>
           <path d="M168 92 L188 86 L180 104 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${weatherId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Boya Kavanozu SVG üreticisi (220×220).
 * @param {'red'|'yellow'|'blue'|'orange'|'green'|'purple'} colorId
 * @param {{ uid?: string }} [options]
 */
function renderColorJarSvg(colorId = 'red', { uid = 'p26c' } = {}) {
  const jar = COLOR_JARS_6.find((j) => j.id === colorId) || COLOR_JARS_6[0];
  const u = `${uid}_${jar.id}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="jar_${jar.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    <rect x="74" y="48" width="72" height="20" rx="8" fill="#D59A62" stroke="#3D322C" stroke-width="3.8"/>
    <path d="M68 68 L152 68 L162 166 C162 178 58 178 58 166 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M64 102 C86 112 134 92 156 102 L160 164 C160 174 60 174 60 164 Z" fill="${jar.hex}" stroke="#3D322C" stroke-width="3.2"/>
    <circle cx="96" cy="136" r="4.2" fill="#3D322C"/><circle cx="124" cy="136" r="4.2" fill="#3D322C"/>
    <path d="M102 148 C108 154 112 154 118 148" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`;
}

/**
 * 2 Hava Durumu Aksesuarı SVG üreticisi (220×220).
 * @param {'rainbow_umbrella'|'cozy_scarf'} gearId
 * @param {{ uid?: string }} [options]
 */
function renderWeatherGearSvg(gearId = 'rainbow_umbrella', { uid = 'p26g' } = {}) {
  const u = `${uid}_${gearId}`;
  const art =
    gearId === 'rainbow_umbrella'
      ? `<path d="M110 108 L110 164 C110 178 90 178 90 164" fill="none" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
         <path d="M44 114 C50 56 170 56 176 114 C158 104 140 104 128 114 C118 104 102 104 92 114 C80 104 62 104 44 114 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M84 112 C88 64 132 64 136 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>`
      : `<path d="M58 96 C82 118 138 118 162 96 C168 116 156 132 134 134 L144 176 L114 178 L108 136 C82 136 52 120 58 96 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M68 112 L152 112" stroke="#E07A5F" stroke-width="7" stroke-linecap="round"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Gökyüzü Gözlem Sahnesi SVG üreticisi (1280×720).
 * @param {'rainbow_hill'|'snowy_meadow'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderSkySceneSvg(sceneId = 'rainbow_hill', { uid = 'p26s' } = {}) {
  const isSnow = sceneId === 'snowy_meadow';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isSnow ? '#CFE4F2' : '#BDE3F2'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    ${
      isSnow
        ? '<g fill="#FFFDF7" stroke="#6BA3BE" stroke-width="2.6"><circle cx="240" cy="140" r="12"/><circle cx="460" cy="210" r="9"/><circle cx="720" cy="120" r="13"/><circle cx="960" cy="190" r="10"/><circle cx="1110" cy="120" r="11"/></g>'
        : '<g fill="none" stroke-linecap="round" opacity="0.88"><path d="M220 480 C280 120 1000 120 1060 480" stroke="#E07A5F" stroke-width="26"/><path d="M250 480 C306 154 974 154 1030 480" stroke="#F2CC8F" stroke-width="26"/><path d="M280 480 C332 188 948 188 1000 480" stroke="#81B29A" stroke-width="26"/><path d="M310 480 C358 222 922 222 970 480" stroke="#6BA3BE" stroke-width="24"/></g>'
    }
    <path d="M0 448 C340 380 940 380 1280 448 L1280 720 L0 720 Z" fill="${isSnow ? '#EEF6FA' : '#8DC2A6'}" stroke="#3D322C" stroke-width="4.2"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WEATHER_PACK26 = {
    WEATHER_FRIENDS_6,
    COLOR_JARS_6,
    WEATHER_GEAR_2,
    SKY_SCENES_2,
    mixPrimaryColors,
    playWeatherChimeCue,
    renderWeatherFriendSvg,
    renderColorJarSvg,
    renderWeatherGearSvg,
    renderSkySceneSvg,
  };
}

})();
// ---- 27-bobo-tatil-ve-doga-hikayeleri (nature-passport-and-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 27: Doğa Pasaportu, Uçurtma Şenliği & 6 Yeni Hikâye
 * Dosya: src/assets-pack/studio-drops/27-bobo-tatil-ve-doga-hikayeleri/nature-passport-and-tales.js
 *
 * - 8 Doğa & Mevsim Kâşif Pasaport Pulu (220×220 SVG)
 * - 2 adet 16:9 Uçurtma Tepesi & Kâşif Masası Sahnesi (1280×720 SVG)
 * - 6 adet yepyeni 4-sahneli "Kamp, Hava Durumu & Gökkuşağı" Hikâyesi (`NATURE_RAINBOW_TALES_6`) + 6 kapak SVG (320×220)
 */

const EXPLORER_STAMPS_8 = Object.freeze([
  { id: 'tent_builder', fileName: 'stamp-tent-builder.svg', trName: 'Çadır Kurucusu', enName: 'Tent Builder', color: '#E07A5F', cheerTr: 'Orman çadırını ustaca kurdun!' },
  { id: 'bird_watcher', fileName: 'stamp-bird-watcher.svg', trName: 'Kuş Gözlemcisi', enName: 'Bird Watcher', color: '#6BA3BE', cheerTr: 'Dürbünle mavi serçeyi sessizce selamladın!' },
  { id: 'rainbow_painter', fileName: 'stamp-rainbow-painter.svg', trName: 'Gökkuşağı Ressamı', enName: 'Rainbow Artist', color: '#F2CC8F', cheerTr: 'Gökyüzünü gökkuşağıyla süsledin!' },
  { id: 'color_wizard', fileName: 'stamp-color-wizard.svg', trName: 'Renk Sihirbazı', enName: 'Color Wizard', color: '#B8A1D9', cheerTr: 'İki rengi karıştırıp yeni bir renk keşfettin!' },
  { id: 'firefly_friend', fileName: 'stamp-firefly-friend.svg', trName: 'Ateşböceği Dostu', enName: 'Firefly Friend', color: '#F2CC8F', cheerTr: 'Ateşböceklerini doğaya özgürce uğurladın!' },
  { id: 'snow_sculptor', fileName: 'stamp-snow-sculptor.svg', trName: 'Kar Heykeltıraşı', enName: 'Snow Sculptor', color: '#6BA3BE', cheerTr: 'Pamuk kardan gülümseyen bir dost yaptın!' },
  { id: 'kite_flyer', fileName: 'stamp-kite-flyer.svg', trName: 'Uçurtma Kaptanı', enName: 'Kite Captain', color: '#E07A5F', cheerTr: 'Rüzgârla dans eden uçurtmayı bulutlara çıkardın!' },
  { id: 'forest_keeper', fileName: 'stamp-forest-keeper.svg', trName: 'Orman Koruyucusu', enName: 'Forest Keeper', color: '#81B29A', cheerTr: 'Doğayı temiz ve sevgiyle korudun!' },
]);

const FESTIVAL_SCENES_2 = Object.freeze([
  { id: 'kite_hill', fileName: 'scene-kite-hill.svg', trName: 'Rüzgârlı Uçurtma Tepesi', enName: 'Breezy Kite Hill' },
  { id: 'passport_desk', fileName: 'scene-passport-desk.svg', trName: 'Kâşif Pasaportu Masası', enName: 'Explorer Passport Desk' },
]);

const NATURE_RAINBOW_TALES_6 = Object.freeze([
  {
    id: 'camp_marshmallow_moon',
    fileName: 'cover-camp-marshmallow-moon.svg',
    titleTr: 'Ay Işığında Çadır & Marshmallow',
    titleEn: 'Moonlight Tent and Marshmallows',
    taglineTr: 'Bobo ile Pipo yıldızların altında çadır kurup tatlı marshmallow kızarttı!',
    valueTr: 'Doğa Sevgisi & Yardımlaşma',
    stageType: 'camp_night',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Çam ormanına geldik! Haydi kırmızı çadırımızı kuralım.', age34En: 'We reached the pine forest! Let us pitch our cozy tent.', age57Tr: 'Bobo ve Kirpi Pipo güneş batarken çamlık çayırda üçgen çadırlarını el ele kurdu.', age57En: 'As sunset glowed, Bobo and Pipo pitched their triangle tent together in the pine clearing.', interactiveActionTr: 'Çadırı Kur!', funnyTwistTr: 'Çadırın tepesindeki sarı bayrak rüzgârla neşeyle dalgalandı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'curious_lean', friendMotion: 'giggle_wiggle', age34Tr: 'Fener yandı! Bak, kozalaklar çadırın önünde bekliyor.', age34En: 'The lantern is on! Look, pinecones are by the tent.', age57Tr: 'Pipo kamp fenerini yakınca gökyüzünde pırıl pırıl yıldızlar ve gülümseyen Ay Dede belirdi.', age57En: 'When Pipo lit the camp lantern, bright stars and a smiling moon appeared overhead.', interactiveActionTr: 'Feneri Yak!', funnyTwistTr: 'Çadırın gölgesinde iki komik tavşan kulağı şekli çıktı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Çıtır çıtır kamp ateşi! Marshmallow pamuk gibi oldu!', age34En: 'Cozy campfire! The marshmallow is fluffy like a cloud!', age57Tr: 'İki dost sıcak ateşin etrafında oturup birbirine ormanın en neşeli bilmecelerini sordu.', age57En: 'Sitting by the warm fire, both friends shared happy forest riddles and giggles.', interactiveActionTr: 'Marshmallow Kızart!', funnyTwistTr: 'Pipo’nun burnuna minicik beyaz bir marshmallow lekesi bulaştı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızların altında kamp yapmak harika! İyi geceler orman.', age34En: 'Camping under the stars is wonderful! Good night forest.', age57Tr: 'Kamp günü huzurla bitti. Çadırda uyumadan önce ne yapalım?', age57En: 'Camp day ended peacefully. What shall we do inside the tent?', interactiveActionTr: 'Yıldızlara El Salla!', funnyTwistTr: 'Kayan bir yıldız çadırın üstünden geçip "İyi geceler!" dedi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Gölge Kuklası Oynayalım', replyTr: 'Fener ışığında tavşan ve kuş gölgeleri dans etti!', replyEn: 'Bunny and bird shadows danced in lantern light!' },
      { id: 'c2', labelTr: 'Cırcır Böceği Ninnisi Dinleyelim', replyTr: 'Cır-cır ninni eşliğinde tatlı rüyalar başladı!', replyEn: 'Sweet dreams began with the cricket lullaby!' },
    ],
  },
  {
    id: 'camp_firefly_dance',
    fileName: 'cover-camp-firefly-dance.svg',
    titleTr: 'Ateşböceklerinin Özgürlük Dansı',
    titleEn: 'Dance of the Free Fireflies',
    taglineTr: 'Bobo ile Lulu ateşböceklerine teşekkür edip onları gökyüzüne uğurladı!',
    valueTr: 'Canlılara Saygı',
    stageType: 'camp_day',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Büyüteçle yaprağa bak! Minicik uğur böceği gülümsüyor.', age34En: 'Look through the explorer glass! A tiny ladybug smiles.', age57Tr: 'Bobo ve Baykuş Lulu ormanda büyüteçle kozalakları, benekli mantarları ve yaprakları inceledi.', age57En: 'Bobo and Owl Lulu explored pinecones, spotted mushrooms, and leaves with their explorer glass.', interactiveActionTr: 'Büyüteçle Bak!', funnyTwistTr: 'Uğur böceği kanatlarını açıp Bobo’nun şapkasına kondu!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Akşam olunca minik ışıklar parladı! Ateşböcekleri geldi!', age34En: 'Tiny lights twinkled at dusk! The fireflies arrived!', age57Tr: 'Üç meraklı ateşböceği kamp fenerinin etrafında altın halkalar çizerek dans etmeye başladı.', age57En: 'Three curious fireflies danced in golden rings around the warm camp lantern.', interactiveActionTr: 'Işıkları İzle!', funnyTwistTr: 'Ateşböcekleri havada kocaman bir kalp şekli çizdi!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Onların evi koca orman! Haydi özgürce uçsunlar!', age34En: 'Their home is the big forest! Let them fly free!', age57Tr: 'Bobo kavanozun kapağını sevgiyle açık tuttu; ateşböcekleri pır-pır diye çam ağaçlarına yükseldi.', age57En: 'Bobo kept the jar open with love, and the fireflies floated happily back to the pines.', interactiveActionTr: 'Özgür Bırak!', funnyTwistTr: 'Giderken parlayan minik bir Ateşböceği Dostu pulu bıraktılar!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Doğadaki her canlıyı sevgiyle koruruz!', age34En: 'We care for every creature in nature!', age57Tr: 'Harika bir kâşif oldun! Doğa defterine hangi orman hazinesini çizelim?', age57En: 'You are a wonderful explorer! Which woodland find shall we sketch?', interactiveActionTr: 'Deftere Çiz!', funnyTwistTr: 'Lulu’nun fırçası defterde altın yıldızlar saçtı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Benekli Uğur Böceği', replyTr: 'Kırmızı benekli uğur böceği defterin en neşeli sayfası oldu!', replyEn: 'The spotted ladybug brightened your nature journal!' },
      { id: 'c2', labelTr: 'Parlayan Ateşböcekleri', replyTr: 'Sayfan yıldızlı gece gibi pırıl pırıl parladı!', replyEn: 'Your page glowed like a starry forest night!' },
    ],
  },
  {
    id: 'weather_rain_puddle',
    fileName: 'cover-weather-rain-puddle.svg',
    titleTr: 'Şemsiyeli Su Birikintisi Zıplaması',
    titleEn: 'Umbrella Puddle Hop',
    taglineTr: 'Yağmur yağınca Bobo ile Toto gökkuşağı şemsiyeyle şıp-şıp zıpladı!',
    valueTr: 'Her Havada Neşe',
    stageType: 'rainbow',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Şıp, şıp, şıp! Pamuk bulut tatlı yağmur damlaları gönderiyor.', age34En: 'Drip, drop! The fluffy cloud sends gentle raindrops.', age57Tr: 'Çayırda minik yağmur damlaları başlayınca Bobo hemen rengârenk gökkuşağı şemsiyesini açtı.', age57En: 'When gentle raindrops started on the meadow, Bobo popped open his rainbow umbrella.', interactiveActionTr: 'Şemsiyeyi Aç!', funnyTwistTr: 'Şemsiye açılınca üstünden komik bir ksilofon sesi çıktı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bir, iki, üç—şıp! Su birikintisinde halkalar oluştu!', age34En: 'One, two, three—splash! Ripples danced in the puddle!', age57Tr: 'Toto çizmeleriyle zıplayınca su damlaları parlayan küçük boncuklar gibi havaya sıçradı.', age57En: 'Toto hopped in his boots and shiny water droplets sparkled in the air!', interactiveActionTr: 'Şıp-Şıp Zıpla!', funnyTwistTr: 'Minik bir kurbağa da onlara katılıp "Vrak, harika!" dedi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Bak gökyüzüne! Güneş çıktı ve dev gökkuşağı açtı!', age34En: 'Look up! The sun came out and painted a giant rainbow!', age57Tr: 'Yağmur dinip güneş gülümseyince tepenin üstünde yedi renkli kocaman bir gökkuşağı parladı.', age57En: 'As the sun smiled through the rain, a huge rainbow arched across the hill.', interactiveActionTr: 'Gökkuşağını Karşıla!', funnyTwistTr: 'Gökkuşağının ucunda iki pamuk bulut alkış tuttu!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Yağmur da güneş de doğaya çok yakışıyor!', age34En: 'Both rain and sunshine make nature bloom!', age57Tr: 'Yağmur sonrası çayır mis gibi kokuyor. Şimdi hangi oyunu oynayalım?', age57En: 'The meadow smells fresh after the rain. What shall we play now?', interactiveActionTr: 'Gökkuşağını Selamla!', funnyTwistTr: 'Bütün çiçekler su içip neşeyle başlarını kaldırdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kâğıt Gemi Yüzdürelim', replyTr: 'Renkli kâğıt gemimiz su birikintisinde süzüldü!', replyEn: 'Our paper boat sailed happily across the puddle!' },
      { id: 'c2', labelTr: 'Gökkuşağı Renklerini Sayalım', replyTr: 'Kırmızı, turuncu, sarı, yeşil, mavi, mor—hepsi parlıyor!', replyEn: 'Red, orange, yellow, green, blue, purple—all shining!' },
    ],
  },
  {
    id: 'weather_color_magic',
    fileName: 'cover-weather-color-magic.svg',
    titleTr: 'Sarı ile Mavi Sarılınca Ne Oldu?',
    titleEn: 'When Yellow Hugged Blue',
    taglineTr: 'Renk laboratuvarında ana renkler sarılınca yepyeni renkler doğdu!',
    valueTr: 'Merak & Keşif',
    stageType: 'passport',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Masada üç sihirli boya kavanozu var: Kırmızı, Sarı ve Mavi!', age34En: 'Three magic paint jars sit on the desk: Red, Yellow, and Blue!', age57Tr: 'Ressam Baykuş Lulu ile Bobo gökkuşağı atölyesinde renk karıştırma deneyine başladı.', age57En: 'Artist Owl Lulu and Bobo began a playful color-mixing experiment in their studio.', interactiveActionTr: 'Sarı + Mavi Karıştır!', funnyTwistTr: 'İki kavanoz kucaklaşınca puf diye parlak Yaprak Yeşili doğdu!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Vay! Şimdi Kırmızı ile Sarı el ele tutuşsun!', age34En: 'Whoa! Now let Red and Yellow hold hands!', age57Tr: 'Kırmızı ve sarı damlalar birlikte dönünce mandalina gibi sıcacık Turuncu ortaya çıktı!', age57En: 'Red and yellow swirled together and blossomed into warm tangerine Orange!', interactiveActionTr: 'Kırmızı + Sarı Karıştır!', funnyTwistTr: 'Turuncu boya kavanozu kıkırdayıp minik güneşler çizdi!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Son deney: Kırmızı + Mavi! İşte masal rengi Mor!', age34En: 'Final mix: Red + Blue! Hello storybook Purple!', age57Tr: 'Altı renk kavanozu yan yana dizilince atölyede gerçek bir gökkuşağı şöleni oluştu.', age57En: 'With all six paint jars lined up, the studio glowed like a true rainbow!', interactiveActionTr: 'Kırmızı + Mavi Karıştır!', funnyTwistTr: 'Altı kavanoz birden do-re-mi-fa-sol-la diye şarkı söyledi!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Harika bir renk sihirbazısın!', age34En: 'You are an amazing color wizard!', age57Tr: 'Renk karışımının sırrını çözdün! Bu yeni renklerle ne boyayalım?', age57En: 'You unlocked color magic! What shall we paint with these new colors?', interactiveActionTr: 'Fırçanı Salla!', funnyTwistTr: 'Kâğıdın üstünde Renk Sihirbazı pasaport pulu belirdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Mor Bir Masal Şatosu', replyTr: 'Kırmızı ve mavi birleşip en tatlı masal şatosunu boyadı!', replyEn: 'Red and blue teamed up for the sweetest storybook castle!' },
      { id: 'c2', labelTr: 'Yeşil Orman & Turuncu Güneş', replyTr: 'Sıcacık ve capcanlı bir doğa tablosu oldu!', replyEn: 'A bright, cozy nature painting came to life!' },
    ],
  },
  {
    id: 'nature_snow_bunny',
    fileName: 'cover-nature-snow-bunny.svg',
    titleTr: 'Yumuşacık Kar Tavşanı Heykeli',
    titleEn: 'The Fluffy Snow Bunny',
    taglineTr: 'Kar yağınca Bobo ile Pipo atkılı, gülümseyen bir kar tavşanı yaptı!',
    valueTr: 'Yaratıcılık & Paylaşım',
    stageType: 'snow',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Lapa lapa kar yağıyor! Yumuşak atkımızı taktık.', age34En: 'Soft snowflakes are falling! Our cozy scarves are on.', age57Tr: 'Çayır bembeyaz kar taneleriyle örtülünce Bobo ve Pipo eldivenlerini giyip dışarı koştu.', age57En: 'When soft snow blanketed the meadow, Bobo and Pipo bundled up and ran outside.', interactiveActionTr: 'Kar Topu Yuvarla!', funnyTwistTr: 'Yuvarlanan kar topu kendi kendine gülümseyen kocaman bir göbeğe dönüştü!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'tool_action', friendMotion: 'giggle_wiggle', age34Tr: 'Kardan adama uzun iki kulak yaptık—işte Kar Tavşanı!', age34En: 'We added two long ears—meet our Snow Bunny!', age57Tr: 'Bobo kozalaklardan göz, Pipo ise kendi yeşil atkısını kar tavşanının boynuna sardı.', age57En: 'Bobo used pinecones for eyes and Pipo wrapped his cozy green scarf around the snow bunny!', interactiveActionTr: 'Atkıyı Sar!', funnyTwistTr: 'İki minik serçe gelip kar tavşanının kulağına tünedi!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Kar taneleri burnumuza kondu, hihihi!', age34En: 'Snowflakes landed on our noses, hehehe!', age57Tr: 'İki dost kar tavşanının etrafında el ele dönüp kış şarkısı söyledi.', age57En: 'Both friends spun happily around their snow bunny singing a cheerful winter song.', interactiveActionTr: 'Kar Dansı Yap!', funnyTwistTr: 'Gökyüzünden yıldız şeklinde dev bir kar tanesi süzüldü!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Oyun bitti, şimdi sıcak ıhlamur ve sohbet vakti!', age34En: 'Playtime done—time for a warm cozy drink!', age57Tr: 'Kar Heykeltıraşı pulunu kazandın! Kar tavşanına son dokunuş ne olsun?', age57En: 'You earned the Snow Sculptor stamp! What final touch shall we give the snow bunny?', interactiveActionTr: 'Heykeli Alkışla!', funnyTwistTr: 'Kar tavşanı kış güneşinde inci gibi parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Altın Yapraktan Papyon', replyTr: 'Çok şık bir kar tavşanı oldu!', replyEn: 'What a dapper snow bunny!' },
      { id: 'c2', labelTr: 'Kuşlar İçin Minik Yem Tabağı', replyTr: 'Serçeler neşeyle cıvıldayıp teşekkür etti!', replyEn: 'The sparrows chirped a happy thank you!' },
    ],
  },
  {
    id: 'nature_kite_breeze',
    fileName: 'cover-nature-kite-breeze.svg',
    titleTr: 'Gökkuşağı Uçurtmasının Rüzgâr Macerası',
    titleEn: 'The Rainbow Kite Adventure',
    taglineTr: 'Neşeli esintiyle uçurtma bulutlara kadar yükselip herkese el salladı!',
    valueTr: 'Sabır & Özgüven',
    stageType: 'kite',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Fiuuu! Rüzgâr tepede tatlı tatlı esiyor!', age34En: 'Whoosh! A playful breeze blows across the hill!', age57Tr: 'Bobo ve Toto rengârenk kuyruklu gökkuşağı uçurtmasını alıp rüzgârlı tepeye çıktı.', age57En: 'Bobo and Toto carried their rainbow-tailed kite up to the breezy hilltop.', interactiveActionTr: 'Rüzgârı Hisset!', funnyTwistTr: 'Rüzgâr Bobo’nun kulaklarını komikçe gıdıkladı!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Koşuyoruz... Bir, iki, üç! Uçurtma havalandı!', age34En: 'Running... One, two, three! The kite is flying!', age57Tr: 'İlk denemede uçurtma yere konsa da pes etmediler; ikinci denemede bulutlara yükseldi!', age57En: 'After one gentle dip, they tried again—and up, up it soared toward the clouds!', interactiveActionTr: 'Uçurtmayı Uçur!', funnyTwistTr: 'Uçurtmanın kurdeleli kuyruğu havada sekiz çizdi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bak Bobo, uçurtma bulutla selamlaşıyor!', age34En: 'Look Bobo, the kite is waving at the cloud!', age57Tr: 'Toto ipi tutarken iki renkli kelebek de uçurtmayla yarış yapıp onları güldürdü.', age57En: 'While Toto held the spool, two butterflies raced the kite and made everyone laugh.', interactiveActionTr: 'İpi Salla!', funnyTwistTr: 'Uçurtma gökyüzünde "Yaşasın!" der gibi takla attı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Denemekten vazgeçmeyince uçurtmamız göklere çıktı!', age34En: 'Trying again helped our kite reach the sky!', age57Tr: 'Uçurtma Kaptanı oldun! Doğa Pasaportundaki son pulu hangi macera için yapıştıralım?', age57En: 'You are a Kite Captain! Which adventure stamp shall we place next?', interactiveActionTr: 'Pulu Yapıştır!', funnyTwistTr: 'Pasaportun bütün pulları yıldız gibi parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Uçurtma Kaptanı Pulu', replyTr: 'Rüzgâr seni alkışladı, harika kaptan!', replyEn: 'The breeze cheered for you, awesome captain!' },
      { id: 'c2', labelTr: 'Orman Koruyucusu Pulu', replyTr: 'Bütün orman dostları sana teşekkür etti!', replyEn: 'All the forest friends thanked you!' },
    ],
  },
]);

function getNatureRainbowTaleById(taleId) {
  return NATURE_RAINBOW_TALES_6.find((t) => t.id === taleId) || NATURE_RAINBOW_TALES_6[0];
}

let passportAudioCtx = null;

/**
 * Pasaport pulu kazanma tınısı (Web Audio API).
 */
function playStampUnlockCue() {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!passportAudioCtx) passportAudioCtx = new Ctx();
  if (passportAudioCtx.state === 'suspended') passportAudioCtx.resume().catch(() => {});

  const now = passportAudioCtx.currentTime;
  [440, 554.37, 659.25, 880].forEach((hz, idx) => {
    const osc = passportAudioCtx.createOscillator();
    const gain = passportAudioCtx.createGain();
    const st = now + idx * 0.07;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(passportAudioCtx.destination);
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
 * 8 Doğa Pasaportu Pulu SVG üreticisi (220×220).
 * @param {'tent_builder'|'bird_watcher'|'rainbow_painter'|'color_wizard'|'firefly_friend'|'snow_sculptor'|'kite_flyer'|'forest_keeper'} stampId
 * @param {{ uid?: string }} [options]
 */
function renderExplorerStampSvg(stampId = 'tent_builder', { uid = 'p27st' } = {}) {
  const st = EXPLORER_STAMPS_8.find((s) => s.id === stampId) || EXPLORER_STAMPS_8[0];
  const u = `${uid}_${st.id}`;
  let icon = '';
  if (stampId === 'tent_builder') {
    icon = `<path d="M110 66 L152 142 L68 142 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/><path d="M110 98 L128 142 L92 142 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>`;
  } else if (stampId === 'bird_watcher') {
    icon = `<circle cx="92" cy="112" r="22" fill="${st.color}" stroke="#3D322C" stroke-width="3.6"/><circle cx="128" cy="112" r="22" fill="${st.color}" stroke="#3D322C" stroke-width="3.6"/><circle cx="92" cy="112" r="9" fill="#FFFDF7"/><circle cx="128" cy="112" r="9" fill="#FFFDF7"/>`;
  } else if (stampId === 'rainbow_painter') {
    icon = `<path d="M70 132 C74 84 146 84 150 132" fill="none" stroke="#E07A5F" stroke-width="10" stroke-linecap="round"/><path d="M84 132 C88 98 132 98 136 132" fill="none" stroke="#F2CC8F" stroke-width="10" stroke-linecap="round"/><path d="M98 132 C100 112 120 112 122 132" fill="none" stroke="#81B29A" stroke-width="10" stroke-linecap="round"/>`;
  } else if (stampId === 'color_wizard') {
    icon = `<circle cx="94" cy="108" r="22" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/><circle cx="126" cy="108" r="22" fill="#6BA3BE" opacity="0.82" stroke="#3D322C" stroke-width="3.2"/><circle cx="110" cy="128" r="20" fill="#B8A1D9" opacity="0.86" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (stampId === 'firefly_friend') {
    icon = `<circle cx="110" cy="108" r="26" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/><path d="M110 66 L110 76 M110 140 L110 150 M68 108 L78 108 M142 108 L152 108" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>`;
  } else if (stampId === 'snow_sculptor') {
    icon = `<circle cx="110" cy="128" r="24" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/><circle cx="110" cy="92" r="16" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/><path d="M94 106 L126 106" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>`;
  } else if (stampId === 'kite_flyer') {
    icon = `<path d="M110 62 L144 104 L110 146 L76 104 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/><path d="M110 146 C104 162 122 164 114 176" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  } else {
    icon = `<path d="M110 66 C144 76 146 122 110 146 C74 122 76 76 110 66 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8"/><path d="M110 86 L110 154" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${st.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="24" y="24" width="172" height="172" rx="28" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-dasharray="10 6"/>
    <rect x="38" y="38" width="144" height="144" rx="20" fill="#FFF8EC" stroke="${st.color}" stroke-width="4"/>
    ${icon}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Uçurtma Tepesi & Kâşif Pasaportu Masası Sahnesi SVG üreticisi (1280×720).
 * @param {'kite_hill'|'passport_desk'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderFestivalSceneSvg(sceneId = 'kite_hill', { uid = 'p27s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'passport_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="passport_desk">
      <defs>${paperFilter(u)}</defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="#E6BE8A"/>
        <rect x="76" y="68" width="1128" height="584" rx="38" fill="#FFF8EC" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M640 68 L640 652" stroke="#D8C2A7" stroke-width="4" stroke-dasharray="12 12"/>
        <rect x="132" y="132" width="448" height="456" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
        <rect x="700" y="132" width="448" height="456" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="kite_hill">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#B9DFF0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <!-- Soaring rainbow kite -->
      <path d="M880 120 L954 202 L880 286 L806 202 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M880 120 L954 202 L880 202 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M880 286 C832 346 924 410 830 490" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="856" cy="342" r="10" fill="#81B29A" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="888" cy="404" r="10" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M0 456 C360 364 920 388 1280 462 L1280 720 L0 720 Z" fill="#8DC2A6" stroke="#3D322C" stroke-width="4.4"/>
    </g>
  </svg>`;
}

/**
 * 6 Yeni Doğa & Gökkuşağı Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderNatureRainbowCoverSvg(taleId, { uid = 'p27c' } = {}) {
  const tale = getNatureRainbowTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    camp_night: { bg: '#E6E2F5', band: '#5C5B8B', star: '#F2CC8F' },
    camp_day: { bg: '#E7F5EC', band: '#81B29A', star: '#E39B5A' },
    rainbow: { bg: '#EBF7FC', band: '#6BA3BE', star: '#E07A5F' },
    passport: { bg: '#FFF2E0', band: '#E39B5A', star: '#B8A1D9' },
    snow: { bg: '#EDF6FB', band: '#6BA3BE', star: '#FFFDF7' },
    kite: { bg: '#FFF5E8', band: '#E07A5F', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.rainbow;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${c.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${c.band}" opacity="0.3"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${c.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_NATURE_PASSPORT_PACK27 = {
    EXPLORER_STAMPS_8,
    FESTIVAL_SCENES_2,
    NATURE_RAINBOW_TALES_6,
    getNatureRainbowTaleById,
    playStampUnlockCue,
    renderExplorerStampSvg,
    renderFestivalSceneSvg,
    renderNatureRainbowCoverSvg,
  };
}

})();
// ---- 28-dost-dinozorlar-vadisi (friendly-dino-valley.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 28: Bobo'nun Dost Dinozorlar Vadisi
 * Dosya: src/assets-pack/studio-drops/28-dost-dinozorlar-vadisi/friendly-dino-valley.js
 *
 * 3–7 yaş için yumuşak, gülümseyen ve korkusuz masal dinozorları:
 * - 6 Gülümseyen Dost Dinozor (240×240 SVG + Web Audio dost canlısı melodi)
 * - 6 Fosil & Yumurta Keşif Öğesi (220×220 SVG)
 * - 2 Dinozor Besleme Öğesi (220×220 SVG)
 * - 2 adet 16:9 Dinozor Vadisi & Fosil Kazı Alanı Sahnesi (1280×720 SVG)
 */

const FRIENDLY_DINOS_6 = Object.freeze([
  { id: 'bronto', fileName: 'dino-bronto.svg', trName: 'Uzun Boyun Bronto', enName: 'Gentle Bronto', soundTr: 'Huu-huu!', factTr: 'Uzun boynuyla en yüksek dallardaki taze yapraklara uzanır!', favTreat: 'leaf_bunch', freqHz: 261.63 },
  { id: 'trice', fileName: 'dino-trice.svg', trName: 'Üç Boynuz Tiri', enName: 'Friendly Trike', soundTr: 'Tıp-tıp!', factTr: 'Kocaman yaka kalkanıyla arkadaşlarını korur!', favTreat: 'leaf_bunch', freqHz: 293.66 },
  { id: 'stego', fileName: 'dino-stego.svg', trName: 'Yaprak Sırt Stego', enName: 'Sunny Stego', soundTr: 'Mır-mır!', factTr: 'Sırtındaki güneş plakalarıyla ısınmayı çok sever!', favTreat: 'berry_bowl', freqHz: 329.63 },
  { id: 'ptero', fileName: 'dino-ptero.svg', trName: 'Kanatlı Piter', enName: 'Soaring Ptero', soundTr: 'Fiuuu!', factTr: 'Geniş kanatlarıyla bulutların arasında süzülür!', favTreat: 'berry_bowl', freqHz: 392.0 },
  { id: 'ankylo', fileName: 'dino-ankylo.svg', trName: 'Zırhlı Anki', enName: 'Cozy Anky', soundTr: 'Tak-tuk!', factTr: 'Yuvarlak kuyruğuyla ritim tutup oyun oynar!', favTreat: 'leaf_bunch', freqHz: 349.23 },
  { id: 'baby_rex', fileName: 'dino-baby-rex.svg', trName: 'Minik Pıtır', enName: 'Baby Dino', soundTr: 'Pıt-pıt! Hihihi!', factTr: 'Yumurtadan yeni çıktı ve saklambaç oynamaya bayılıyor!', favTreat: 'berry_bowl', freqHz: 523.25 },
]);

const DINO_FINDS_6 = Object.freeze([
  { id: 'spotted_egg', fileName: 'find-spotted-egg.svg', trName: 'Benekli Yumurta', enName: 'Spotted Egg', funTr: 'Tık-tık! İçinden minik bir gülümseme geliyor!' },
  { id: 'ammonite', fileName: 'find-ammonite.svg', trName: 'Sarmal Fosil', enName: 'Spiral Fossil', funTr: 'Çok eski denizlerden kalma spiral bir deniz kabuğu!' },
  { id: 'fern_leaf', fileName: 'find-fern-leaf.svg', trName: 'Eğrelti Yaprağı', enName: 'Ancient Fern', funTr: 'Dinozorların en sevdiği kıtır yeşil yaprak!' },
  { id: 'footprint', fileName: 'find-footprint.svg', trName: 'Dino Ayak İzi', enName: 'Dino Footprint', funTr: 'Kocaman üç parmaklı iz vadideki yolu gösteriyor!' },
  { id: 'dino_brush', fileName: 'find-dino-brush.svg', trName: 'Fosil Fırçası', enName: 'Fossil Brush', funTr: 'Kumları nazikçe süpürüp gizli fosilleri çıkarır!' },
  { id: 'amber_gem', fileName: 'find-amber-gem.svg', trName: 'Bal Kehribar', enName: 'Golden Amber', funTr: 'Güneş gibi parlayan sıcacık doğal ağaç damlası!' },
]);

const DINO_TREATS_2 = Object.freeze([
  { id: 'leaf_bunch', fileName: 'treat-leaf-bunch.svg', trName: 'Taze Yaprak Demeti', enName: 'Fresh Leaves', verbTr: 'Yaprak Ver!' },
  { id: 'berry_bowl', fileName: 'treat-berry-bowl.svg', trName: 'Orman Meyvesi', enName: 'Berry Bowl', verbTr: 'Meyve İkram Et!' },
]);

const DINO_SCENES_2 = Object.freeze([
  { id: 'sunny_valley', fileName: 'dino-sunny-valley.svg', trName: 'Güneşli Dinozor Vadisi', enName: 'Sunny Dino Valley' },
  { id: 'fossil_camp', fileName: 'dino-fossil-camp.svg', trName: 'Fosil Kazı & Keşif Alanı', enName: 'Fossil Discovery Camp' },
]);

let dinoAudioCtx = null;

/**
 * Dost dinozor & fosil keşfi neşeli marimba tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
function playDinoCheerCue(baseHz = 329.63) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!dinoAudioCtx) dinoAudioCtx = new Ctx();
  if (dinoAudioCtx.state === 'suspended') dinoAudioCtx.resume().catch(() => {});

  const now = dinoAudioCtx.currentTime;
  [1, 1.25, 1.5].forEach((m, idx) => {
    const osc = dinoAudioCtx.createOscillator();
    const gain = dinoAudioCtx.createGain();
    const st = now + idx * 0.08;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.14, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.3);
    osc.connect(gain);
    gain.connect(dinoAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.32);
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
 * 6 Gülümseyen Dost Dinozor SVG üreticisi (240×240).
 * @param {'bronto'|'trice'|'stego'|'ptero'|'ankylo'|'baby_rex'} dinoId
 * @param {{ uid?: string }} [options]
 */
function renderFriendlyDinoSvg(dinoId = 'bronto', { uid = 'p28d' } = {}) {
  const u = `${uid}_${dinoId}`;
  let art = '';
  switch (dinoId) {
    case 'bronto':
      art = `<path d="M160 156 C188 156 202 146 208 134" fill="none" stroke="#81B29A" stroke-width="18" stroke-linecap="round"/>
             <path d="M88 186 L88 148 C70 144 64 118 70 84 C74 58 98 54 114 68 C124 76 118 94 102 98 C100 112 104 126 122 126 C158 126 172 142 172 164 L172 186 L152 186 L152 168 L108 168 L108 186 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="96" cy="76" r="4.2" fill="#3D322C"/>
             <path d="M98 86 C104 92 110 90 114 86" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
             <circle cx="136" cy="146" r="7" fill="#F2CC8F"/><circle cx="154" cy="154" r="5" fill="#F2CC8F"/>`;
      break;
    case 'trice':
      art = `<circle cx="92" cy="108" r="38" fill="#E39B5A" stroke="#3D322C" stroke-width="4"/>
             <path d="M92 134 C110 116 168 116 184 148 L196 158 L178 168 L172 186 L150 186 L150 168 L108 168 L108 186 L88 186 L88 146 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="76" cy="118" r="24" fill="#E39B5A" stroke="#3D322C" stroke-width="4"/>
             <path d="M58 104 L46 90 M68 96 L62 78" stroke="#FFFDF7" stroke-width="7" stroke-linecap="round"/>
             <path d="M58 104 L46 90 M68 96 L62 78" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
             <circle cx="72" cy="114" r="4.2" fill="#3D322C"/>
             <path d="M62 126 C68 132 76 132 82 126" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case 'stego':
      art = `<g fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round">
               <path d="M84 114 L96 86 L108 114 Z"/><path d="M110 108 L124 78 L138 108 Z"/><path d="M138 116 L152 90 L164 118 Z"/>
             </g>
             <path d="M58 146 C62 124 88 110 124 110 C162 110 184 134 198 156 L176 168 L170 186 L148 186 L148 168 L104 168 L104 186 L84 186 L84 162 C68 162 56 156 58 146 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="72" cy="144" r="4" fill="#3D322C"/>
             <path d="M66 154 C72 158 78 158 82 154" fill="none" stroke="#3D322C" stroke-width="2.8" stroke-linecap="round"/>`;
      break;
    case 'ptero':
      art = `<path d="M44 108 C72 74 104 92 120 116 C136 92 168 74 196 108 C170 132 146 136 120 144 C94 136 70 132 44 108 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="120" cy="116" r="22" fill="#B8A1D9" stroke="#3D322C" stroke-width="4"/>
             <path d="M114 124 L126 124 L120 144 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <circle cx="112" cy="112" r="4" fill="#3D322C"/><circle cx="128" cy="112" r="4" fill="#3D322C"/>`;
      break;
    case 'ankylo':
      art = `<path d="M174 148 L198 148" stroke="#3D322C" stroke-width="7" stroke-linecap="round"/>
             <circle cx="200" cy="148" r="12" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M56 156 C58 106 96 94 128 94 C160 94 182 118 182 156 L176 184 L154 184 L154 166 L96 166 L96 184 L74 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="76" cy="138" r="4.2" fill="#3D322C"/>
             <path d="M68 150 C74 156 80 156 86 150" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
             <circle cx="116" cy="122" r="8" fill="#F2CC8F"/><circle cx="144" cy="126" r="8" fill="#F2CC8F"/>`;
      break;
    default:
      art = `<path d="M74 146 C74 102 96 72 122 72 C148 72 164 96 160 124 C174 134 176 164 156 176 L150 190 L132 190 L132 174 L106 174 L106 190 L88 190 L88 174 C76 168 74 156 74 146 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <ellipse cx="120" cy="144" rx="22" ry="26" fill="#F2CC8F"/>
             <circle cx="108" cy="100" r="4.5" fill="#3D322C"/><circle cx="134" cy="100" r="4.5" fill="#3D322C"/>
             <path d="M112 112 C118 120 124 120 130 112" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${dinoId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Fosil & Yumurta Keşif Öğesi SVG üreticisi (220×220).
 * @param {'spotted_egg'|'ammonite'|'fern_leaf'|'footprint'|'dino_brush'|'amber_gem'} findId
 * @param {{ uid?: string }} [options]
 */
function renderDinoFindSvg(findId = 'spotted_egg', { uid = 'p28f' } = {}) {
  const u = `${uid}_${findId}`;
  let art = '';
  switch (findId) {
    case 'spotted_egg':
      art = `<path d="M110 48 C144 48 162 96 158 134 C154 166 136 176 110 176 C84 176 66 166 62 134 C58 96 76 48 110 48 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <circle cx="94" cy="104" r="11" fill="#81B29A"/><circle cx="128" cy="126" r="13" fill="#E07A5F"/><circle cx="96" cy="146" r="9" fill="#F2CC8F"/>`;
      break;
    case 'ammonite':
      art = `<circle cx="110" cy="112" r="52" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M110 112 C110 98 128 98 128 112 C128 132 94 134 90 112 C86 82 136 74 146 112" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'fern_leaf':
      art = `<path d="M110 176 L110 56" stroke="#3D322C" stroke-width="4.4" stroke-linecap="round"/>
             <g fill="#81B29A" stroke="#3D322C" stroke-width="3.2">
               <ellipse cx="86" cy="142" rx="22" ry="10"/><ellipse cx="134" cy="142" rx="22" ry="10"/>
               <ellipse cx="88" cy="112" rx="20" ry="9"/><ellipse cx="132" cy="112" rx="20" ry="9"/>
               <ellipse cx="94" cy="84" rx="15" ry="8"/><ellipse cx="126" cy="84" rx="15" ry="8"/>
             </g>`;
      break;
    case 'footprint':
      art = `<ellipse cx="110" cy="134" rx="34" ry="30" fill="#D59A62" stroke="#3D322C" stroke-width="4"/>
             <ellipse cx="76" cy="88" rx="12" ry="20" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
             <ellipse cx="110" cy="76" rx="12" ry="22" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>
             <ellipse cx="144" cy="88" rx="12" ry="20" fill="#D59A62" stroke="#3D322C" stroke-width="3.6"/>`;
      break;
    case 'dino_brush':
      art = `<path d="M62 164 L132 94" stroke="#E07A5F" stroke-width="18" stroke-linecap="round"/>
             <path d="M62 164 L132 94" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
             <path d="M120 82 L144 106 L168 78 L148 58 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/>`;
      break;
    default:
      art = `<path d="M110 52 C146 62 162 96 154 134 C146 164 128 176 110 176 C92 176 74 164 66 134 C58 96 74 62 110 52 Z" fill="#E39B5A" stroke="#3D322C" stroke-width="4.2"/>
             <ellipse cx="96" cy="96" rx="10" ry="18" fill="#F2CC8F" opacity="0.8"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${findId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 Dinozor Besleme Öğesi SVG üreticisi (220×220).
 * @param {'leaf_bunch'|'berry_bowl'} treatId
 * @param {{ uid?: string }} [options]
 */
function renderDinoTreatSvg(treatId = 'leaf_bunch', { uid = 'p28t' } = {}) {
  const u = `${uid}_${treatId}`;
  const art =
    treatId === 'leaf_bunch'
      ? `<path d="M110 168 L110 74" stroke="#3D322C" stroke-width="4.6" stroke-linecap="round"/>
         <path d="M110 74 C146 74 156 122 110 144 C64 122 74 74 110 74 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>`
      : `<path d="M56 116 L164 116 C158 164 138 174 110 174 C82 174 62 164 56 116 Z" fill="#D59A62" stroke="#3D322C" stroke-width="4.2"/>
         <circle cx="88" cy="108" r="16" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
         <circle cx="116" cy="102" r="16" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.4"/>
         <circle cx="138" cy="110" r="15" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${treatId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Dinozor Vadisi Sahnesi SVG üreticisi (1280×720).
 * @param {'sunny_valley'|'fossil_camp'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderDinoSceneSvg(sceneId = 'sunny_valley', { uid = 'p28s' } = {}) {
  const isCamp = sceneId === 'fossil_camp';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isCamp ? '#F4D8B8' : '#BCE2F0'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <circle cx="1050" cy="128" r="54" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
    <!-- Gentle prehistoric rounded hills -->
    <path d="M0 440 C280 310 600 350 860 410 C1060 350 1180 380 1280 420 L1280 720 L0 720 Z" fill="${isCamp ? '#E3BA8A' : '#8CC0A4'}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M0 510 C420 458 860 472 1280 518 L1280 720 L0 720 Z" fill="${isCamp ? '#F2D8B3' : '#A6D1B5'}" stroke="#3D322C" stroke-width="4"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_DINO_PACK28 = {
    FRIENDLY_DINOS_6,
    DINO_FINDS_6,
    DINO_TREATS_2,
    DINO_SCENES_2,
    playDinoCheerCue,
    renderFriendlyDinoSvg,
    renderDinoFindSvg,
    renderDinoTreatSvg,
    renderDinoSceneSvg,
  };
}

})();
// ---- 29-masal-treni-ve-dunya-gezisi (storybook-train-travel.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 29: Bobo'nun Renkli Masal Treni & Ulaşım Dünyası
 * Dosya: src/assets-pack/studio-drops/29-masal-treni-ve-dunya-gezisi/storybook-train-travel.js
 *
 * - 6 Birleştirilebilir Masal Treni Vagonu (260×200 SVG — Lokomotif, Dostlar, Müzik, Bahçe, Piknik, Yıldızlı Son Vagon)
 * - 6 Gökyüzü & Deniz Gezi Aracı (240×240 SVG — Balon, Yelkenli, Bisiklet, Uçak, Scooter, Teleferik)
 * - 2 İstasyon Öğesi (220×220 SVG — Altın Bilet & İstasyon Zili)
 * - 2 adet 16:9 Taş Köprülü Demiryolu & Güneşli Liman Sahnesi (1280×720 SVG)
 */

const TRAIN_CARS_6 = Object.freeze([
  { id: 'engine', fileName: 'train-engine.svg', trName: 'Buharlı Lokomotif', enName: 'Steam Engine', color: '#E07A5F', cheerTr: 'Çuf-çuf! Masal treni istasyondan yola çıkıyor!' },
  { id: 'passenger', fileName: 'train-passenger.svg', trName: 'Dostlar Vagonu', enName: 'Friends Car', color: '#6BA3BE', cheerTr: 'Bütün dostlar pencerelerden el sallıyor!' },
  { id: 'music', fileName: 'train-music.svg', trName: 'Müzik Vagonu', enName: 'Music Car', color: '#B8A1D9', cheerTr: 'Tıkır-tıkır raylarda neşeli şarkılar çalıyor!' },
  { id: 'garden', fileName: 'train-garden.svg', trName: 'Çiçek Vagonu', enName: 'Garden Car', color: '#81B29A', cheerTr: 'Papatyalar ve mis kokulu yapraklar yolculukta!' },
  { id: 'picnic', fileName: 'train-picnic.svg', trName: 'Piknik Vagonu', enName: 'Picnic Car', color: '#F2CC8F', cheerTr: 'Yol boyunca taze meyveler ve kurabiyeler hazır!' },
  { id: 'caboose', fileName: 'train-caboose.svg', trName: 'Yıldızlı Son Vagon', enName: 'Starry Caboose', color: '#E39B5A', cheerTr: 'Fenerli son vagon tüm trene yıldız ışığı saçıyor!' },
]);

const TRAVEL_VEHICLES_6 = Object.freeze([
  { id: 'hot_air_balloon', fileName: 'travel-hot-air-balloon.svg', trName: 'Gökkuşağı Balonu', enName: 'Hot Air Balloon', soundTr: 'Fııış!', tipTr: 'Sıcak havayla pamuk bulutlara yükselir!' },
  { id: 'sailboat', fileName: 'travel-sailboat.svg', trName: 'Beyaz Yelkenli', enName: 'Sailboat', soundTr: 'Şıp-şap!', tipTr: 'Rüzgâr yelkeni doldurur, denizde süzülür!' },
  { id: 'bicycle', fileName: 'travel-bicycle.svg', trName: 'Sepetli Bisiklet', enName: 'Bicycle', soundTr: 'Zırr-zırr!', tipTr: 'Pedalları çevirince park yollarında uçar gibi gider!' },
  { id: 'wooden_plane', fileName: 'travel-wooden-plane.svg', trName: 'Masal Uçağı', enName: 'Story Plane', soundTr: 'Vııın!', tipTr: 'Pervanesi dönüp gökyüzünde neşeyle süzülür!' },
  { id: 'scooter', fileName: 'travel-scooter.svg', trName: 'Renkli Scooter', enName: 'Scooter', soundTr: 'Vuuuş!', tipTr: 'Kaskımızı takıp bahçe patikasında kayarız!' },
  { id: 'cable_car', fileName: 'travel-cable-car.svg', trName: 'Dağ Teleferiği', enName: 'Cable Car', soundTr: 'Tık-tık!', tipTr: 'Çam ağaçlarının üstünden dağ tepesine çıkar!' },
]);

const STATION_PROPS_2 = Object.freeze([
  { id: 'golden_ticket', fileName: 'prop-golden-ticket.svg', trName: 'Altın Masal Bileti', enName: 'Golden Ticket', actionTr: 'Bileti Onayla!' },
  { id: 'station_bell', fileName: 'prop-station-bell.svg', trName: 'İstasyon Zili', enName: 'Station Bell', actionTr: 'Zili Çal!' },
]);

const TRAVEL_SCENES_2 = Object.freeze([
  { id: 'bridge_meadow', fileName: 'travel-bridge-meadow.svg', trName: 'Taş Köprülü Demiryolu', enName: 'Stone Bridge Railway' },
  { id: 'harbor_station', fileName: 'travel-harbor-station.svg', trName: 'Güneşli Liman & İstasyon', enName: 'Sunny Harbor Station' },
]);

let trainAudioCtx = null;

/**
 * Tren düdüğü veya istasyon zili tınısı (Web Audio API).
 * @param {'whistle'|'bell'} [kind]
 */
function playTrainWhistleCue(kind = 'whistle') {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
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
function renderTrainCarSvg(carId = 'engine', { uid = 'p29t' } = {}) {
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
function renderTravelVehicleSvg(vehicleId = 'hot_air_balloon', { uid = 'p29v' } = {}) {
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
function renderStationPropSvg(propId = 'golden_ticket', { uid = 'p29p' } = {}) {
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
function renderTravelSceneSvg(sceneId = 'bridge_meadow', { uid = 'p29s' } = {}) {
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

})();
// ---- 30-kucuk-bilim-bahcesi-ve-hikayeler (science-garden-and-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 30: Küçük Bilim Bahçesi & 6 Yeni Hikâye (30/30 Final!)
 * Dosya: src/assets-pack/studio-drops/30-kucuk-bilim-bahcesi-ve-hikayeler/science-garden-and-tales.js
 *
 * - 4 Aşamalı Tohumdan Güneş Çiçeğine Büyüme Seti (220×220 SVG)
 * - 4 Eğlenceli Keşif & Bilim Aracı (220×220 SVG — Süzgeç, Mıknatıs, Gökkuşağı Prizması, Ahşap Terazi)
 * - 2 adet 16:9 Cam Sera & Keşif Masası Sahnesi (1280×720 SVG)
 * - 6 adet yepyeni 4-sahneli "Dinozor, Masal Treni & Bilim Bahçesi" Hikâyesi (`GRAND_DISCOVERY_TALES_6`) + 6 kapak SVG (320×220)
 */

const PLANT_STAGES_4 = Object.freeze([
  { step: 1, id: 'seed', fileName: 'plant-01-seed.svg', trName: 'Minik Tohum', enName: 'Tiny Seed', cheerTr: 'Toprağa minicik tohumumuzu sevgiyle ektik!' },
  { step: 2, id: 'sprout', fileName: 'plant-02-sprout.svg', trName: 'Yeşil Filiz', enName: 'Green Sprout', cheerTr: 'Su ve güneşle iki taze yaprak başını uzattı!' },
  { step: 3, id: 'bud', fileName: 'plant-03-bud.svg', trName: 'Tatlı Tomurcuk', enName: 'Flower Bud', cheerTr: 'Tomurcuk açılmak üzere, az kaldı!' },
  { step: 4, id: 'sunflower', fileName: 'plant-04-sunflower.svg', trName: 'Güneş Çiçeği', enName: 'Happy Sunflower', cheerTr: 'Yaşasın! Kocaman gülümseyen güneş çiçeği açtı!' },
]);

const SCIENCE_TOOLS_4 = Object.freeze([
  { id: 'watering_can', fileName: 'sci-watering-can.svg', trName: 'Bahçe Süzgeci', enName: 'Watering Can', actionTr: 'Sula!', cheerTr: 'Şıp-şıp! Toprak su içti, filiz büyümeye başladı!' },
  { id: 'magnet', fileName: 'sci-magnet.svg', trName: 'Sihirli Mıknatıs', enName: 'Magic Magnet', actionTr: 'Çek!', cheerTr: 'Tık! Mıknatıs metal yıldızları kendine çekti!' },
  { id: 'prism', fileName: 'sci-prism.svg', trName: 'Gökkuşağı Prizması', enName: 'Rainbow Prism', actionTr: 'Işık Tut!', cheerTr: 'Vay canına! Güneş ışığı prizmadan gökkuşağına bölündü!' },
  { id: 'balance_scale', fileName: 'sci-balance-scale.svg', trName: 'Ahşap Terazi', enName: 'Wooden Scale', actionTr: 'Dengele!', cheerTr: 'İki kefe tam dengede! Harika bir bilim gözlemi!' },
]);

const SCIENCE_SCENES_2 = Object.freeze([
  { id: 'glass_greenhouse', fileName: 'sci-glass-greenhouse.svg', trName: 'Güneşli Cam Sera', enName: 'Sunny Greenhouse' },
  { id: 'discovery_bench', fileName: 'sci-discovery-bench.svg', trName: 'Ahşap Keşif Masası', enName: 'Discovery Bench' },
]);

const GRAND_DISCOVERY_TALES_6 = Object.freeze([
  {
    id: 'dino_egg_surprise',
    fileName: 'cover-dino-egg-surprise.svg',
    titleTr: 'Benekli Yumurtadan Çıkan Minik Pıtır',
    titleEn: 'Baby Dino from the Spotted Egg',
    taglineTr: 'Bobo ile Pipo dinozor vadisinde kıpırdayan benekli bir yumurta buldu!',
    valueTr: 'Şefkat & Dostluk',
    stageType: 'dino_valley',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'curious_lean', age34Tr: 'Bak Pipo! Eğrelti yapraklarının arasında benekli bir yumurta var!', age34En: 'Look Pipo! A spotted egg sits among the ferns!', age57Tr: 'Bobo ve Kirpi Pipo güneşli dinozor vadisinde dolaşırken tık-tık diye sallanan kocaman bir yumurta gördü.', age57En: 'Walking in Sunny Dino Valley, Bobo and Pipo spotted a big speckled egg gently wobbling.', interactiveActionTr: 'Yumurtaya Dinle!', funnyTwistTr: 'Yumurtanın içinden "Hihihi!" diye minicik bir kıkırtı geldi!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Çıt! Kabuk açıldı ve Minik Pıtır el salladı!', age34En: 'Pop! The shell opened and Baby Dino waved hello!', age57Tr: 'Yeşil, gülümseyen Minik Pıtır yumurtadan çıkıp Bobo’nun burnuna tatlı bir öpücük kondurdu.', age57En: 'Smiling green Baby Dino popped out and gave Bobo a cheerful greeting!', interactiveActionTr: 'Merhaba De!', funnyTwistTr: 'Pıtır sevinçten zıplayıp küçük bir takla attı!' },
      { speaker: 'Bobo', boboMotion: 'warm_hug', friendMotion: 'joy_bounce', age34Tr: 'Pıtır’a taze orman meyveleri ikram ettik!', age34En: 'We shared fresh forest berries with Baby Dino!', age57Tr: 'Pıtır meyveleri yiyip güçlenince Bobo ve Pipo ile eğreltilerin arasında saklambaç oynadı.', age57En: 'After enjoying sweet berries, Baby Dino played hide-and-seek among the ferns.', interactiveActionTr: 'Meyve İkram Et!', funnyTwistTr: 'Pıtır’ın kuyruğu yaprakların arasından sallanıp yerini ele verdi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'clap_dance', friendMotion: 'warm_hug', age34Tr: 'Hoş geldin Minik Pıtır, artık en yakın dostumuzsun!', age34En: 'Welcome Baby Dino, you are our new best friend!', age57Tr: 'Vadide harika bir dost kazandık. Şimdi Pıtır’a hangi oyunu öğretelim?', age57En: 'We made a wonderful new friend. Which game shall we teach Baby Dino?', interactiveActionTr: 'Kutlama Alkışı!', funnyTwistTr: 'Uzun Boyun Bronto da gelip hep birlikte alkış tuttu!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Fosil Fırçasıyla Hazine Avı', replyTr: 'Pıtır kumlardan sarmal bir deniz fosili buldu!', replyEn: 'Baby Dino brushed away sand to find a spiral fossil!' },
      { id: 'c2', labelTr: 'Vadide Zıplama Yarışı', replyTr: 'Pıt-pıt! Herkes kahkahayla bitiş çizgisine ulaştı!', replyEn: 'Hop-hop! Everyone crossed the finish line laughing!' },
    ],
  },
  {
    id: 'dino_leaf_picnic',
    fileName: 'cover-dino-leaf-picnic.svg',
    titleTr: 'Uzun Boyun Bronto’nun Yaprak Pikniği',
    titleEn: 'Gentle Bronto’s Leaf Picnic',
    taglineTr: 'Bronto uzun boynuyla en yüksek dallardan tüm dostlara yaprak topladı!',
    valueTr: 'Yardımlaşma & Paylaşım',
    stageType: 'dino_camp',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Ağaç tepesindeki tatlı yapraklara ulaşamıyoruz!', age34En: 'We cannot reach the sweet leaves at the treetop!', age57Tr: 'Bobo ve Toto dinozor vadisinde piknik örtüsünü serdi ama en taze meyveler yüksek daldaydı.', age57En: 'Bobo and Toto laid out their picnic blanket, but the freshest treats hung high above.', interactiveActionTr: 'Bronto’yu Çağır!', funnyTwistTr: 'Uzun Boyun Bronto gülümseyerek başını bulutların arasından uzattı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Teşekkürler Bronto! Sepetimiz taze yaprakla doldu!', age34En: 'Thank you Bronto! Our basket is full of fresh leaves!', age57Tr: 'Bronto nazikçe uzanıp hem yaprakları hem de bal rengi meyveleri sepete indirdi.', age57En: 'Bronto gently reached up and filled their basket with leaves and sweet berries.', interactiveActionTr: 'Sepeti Doldur!', funnyTwistTr: 'Stego ve Tiri de pikniğe katılıp neşeli bir şarkı söyledi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Herkes paylaşarak yedi, çok lezzetli!', age34En: 'Everyone shared together, so yummy!', age57Tr: 'Büyük küçük tüm dinozorlar ve dostlar birlikte gülerken gökyüzünden Kanatlı Piter el salladı.', age57En: 'While all the dinos laughed together, Soaring Ptero waved from the sunny sky.', interactiveActionTr: 'Piter’e El Salla!', funnyTwistTr: 'Piter havada kalp şeklinde küçük bir dönüş yaptı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Birlikte olunca her zorluk kolaylaşır!', age34En: 'Together, every challenge becomes easy!', age57Tr: 'Muhteşem bir vadi pikniği oldu. Eve dönerken yanımıza hangi hatırayı alalım?', age57En: 'What a grand valley picnic! Which keepsake shall we bring home?', interactiveActionTr: 'Hatıra Seç!', funnyTwistTr: 'Bronto’nun ayak izi altın güneş ışığında parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bal Rengi Kehribar Taşı', replyTr: 'Güneş gibi parlayan sıcacık bir hatıra!', replyEn: 'A warm keepsake glowing like sunshine!' },
      { id: 'c2', labelTr: 'Eğrelti Yaprağı Çizimi', replyTr: 'Doğa defterimizin en güzel sayfası oldu!', replyEn: 'The loveliest page in our nature journal!' },
    ],
  },
  {
    id: 'train_music_express',
    fileName: 'cover-train-music-express.svg',
    titleTr: 'Çuf-Çuf! Müzikli Masal Treni Yola Çıktı',
    titleEn: 'Choo-Choo! The Musical Story Train',
    taglineTr: 'Altın bileti alan herkes rengârenk vagonlarla taş köprüden geçti!',
    valueTr: 'Birlikte Yolculuk',
    stageType: 'train_bridge',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'joy_bounce', age34Tr: 'Çın-çın! İstasyon zili çaldı, altın biletler hazır!', age34En: 'Ding-ding! Station bell rings, golden tickets ready!', age57Tr: 'Bobo makinist şapkasını taktı, Baykuş Lulu ise rengârenk altı vagonu tek tek lokomotife bağladı.', age57En: 'Bobo wore his conductor cap while Owl Lulu coupled all six colorful train cars.', interactiveActionTr: 'Düdüğü Çal!', funnyTwistTr: 'Lokomotifin bacasından kalp şeklinde bembeyaz bulut çıktı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Çuf-çuf! Çiçek ve müzik vagonu raylarda dans ediyor!', age34En: 'Choo-choo! The flower and music cars dance along!', age57Tr: 'Tren taş köprüden geçerken müzik vagonundan tatlı ksilofon notaları bütün çayırda yankılandı.', age57En: 'Crossing the stone bridge, cheerful xylophone notes floated from the music car.', interactiveActionTr: 'Köprüden Geç!', funnyTwistTr: 'Köprünün altındaki ördekler ritme uyup kanat çırptı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Piknik vagonunda sıcak kurabiye molası!', age34En: 'Warm cookie break in the picnic car!', age57Tr: 'Güneşli liman istasyonunda durduklarında Pipo ve Toto da el sallayıp yolculuğa katıldı.', age57En: 'At Sunny Harbor Station, Pipo and Toto hopped aboard waving happily.', interactiveActionTr: 'Dostları Karşıla!', funnyTwistTr: 'Yıldızlı son vagonun feneri gökkuşağı gibi parladı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Ne keyifli bir tren yolculuğu oldu!', age34En: 'What a joyful train ride!', age57Tr: 'Masal treni yeni durağa hazır. Bir sonraki vagon hangisi olsun?', age57En: 'The Story Train is ready for the next stop. Which car shall we visit?', interactiveActionTr: 'Yeni Durağa Git!', funnyTwistTr: 'İstasyon zili neşeyle iki kez çınladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Müzik Vagonunda Konser', replyTr: 'Raylar üzerinde harika bir orman konseri başladı!', replyEn: 'A joyful forest concert rolled along the tracks!' },
      { id: 'c2', labelTr: 'Çiçek Vagonunda Bahçe Gezisi', replyTr: 'Papatya kokuları eşliğinde güneşli yolculuk!', replyEn: 'A sunny ride filled with daisy breezes!' },
    ],
  },
  {
    id: 'travel_balloon_clouds',
    fileName: 'cover-travel-balloon-clouds.svg',
    titleTr: 'Gökkuşağı Balonuyla Bulutlara Merhaba',
    titleEn: 'Hello Clouds by Rainbow Balloon',
    taglineTr: 'Bobo ile Pipo sıcak hava balonuna binip kasabayı kuşbakışı izledi!',
    valueTr: 'Hayal Gücü & Cesaret',
    stageType: 'harbor',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Kirpi Pipo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Fııış! Gökkuşağı balonumuz puf diye şişti!', age34En: 'Whoosh! Our rainbow balloon puffed right up!', age57Tr: 'Bobo ve Pipo hasır sepete bindi; renkli sıcak hava balonu yavaşça limandan yükseldi.', age57En: 'Bobo and Pipo stepped into the woven basket as the colorful balloon rose gently.', interactiveActionTr: 'Balonu Yükselt!', funnyTwistTr: 'Aşağıdaki yelkenli tekne oyuncak kadar minik göründü!' },
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Bak Pipo, pamuk bulut tam yanımızda gülümsüyor!', age34En: 'Look Pipo, a fluffy cloud smiles right beside us!', age57Tr: 'Gökyüzünde süzülürken pervaneli masal uçağı ve mavi kuşlar onlara selam verdi.', age57En: 'Drifting through the breeze, the storybook plane and bluebirds waved hello.', interactiveActionTr: 'Buluta El Salla!', funnyTwistTr: 'Bulut gülümseyip sepete iki minik gökkuşağı damlası bıraktı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Yukarıdan tüm kasabamız masal haritası gibi!', age34En: 'From up here our town looks like a storybook map!', age57Tr: 'Bobo dürbünüyle hem ağaç evli parkı hem de güneşli çiftliği bulup Pipo’ya gösterdi.', age57En: 'With binoculars, Bobo spotted the treehouse park and sunny farm below.', interactiveActionTr: 'Dürbünle Bak!', funnyTwistTr: 'Çayırda bekleyen Toto kocaman bir bez sallayıp "Hoş geldiniz!" dedi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Yumuşacık iniş yaptık! Gökyüzü harikaydı!', age34En: 'Soft landing! The sky was amazing!', age57Tr: 'Büyük gökyüzü gezisi tamamlandı. Şimdi hangi araçla eve dönelim?', age57En: 'Our sky adventure is complete. Which vehicle shall we take home?', interactiveActionTr: 'Eve Dönelim!', funnyTwistTr: 'Sepetli bisikletin zili zırr-zırr diye neşeyle çaldı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Zilli Sepetli Bisiklet', replyTr: 'Zırr-zırr! Park yolundan neşeyle eve vardık!', replyEn: 'Ring-ring! Riding happily home through the park!' },
      { id: 'c2', labelTr: 'Beyaz Yelkenli Tekne', replyTr: 'Rüzgârla denizde süzülerek kıyıya ulaştık!', replyEn: 'Gliding across the water with a gentle breeze!' },
    ],
  },
  {
    id: 'sci_sunflower_seed',
    fileName: 'cover-sci-sunflower-seed.svg',
    titleTr: 'Minicik Tohumun Büyük Güneş Çiçeği',
    titleEn: 'The Tiny Seed’s Big Sunflower',
    taglineTr: 'Bobo ile Toto bir tohumu sulayıp her gün büyümesini izledi!',
    valueTr: 'Sabır & Bilim Merakı',
    stageType: 'greenhouse',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'curious_lean', age34Tr: 'Güneşli seradayız! Minik tohumu yumuşak toprağa ektik.', age34En: 'In the sunny greenhouse! We planted a tiny seed.', age57Tr: 'Bobo ve Toto cam serada saksıyı hazırlayıp tohumu bahçe süzgeciyle nazikçe suladı.', age57En: 'Inside the glass greenhouse, Bobo and Toto watered their tiny seed with care.', interactiveActionTr: 'Tohumu Sula!', funnyTwistTr: 'Su damlaları toprakta "Teşekkürler!" der gibi parladı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Bak Bobo! Topraktan yeşil bir filiz çıktı!', age34En: 'Look Bobo! A green sprout peeked from the soil!', age57Tr: 'Birkaç güneşli gün sonra iki taze yaprak uzayıp tomurcuk oluşturmaya başladı.', age57En: 'After sunny days, two fresh leaves stretched upward into a round flower bud.', interactiveActionTr: 'Güneş Işığı Ver!', funnyTwistTr: 'Filiz güneşe doğru dönüp hafifçe esnedi!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Yaşasın! Kocaman sarı Güneş Çiçeği açtı!', age34En: 'Hooray! A big golden Sunflower bloomed!', age57Tr: 'Tomurcuk altın yapraklarını açınca tüm sera güneş gibi aydınlandı; minik bir arı selam verdi.', age57En: 'Golden petals unfolded across the greenhouse and a friendly bee buzzed hello.', interactiveActionTr: 'Çiçeği Alkışla!', funnyTwistTr: 'Güneş çiçeğinin ortasında gülümseyen bir yüz belirdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Sabırla bakınca minicik tohum kocaman çiçek olur!', age34En: 'With patience and care, tiny seeds bloom big!', age57Tr: 'Harika bir bahçe bilimcisiyiz! Şimdi keşif masasında hangi deneyi yapalım?', age57En: 'We are great garden scientists! Which experiment shall we try next?', interactiveActionTr: 'Yeni Deney Seç!', funnyTwistTr: 'Keşif defterine parlak bir çiçek rozeti eklendi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ahşap Terazide Kozalak Tartalım', replyTr: 'İki kefe tam dengede, süper gözlem!', replyEn: 'Both pans balanced perfectly—super observation!' },
      { id: 'c2', labelTr: 'Yeni Bir Papatya Tohumu Ekelim', replyTr: 'Seramız rengârenk çiçeklerle doluyor!', replyEn: 'Our greenhouse is blooming with colorful flowers!' },
    ],
  },
  {
    id: 'sci_prism_rainbow',
    fileName: 'cover-sci-prism-rainbow.svg',
    titleTr: 'Prizmadan Odaya Doğan Gökkuşağı',
    titleEn: 'Rainbow from the Magic Prism',
    taglineTr: 'Güneş ışığı cam prizmadan geçince keşif masası gökkuşağına boyandı!',
    valueTr: 'Bilim & Merak Sevinci',
    stageType: 'science_bench',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Keşif masasında parlayan üçgen cam prizma var!', age34En: 'A sparkling triangle prism sits on the discovery bench!', age57Tr: 'Bobo ve Baykuş Lulu pencereden giren güneş ışığını cam prizmaya tutmaya hazırlandı.', age57En: 'Bobo and Owl Lulu held the clear glass prism right in a beam of sunshine.', interactiveActionTr: 'Prizmaya Işık Tut!', funnyTwistTr: 'Duvarda bir anda yedi renkli pırıl pırıl bir gökkuşağı belirdi!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Vay! Beyaz ışığın içinde bütün renkler saklıymış!', age34En: 'Whoa! Every rainbow color hides inside white sunlight!', age57Tr: 'Bobo prizmayı hafifçe çevirdikçe gökkuşağı masada kelebek gibi dans etmeye başladı.', age57En: 'As Bobo tilted the prism, the rainbow danced across the wooden desk like a butterfly.', interactiveActionTr: 'Gökkuşağını Dans Ettir!', funnyTwistTr: 'Mıknatıs da oyuna katılıp metal yıldızları tık-tık topladı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Bilim oyun gibi, her gün yeni bir sürpriz!', age34En: 'Science feels like a joyful game of surprises!', age57Tr: 'Bobo, Lulu, Pipo ve Toto keşif masasında hem terazi hem mıknatısla neşeli deneyler yaptı.', age57En: 'Bobo, Lulu, Pipo, and Toto tried balanced scales and magnets together with giggles.', interactiveActionTr: 'Mıknatısı Dene!', funnyTwistTr: 'Üç metal yıldız havada süzülüp mıknatısa gülümseyerek yapıştı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Merak eden çocuk dünyayı neşeyle keşfeder!', age34En: 'A curious heart discovers the world with joy!', age57Tr: '30 paketlik büyük Bobo dünyasının en parlak kâşifi sensin! Kutlamayı nasıl yapalım?', age57En: 'You are the brightest explorer in Bobo’s world! How shall we celebrate?', interactiveActionTr: 'Büyük Şenlik!', funnyTwistTr: 'Tüm dostlar gökkuşağı ışığında alkış tuttu!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Gökkuşağı Resmi Çizelim', replyTr: 'Prizmanın tüm renkleri tuvalde canlandı!', replyEn: 'Every prism color came alive on the canvas!' },
      { id: 'c2', labelTr: 'Tüm Dostlarla Büyük Alkış', replyTr: 'Yaşasın! Bobo ve dostları seni ayakta alkışladı!', replyEn: 'Hooray! Bobo and all friends cheered for you!' },
    ],
  },
]);

function getGrandDiscoveryTaleById(taleId) {
  return GRAND_DISCOVERY_TALES_6.find((t) => t.id === taleId) || GRAND_DISCOVERY_TALES_6[0];
}

let sciAudioCtx = null;

/**
 * Bilim bahçesi büyüme & deney tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
function playScienceSparkCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = __bdsSes();
  if (!Ctx) return false;
  if (!sciAudioCtx) sciAudioCtx = new Ctx();
  if (sciAudioCtx.state === 'suspended') sciAudioCtx.resume().catch(() => {});

  const now = sciAudioCtx.currentTime;
  [1, 1.25, 1.5, 2].forEach((m, idx) => {
    const osc = sciAudioCtx.createOscillator();
    const gain = sciAudioCtx.createGain();
    const st = now + idx * 0.065;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.11, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(sciAudioCtx.destination);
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
 * 4 Aşamalı Tohumdan Güneş Çiçeğine SVG üreticisi (220×220).
 * @param {'seed'|'sprout'|'bud'|'sunflower'} stageId
 * @param {{ uid?: string }} [options]
 */
function renderPlantStageSvg(stageId = 'seed', { uid = 'p30p' } = {}) {
  const u = `${uid}_${stageId}`;
  const pot = `<path d="M68 144 L152 144 L142 184 L78 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
               <rect x="62" y="132" width="96" height="16" rx="6" fill="#E39B5A" stroke="#3D322C" stroke-width="3.6"/>`;
  let plant = '';
  if (stageId === 'seed') {
    plant = `<ellipse cx="110" cy="120" rx="14" ry="18" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (stageId === 'sprout') {
    plant = `<path d="M110 132 L110 92" stroke="#5E8C75" stroke-width="6" stroke-linecap="round"/>
             <ellipse cx="92" cy="96" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <ellipse cx="128" cy="96" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>`;
  } else if (stageId === 'bud') {
    plant = `<path d="M110 132 L110 74" stroke="#5E8C75" stroke-width="6" stroke-linecap="round"/>
             <ellipse cx="90" cy="108" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <ellipse cx="130" cy="108" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <circle cx="110" cy="68" r="20" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    plant = `<path d="M110 132 L110 82" stroke="#5E8C75" stroke-width="7" stroke-linecap="round"/>
             <g fill="#F2CC8F" stroke="#3D322C" stroke-width="3">
               <circle cx="110" cy="44" r="14"/><circle cx="136" cy="56" r="14"/><circle cx="142" cy="84" r="14"/>
               <circle cx="122" cy="104" r="14"/><circle cx="98" cy="104" r="14"/><circle cx="78" cy="84" r="14"/><circle cx="84" cy="56" r="14"/>
             </g>
             <circle cx="110" cy="76" r="24" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.8"/>
             <circle cx="102" cy="74" r="3.4" fill="#FFFDF7"/><circle cx="118" cy="74" r="3.4" fill="#FFFDF7"/>
             <path d="M104 84 C108 88 112 88 116 84" fill="none" stroke="#FFFDF7" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="plant_${stageId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${plant}
    ${pot}
  </g>
</svg>`;
}

/**
 * 4 Keşif & Bilim Aracı SVG üreticisi (220×220).
 * @param {'watering_can'|'magnet'|'prism'|'balance_scale'} toolId
 * @param {{ uid?: string }} [options]
 */
function renderScienceToolSvg(toolId = 'watering_can', { uid = 'p30t' } = {}) {
  const u = `${uid}_${toolId}`;
  let art = '';
  if (toolId === 'watering_can') {
    art = `<path d="M138 112 L176 86 L186 96 L146 130 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
           <rect x="64" y="96" width="84" height="68" rx="16" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M64 106 C40 106 40 152 64 152" fill="none" stroke="#3D322C" stroke-width="5"/>`;
  } else if (toolId === 'magnet') {
    art = `<path d="M68 68 L68 124 C68 168 152 168 152 124 L152 68 L130 68 L130 124 C130 146 90 146 90 124 L90 68 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <rect x="68" y="68" width="22" height="22" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
           <rect x="130" y="68" width="22" height="22" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>`;
  } else if (toolId === 'prism') {
    art = `<path d="M110 52 L166 156 L54 156 Z" fill="#EBF7FC" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M138 106 L186 94 M144 118 L188 114 M150 130 L186 136" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>
           <path d="M144 118 L188 114" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round"/>
           <path d="M150 130 L186 136" stroke="#6BA3BE" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    art = `<path d="M110 64 L110 166 M78 166 L142 166 M58 84 L162 84" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
           <path d="M46 128 C46 144 82 144 82 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
           <path d="M138 128 C138 144 174 144 174 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
           <path d="M64 84 L64 128 M156 84 L156 128" stroke="#3D322C" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Bilim Bahçesi & Sera Sahnesi SVG üreticisi (1280×720).
 * @param {'glass_greenhouse'|'discovery_bench'} sceneId
 * @param {{ uid?: string }} [options]
 */
function renderScienceSceneSvg(sceneId = 'glass_greenhouse', { uid = 'p30s' } = {}) {
  const isBench = sceneId === 'discovery_bench';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isBench ? '#FFF4E0' : '#D9F1F8'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_bg)"/>
    ${
      isBench
        ? '<rect x="110" y="454" width="1060" height="210" rx="28" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.6"/>'
        : '<path d="M120 480 L120 240 C120 110 1160 110 1160 240 L1160 480 Z" fill="#FFFDF7" opacity="0.65" stroke="#6BA3BE" stroke-width="6"/><path d="M0 480 L1280 480 L1280 720 L0 720 Z" fill="#A6D1B5" stroke="#3D322C" stroke-width="4.4"/>'
    }
  </g>
</svg>`;
}

/**
 * 6 Yeni Bilim/Dino/Tren Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
function renderGrandDiscoveryCoverSvg(taleId, { uid = 'p30c' } = {}) {
  const tale = getGrandDiscoveryTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    dino_valley: { bg: '#E7F5EC', band: '#81B29A', star: '#F2CC8F' },
    dino_camp: { bg: '#FFF2E0', band: '#E39B5A', star: '#81B29A' },
    train_bridge: { bg: '#FDECE8', band: '#E07A5F', star: '#F2CC8F' },
    harbor: { bg: '#EBF7FC', band: '#6BA3BE', star: '#E07A5F' },
    greenhouse: { bg: '#EEF7EE', band: '#81B29A', star: '#F2CC8F' },
    science_bench: { bg: '#F0EBF8', band: '#B8A1D9', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.greenhouse;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${c.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${c.band}" opacity="0.3"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${c.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SCIENCE_PACK30 = {
    PLANT_STAGES_4,
    SCIENCE_TOOLS_4,
    SCIENCE_SCENES_2,
    GRAND_DISCOVERY_TALES_6,
    getGrandDiscoveryTaleById,
    playScienceSparkCue,
    renderPlantStageSvg,
    renderScienceToolSvg,
    renderScienceSceneSvg,
    renderGrandDiscoveryCoverSvg,
  };
}

})();
// ---- 31-kis-harikalar-diyari (winter-wonderland.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 31 — Bobo'nun Kış Harikalar Diyarı & Kardan Adam Atölyesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function softFace(cx, cy, r = 4, smileW = 14) {
  return `
    <circle cx="${cx - smileW}" cy="${cy - 4}" r="${r}" fill="${C}"/>
    <circle cx="${cx - smileW + 1.4}" cy="${cy - 5.4}" r="${r * 0.35}" fill="#FFFDF8"/>
    <circle cx="${cx + smileW}" cy="${cy - 4}" r="${r}" fill="${C}"/>
    <circle cx="${cx + smileW + 1.4}" cy="${cy - 5.4}" r="${r * 0.35}" fill="#FFFDF8"/>
    <ellipse cx="${cx - smileW - 7}" cy="${cy + 5}" rx="7" ry="4" fill="#F4A5AE" opacity="0.55"/>
    <ellipse cx="${cx + smileW + 7}" cy="${cy + 5}" rx="7" ry="4" fill="#F4A5AE" opacity="0.55"/>
    <path d="M ${cx - 8} ${cy + 5} Q ${cx} ${cy + 14} ${cx + 8} ${cy + 5}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
const SNOWMAN_PARTS_6 = [
  {
    id: 'carrot_scarf',
    tr: 'Havuç Burun & Atkı',
    en: 'Carrot Nose & Scarf',
    slot: 'neck',
    cheerTr: 'Havuç burun takıldı, sıcacık kırmızı atkı sarıldı!',
    accent: '#E86F5C',
    noteFreq: 523.25,
  },
  {
    id: 'cozy_beanie',
    tr: 'Ponponlu Mavi Bere',
    en: 'Pom-Pom Beanie',
    slot: 'head',
    cheerTr: 'Yumuşacık ponponlu bere kulakları sıcacık tutuyor!',
    accent: '#6FA9DC',
    noteFreq: 587.33,
  },
  {
    id: 'star_tophat',
    tr: 'Yıldızlı Silindir Şapka',
    en: 'Starry Top Hat',
    slot: 'head',
    cheerTr: 'Masal şapkasıyla kardan adamımız tam bir beyefendi oldu!',
    accent: '#59688A',
    noteFreq: 659.25,
  },
  {
    id: 'twig_mittens',
    tr: 'Dal Kollar & Eldivenler',
    en: 'Twig Arms & Mittens',
    slot: 'arms',
    cheerTr: 'El sallayan neşeli dal kollar ve yün eldivenler hazır!',
    accent: '#E99B58',
    noteFreq: 698.46,
  },
  {
    id: 'heart_sweater',
    tr: 'Kalpli Yün Süveter',
    en: 'Heart Wool Sweater',
    slot: 'body',
    cheerTr: 'Örgü kalpli kazak kardan adama çok yakıştı!',
    accent: '#E48BA4',
    noteFreq: 783.99,
  },
  {
    id: 'star_buttons',
    tr: 'Yıldız Düğmeler & Fener',
    en: 'Star Buttons & Lantern',
    slot: 'body',
    cheerTr: 'Altın yıldız düğmeler kar altında ışıl ışıl parlıyor!',
    accent: '#F5C451',
    noteFreq: 880.0,
  },
];

/** @type {const} */
const WINTER_FRIENDS_6 = [
  {
    id: 'baby_penguin',
    tr: 'Yavru Penguen Pingu',
    en: 'Baby Penguin',
    soundTr: 'Paytak paytak kayıyorum, merhaba!',
    accent: '#6389B5',
    noteFreq: 523.25,
  },
  {
    id: 'snowy_owl',
    tr: 'Pofuduk Kar Baykuşu',
    en: 'Snowy Owl',
    soundTr: 'Hu-huu! Kar taneleri dans ediyor!',
    accent: '#B4C8DC',
    noteFreq: 587.33,
  },
  {
    id: 'red_sled',
    tr: 'Kırmızı Ahşap Kızak',
    en: 'Red Wooden Sled',
    soundTr: 'Vııııjjj! Tepeden aşağı neşeyle kayalım!',
    accent: '#E06B5E',
    noteFreq: 659.25,
  },
  {
    id: 'hot_cocoa',
    tr: 'Marşmelovlu Sıcak Kakao',
    en: 'Hot Cocoa Mug',
    soundTr: 'Mmm! Tarçınlı sıcak kakao ellerimizi ısıtıyor!',
    accent: '#B37A55',
    noteFreq: 698.46,
  },
  {
    id: 'snow_globe',
    tr: 'Sihirli Kar Küresi',
    en: 'Magic Snow Globe',
    soundTr: 'Salla bakalım! Minik çam ağacına kar yağıyor!',
    accent: '#78B7D8',
    noteFreq: 783.99,
  },
  {
    id: 'ice_skates',
    tr: 'Kurdeleli Buz Pateni',
    en: 'Ribbon Ice Skates',
    soundTr: 'Sııızz! Buz üstünde yıldız gibi dönüyoruz!',
    accent: '#86BFE0',
    noteFreq: 880.0,
  },
];

/** @type {const} */
const WINTER_TREATS_2 = [
  {
    id: 'crystal_snowflake',
    tr: 'Kristal Kar Tanesi',
    en: 'Crystal Snowflake',
    cheerTr: 'Her kar tanesi tıpkı senin gibi eşsiz ve harika!',
    accent: '#7CC0E6',
  },
  {
    id: 'star_cookie',
    tr: 'Tarçınlı Yıldız Kurabiye',
    en: 'Cinnamon Star Cookie',
    cheerTr: 'Fırından yeni çıkmış sıcacık yıldız kurabiye!',
    accent: '#D89A5B',
  },
];

/** @type {const} */
const WINTER_SCENES_2 = [
  {
    id: 'snowy_cabin_meadow',
    tr: 'Sıcacık Kulübe & Kar Çayırı',
    en: 'Cozy Cabin Snow Meadow',
    mood: 'day',
    descTr: 'Bacasından kalp şeklinde duman tüten ahşap kulübenin önünde kardan adam yapma zamanı.',
  },
  {
    id: 'aurora_ice_rink',
    tr: 'Kuzey Işıkları Buz Pisti',
    en: 'Aurora Glow Ice Rink',
    mood: 'twilight',
    descTr: 'Gökyüzünde pastel yeşil ve mor ışıklar dans ederken buz üstünde keyifli bir akşam.',
  },
];

/**
 * Web Audio ile kristal kış çanı / kızak zili tınısı çalar.
 * @param {number} [freq=659.25]
 */
function playWinterBellCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [1, 1.5, 2].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult, now + idx * 0.06);
      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.09 / (idx + 1), now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.45);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'carrot_scarf'|'cozy_beanie'|'star_tophat'|'twig_mittens'|'heart_sweater'|'star_buttons'} partId
 * @param {string} [uid='p31_sp']
 */
function renderSnowmanPartSvg(partId, uid = 'p31_sp') {
  const id = `${uid}_${partId}`;
  let art = '';

  if (partId === 'carrot_scarf') {
    art = `
      <ellipse cx="200" cy="332" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- Kırmızı örgü atkı -->
      <path d="M 92 198 C 115 170 285 170 308 198 C 322 216 312 248 286 254 C 242 264 158 264 114 254 C 88 248 78 216 92 198 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 135 186 L 142 256 M 185 182 L 188 260 M 235 184 L 232 258 M 275 190 L 270 254" stroke="#FFF4E6" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
      <path d="M 244 238 L 278 242 L 296 318 C 282 326 258 326 244 316 Z" fill="#D95B4A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 250 318 L 246 334 M 264 322 L 263 338 M 278 322 L 280 338 M 290 318 L 294 334" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Gülümseyen havuç burun -->
      <path d="M 118 124 C 118 104 142 94 166 102 L 284 126 C 296 129 296 141 284 144 L 166 164 C 142 172 118 160 118 140 Z" fill="#F2944B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 178 112 Q 174 134 178 154 M 214 118 Q 210 134 214 149 M 248 124 Q 246 134 248 144" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>
      <path d="M 122 124 C 102 114 96 100 108 94 C 116 90 124 106 126 116 C 110 106 94 114 98 126 C 102 134 116 132 122 130" fill="#7DB57E" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="148" cy="126" r="4" fill="${C}"/>
      <circle cx="164" cy="128" r="4" fill="${C}"/>
      <path d="M 148 140 Q 156 148 164 140" fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (partId === 'cozy_beanie') {
    art = `
      <ellipse cx="200" cy="326" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <circle cx="200" cy="96" r="30" fill="#FFF8EE" stroke="${C}" stroke-width="5"/>
      <path d="M 184 86 Q 198 78 214 88 M 182 104 Q 200 112 218 102" fill="none" stroke="#C5D5E4" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 94 252 C 94 146 144 110 200 110 C 256 110 306 146 306 252 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 110 198 Q 140 180 170 198 T 230 198 T 290 198" fill="none" stroke="#FFF8EE" stroke-width="7" stroke-linecap="round"/>
      <circle cx="140" cy="158" r="7" fill="#F8D16C"/>
      <circle cx="200" cy="146" r="8" fill="#F8D16C"/>
      <circle cx="260" cy="158" r="7" fill="#F8D16C"/>
      <rect x="78" y="236" width="244" height="58" rx="26" fill="#E9F2FA" stroke="${C}" stroke-width="5"/>
      <path d="M 118 242 L 118 288 M 158 242 L 158 288 M 200 242 L 200 288 M 242 242 L 242 288 M 282 242 L 282 288" stroke="#9BBCD9" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else if (partId === 'star_tophat') {
    art = `
      <ellipse cx="200" cy="322" rx="128" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <path d="M 118 264 L 132 102 C 134 86 266 86 268 102 L 282 264 Z" fill="#59688A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 121 224 L 279 224 L 282 262 L 118 262 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="200" cy="272" rx="134" ry="28" fill="#4B5978" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="264" rx="84" ry="12" fill="#59688A"/>
      <path d="M 200 132 L 210 154 L 234 157 L 216 173 L 221 196 L 200 184 L 179 196 L 184 173 L 166 157 L 190 154 Z" fill="#F7CE68" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="134" r="6" fill="#FFF4C2"/>
      <circle cx="248" cy="144" r="5" fill="#FFF4C2"/>
    `;
  } else if (partId === 'twig_mittens') {
    art = `
      <ellipse cx="200" cy="330" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- Sol dal kol & turuncu eldiven -->
      <path d="M 62 244 L 154 202" stroke="#8A6146" stroke-width="14" stroke-linecap="round"/>
      <path d="M 62 244 L 154 202" stroke="${C}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M 136 174 C 136 146 174 144 182 172 L 186 210 C 188 228 160 238 144 228 C 128 218 126 196 136 174 Z" fill="#E99B58" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 122 184 C 110 176 116 160 132 168 L 144 180" fill="#E99B58" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="132" y="214" width="54" height="22" rx="10" fill="#FFF6E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Sağ dal kol & yeşil eldiven -->
      <path d="M 338 244 L 246 202" stroke="#8A6146" stroke-width="14" stroke-linecap="round"/>
      <path d="M 264 174 C 264 146 226 144 218 172 L 214 210 C 212 228 240 238 256 228 C 272 218 274 196 264 174 Z" fill="#7AB88A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 278 184 C 290 176 284 160 268 168 L 256 180" fill="#7AB88A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="214" y="214" width="54" height="22" rx="10" fill="#FFF6E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Minik kar tanesi süsü -->
      <circle cx="158" cy="186" r="6" fill="#FFF8EE"/>
      <circle cx="242" cy="186" r="6" fill="#FFF8EE"/>
    `;
  } else if (partId === 'heart_sweater') {
    art = `
      <ellipse cx="200" cy="332" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <path d="M 134 114 L 266 114 L 322 178 L 290 210 L 266 186 L 266 300 C 266 312 134 312 134 300 L 134 186 L 110 210 L 78 178 Z" fill="#E48BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="148" y="102" width="104" height="28" rx="14" fill="#FFF5E8" stroke="${C}" stroke-width="4.5"/>
      <rect x="134" y="280" width="132" height="26" rx="10" fill="#FFF5E8" stroke="${C}" stroke-width="4.5"/>
      <!-- Büyük pastel krem kalp -->
      <path d="M 200 248 C 166 224 154 202 162 184 C 170 168 190 170 200 184 C 210 170 230 168 238 184 C 246 202 234 224 200 248 Z" fill="#FFF5E8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="164" cy="152" r="5" fill="#F8D16C"/>
      <circle cx="236" cy="152" r="5" fill="#F8D16C"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="334" rx="115" ry="20" fill="#DDEAF4" opacity="0.7"/>
      <!-- 3 Altın Yıldız Düğme -->
      <g>
        <path d="M 134 110 L 144 132 L 168 135 L 150 151 L 155 174 L 134 162 L 113 174 L 118 151 L 100 135 L 124 132 Z" fill="#F5C451" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 134 190 L 144 212 L 168 215 L 150 231 L 155 254 L 134 242 L 113 254 L 118 231 L 100 215 L 124 212 Z" fill="#F5C451" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="134" cy="144" r="3" fill="${C}"/>
        <circle cx="134" cy="224" r="3" fill="${C}"/>
      </g>
      <!-- Sıcacık Kış Feneri -->
      <path d="M 232 128 C 232 102 288 102 288 128" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <path d="M 218 152 L 302 152 L 288 128 L 232 128 Z" fill="#59688A" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="224" y="152" width="72" height="106" rx="14" fill="#FFF0B8" stroke="${C}" stroke-width="5"/>
      <ellipse cx="260" cy="204" rx="22" ry="30" fill="#FAD266" opacity="0.85"/>
      <path d="M 260 182 C 270 198 270 214 260 222 C 250 214 250 198 260 182 Z" fill="#F2944B" stroke="${C}" stroke-width="3.5"/>
      <rect x="216" y="258" width="88" height="22" rx="10" fill="#59688A" stroke="${C}" stroke-width="5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${partId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'baby_penguin'|'snowy_owl'|'red_sled'|'hot_cocoa'|'snow_globe'|'ice_skates'} friendId
 * @param {string} [uid='p31_wf']
 */
function renderWinterFriendSvg(friendId, uid = 'p31_wf') {
  const id = `${uid}_${friendId}`;
  let art = '';

  if (friendId === 'baby_penguin') {
    art = `
      <ellipse cx="200" cy="340" rx="95" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Ayaklar -->
      <ellipse cx="166" cy="328" rx="26" ry="14" fill="#F2A44F" stroke="${C}" stroke-width="5"/>
      <ellipse cx="234" cy="328" rx="26" ry="14" fill="#F2A44F" stroke="${C}" stroke-width="5"/>
      <!-- Kanatlar -->
      <path d="M 118 202 C 80 214 78 266 112 276 C 126 280 132 252 132 224 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 282 202 C 320 214 322 266 288 276 C 274 280 268 252 268 224 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Gövde -->
      <path d="M 118 238 C 118 136 146 92 200 92 C 254 92 282 136 282 238 C 282 308 252 330 200 330 C 148 330 118 308 118 238 Z" fill="#5B7DA6" stroke="${C}" stroke-width="5"/>
      <!-- Krem göbek -->
      <path d="M 142 238 C 142 184 166 154 200 154 C 234 154 258 184 258 238 C 258 292 234 316 200 316 C 166 316 142 292 142 238 Z" fill="#FFFDF7" stroke="${C}" stroke-width="4"/>
      <!-- Kırmızı atkı -->
      <path d="M 134 188 Q 200 208 266 188 L 262 212 Q 200 232 138 212 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 224 208 L 248 208 L 256 254 L 230 250 Z" fill="#D95B4A" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Yüz & Gaga -->
      <circle cx="174" cy="144" r="6" fill="${C}"/>
      <circle cx="176" cy="142" r="2.2" fill="#FFFDF8"/>
      <circle cx="226" cy="144" r="6" fill="${C}"/>
      <circle cx="228" cy="142" r="2.2" fill="#FFFDF8"/>
      <ellipse cx="156" cy="158" rx="9" ry="5" fill="#F4A5AE" opacity="0.6"/>
      <ellipse cx="244" cy="158" rx="9" ry="5" fill="#F4A5AE" opacity="0.6"/>
      <path d="M 186 156 Q 200 148 214 156 Q 200 176 186 156 Z" fill="#F2A44F" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (friendId === 'snowy_owl') {
    art = `
      <ellipse cx="200" cy="340" rx="95" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Dal -->
      <path d="M 88 318 Q 200 304 312 320" fill="none" stroke="#8C6449" stroke-width="14" stroke-linecap="round"/>
      <path d="M 88 318 Q 200 304 312 320" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Gövde -->
      <path d="M 116 214 C 116 122 150 90 200 90 C 250 90 284 122 284 214 C 284 282 250 314 200 314 C 150 314 116 282 116 214 Z" fill="#F5F8FC" stroke="${C}" stroke-width="5"/>
      <!-- Kulak tüyleri -->
      <path d="M 136 118 L 122 84 L 164 102 Z" fill="#E3EDF6" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 264 118 L 278 84 L 236 102 Z" fill="#E3EDF6" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Kanatlar & benekler -->
      <path d="M 116 206 C 96 226 98 268 130 280 C 138 258 136 226 116 206 Z" fill="#DCE8F4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 284 206 C 304 226 302 268 270 280 C 262 258 264 226 284 206 Z" fill="#DCE8F4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 164 236 Q 174 246 184 236 M 216 236 Q 226 246 236 236 M 188 264 Q 200 274 212 264" fill="none" stroke="#9DB4CA" stroke-width="4" stroke-linecap="round"/>
      <!-- Göz halkaları -->
      <circle cx="172" cy="156" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="228" cy="156" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="174" cy="156" r="8" fill="${C}"/>
      <circle cx="177" cy="153" r="3" fill="#FFFDF8"/>
      <circle cx="226" cy="156" r="8" fill="${C}"/>
      <circle cx="229" cy="153" r="3" fill="#FFFDF8"/>
      <path d="M 192 168 L 208 168 L 200 184 Z" fill="#F2B450" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Pençeler -->
      <path d="M 176 308 L 170 322 M 184 310 L 184 324 M 216 310 L 216 324 M 224 308 L 230 322" stroke="#E8A14B" stroke-width="6" stroke-linecap="round"/>
    `;
  } else if (friendId === 'red_sled') {
    art = `
      <ellipse cx="200" cy="316" rx="142" ry="20" fill="#D5E6F3" opacity="0.8"/>
      <!-- Kızak ayakları -->
      <path d="M 74 246 C 54 246 48 278 72 292 L 328 292 C 344 292 346 276 332 274" fill="none" stroke="#B6C6D6" stroke-width="11" stroke-linecap="round"/>
      <path d="M 74 246 C 54 246 48 278 72 292 L 328 292 C 344 292 346 276 332 274" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Destekler -->
      <path d="M 122 246 L 122 288 M 200 246 L 200 288 M 280 246 L 280 288" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Kırmızı gövde -->
      <path d="M 88 214 L 314 214 C 330 214 334 246 314 246 L 88 246 C 72 246 72 214 88 214 Z" fill="#E06B5E" stroke="${C}" stroke-width="5"/>
      <path d="M 244 214 C 244 164 294 146 318 164 L 306 214 Z" fill="#F2944B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Altın yıldız & şerit -->
      <line x1="102" y1="230" x2="296" y2="230" stroke="#F8D16C" stroke-width="5" stroke-linecap="round"/>
      <!-- Çekme ipi -->
      <path d="M 64 246 Q 94 192 128 214" fill="none" stroke="#C89B62" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else if (friendId === 'hot_cocoa') {
    art = `
      <ellipse cx="200" cy="336" rx="108" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Buhar -->
      <path d="M 164 114 Q 152 94 166 78 T 164 50" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <path d="M 204 106 Q 192 86 206 70 T 204 42" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <path d="M 244 116 Q 232 98 246 82" fill="none" stroke="#A6C4DC" stroke-width="5" stroke-linecap="round"/>
      <!-- Kulp -->
      <path d="M 278 184 C 332 184 332 276 278 276" fill="none" stroke="#E86F5C" stroke-width="18" stroke-linecap="round"/>
      <path d="M 278 184 C 332 184 332 276 278 276" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <!-- Kupa -->
      <path d="M 114 164 L 286 164 L 274 304 C 272 322 128 322 126 304 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kakao & Marşmelovlar -->
      <ellipse cx="200" cy="164" rx="86" ry="22" fill="#8D5A3C" stroke="${C}" stroke-width="5"/>
      <rect x="150" y="140" width="28" height="24" rx="9" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <rect x="188" y="132" width="30" height="26" rx="9" fill="#FFF2F6" stroke="${C}" stroke-width="4"/>
      <rect x="226" y="142" width="26" height="22" rx="8" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <!-- Kupa üstü gülen yüz -->
      ${softFace(200, 246, 5, 18)}
    `;
  } else if (friendId === 'snow_globe') {
    art = `
      <ellipse cx="200" cy="346" rx="112" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Küre camı -->
      <circle cx="200" cy="184" r="114" fill="#D9F0FC" stroke="${C}" stroke-width="5"/>
      <!-- İçindeki çam & kar tepesi -->
      <path d="M 102 238 Q 200 206 298 238 C 276 278 240 294 200 294 C 160 294 124 278 102 238 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 200 112 L 240 168 L 222 168 L 252 214 L 148 214 L 178 168 L 160 168 Z" fill="#6AA87B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="190" y="214" width="20" height="22" rx="4" fill="#8C6143" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="108" r="9" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
      <!-- Uçuşan kar taneleri -->
      <circle cx="140" cy="144" r="6" fill="#FFFDF8"/>
      <circle cx="256" cy="140" r="7" fill="#FFFDF8"/>
      <circle cx="126" cy="192" r="5" fill="#FFFDF8"/>
      <circle cx="268" cy="186" r="6" fill="#FFFDF8"/>
      <circle cx="168" cy="116" r="5" fill="#FFFDF8"/>
      <path d="M 122 132 A 86 86 0 0 1 166 98" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
      <!-- Ahşap taban -->
      <path d="M 116 280 L 284 280 L 298 332 C 298 340 102 340 102 332 Z" fill="#B67C52" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="156" y="298" width="88" height="20" rx="8" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="120" ry="18" fill="#D5E6F3" opacity="0.8"/>
      <!-- Bıçak -->
      <path d="M 96 312 L 294 312 C 314 312 324 294 314 282" fill="none" stroke="#B6C8D8" stroke-width="10" stroke-linecap="round"/>
      <path d="M 96 312 L 294 312 C 314 312 324 294 314 282" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <line x1="138" y1="274" x2="138" y2="310" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <line x1="252" y1="274" x2="252" y2="310" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Paten botu -->
      <path d="M 112 114 L 194 114 L 204 202 C 234 202 292 214 294 252 C 296 270 282 278 260 278 L 116 278 C 102 278 98 264 102 246 Z" fill="#86BFE0" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Beyaz kürk yaka -->
      <rect x="102" y="96" width="102" height="30" rx="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <!-- Bağcıklar & pembe kurdele -->
      <path d="M 190 144 L 210 144 M 194 166 L 214 166 M 198 188 L 218 188" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
      <path d="M 206 138 C 228 120 248 134 224 150 C 246 154 236 174 208 152 Z" fill="#F094AA" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="152" cy="236" r="12" fill="#FFFDF8" opacity="0.65"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${friendId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'crystal_snowflake'|'star_cookie'} treatId
 * @param {string} [uid='p31_wt']
 */
function renderWinterTreatSvg(treatId, uid = 'p31_wt') {
  const id = `${uid}_${treatId}`;
  const art =
    treatId === 'crystal_snowflake'
      ? `
      <circle cx="200" cy="200" r="134" fill="#E6F4FC" opacity="0.65"/>
      <g stroke="${C}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M 200 72 L 200 328 M 88 136 L 312 264 M 312 136 L 88 264" stroke="#7CC0E6" stroke-width="14"/>
        <path d="M 200 72 L 200 328 M 88 136 L 312 264 M 312 136 L 88 264" stroke="${C}" stroke-width="4"/>
        <path d="M 176 108 L 200 132 L 224 108 M 176 292 L 200 268 L 224 292" fill="none" stroke="#7CC0E6" stroke-width="10"/>
        <path d="M 176 108 L 200 132 L 224 108 M 176 292 L 200 268 L 224 292" fill="none" stroke="${C}" stroke-width="3.5"/>
      </g>
      <circle cx="200" cy="200" r="44" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 202, 4.2, 13)}
    `
      : `
      <ellipse cx="200" cy="328" rx="112" ry="18" fill="#EADCCF" opacity="0.75"/>
      <path d="M 200 76 L 236 150 L 318 162 L 258 218 L 272 298 L 200 260 L 128 298 L 142 218 L 82 162 L 164 150 Z" fill="#D89A5B" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 200 98 L 228 156 L 292 166 L 244 210 L 256 274 L 200 244 L 144 274 L 156 210 L 108 166 L 172 156 Z" fill="none" stroke="#FFF7EB" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
      <circle cx="200" cy="136" r="6" fill="#E86F5C"/>
      <circle cx="146" cy="182" r="6" fill="#7AB88A"/>
      <circle cx="254" cy="182" r="6" fill="#6FA9DC"/>
      ${softFace(200, 206, 4.5, 14)}
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${treatId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'snowy_cabin_meadow'|'aurora_ice_rink'} sceneId
 * @param {string} [uid='p31_sc']
 */
function renderWinterSceneSvg(sceneId, uid = 'p31_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'snowy_cabin_meadow') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Sıcacık Kulübe ve Kar Çayırı">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CBE4F7"/>
          <stop offset="65%" stop-color="#EBF5FC"/>
          <stop offset="100%" stop-color="#FFF7EA"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <!-- Yumuşak kış güneşi -->
        <circle cx="206" cy="136" r="56" fill="#FCE29C" stroke="${C}" stroke-width="4"/>
        <!-- Uzak karlı tepeler -->
        <path d="M 0 440 Q 260 310 560 410 T 1280 390 L 1280 720 L 0 720 Z" fill="#DFEEF8" stroke="${C}" stroke-width="4"/>
        <path d="M 0 510 Q 340 430 720 500 T 1280 480 L 1280 720 L 0 720 Z" fill="#F9FCFF" stroke="${C}" stroke-width="4.5"/>
        <!-- Çam ağaçları -->
        <g stroke="${C}" stroke-width="4.5" stroke-linejoin="round">
          <path d="M 164 260 L 228 380 L 198 380 L 246 468 L 82 468 L 130 380 L 100 380 Z" fill="#6CA57D"/>
          <path d="M 164 260 L 196 318 Q 164 334 132 318 Z" fill="#FFFDF8"/>
          <path d="M 1110 270 L 1168 386 L 1142 386 L 1184 468 L 1036 468 L 1078 386 L 1052 386 Z" fill="#6CA57D"/>
          <path d="M 1110 270 L 1138 326 Q 1110 340 1082 326 Z" fill="#FFFDF8"/>
        </g>
        <!-- Sıcacık ahşap kulübe -->
        <rect x="780" y="348" width="220" height="156" rx="12" fill="#C98E63" stroke="${C}" stroke-width="5"/>
        <rect x="936" y="254" width="34" height="72" rx="6" fill="#B56553" stroke="${C}" stroke-width="4.5"/>
        <!-- Kalp duman -->
        <circle cx="956" cy="222" r="16" fill="#FFFDF8" opacity="0.85"/>
        <circle cx="976" cy="192" r="22" fill="#FFFDF8" opacity="0.75"/>
        <path d="M 746 364 L 890 256 L 1034 364 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M 754 364 Q 890 276 1026 364" fill="none" stroke="#FFFDF8" stroke-width="14" stroke-linecap="round"/>
        <!-- Işıklı pencere & kapı -->
        <rect x="810" y="388" width="64" height="58" rx="10" fill="#FFE69A" stroke="${C}" stroke-width="4.5"/>
        <line x1="842" y1="388" x2="842" y2="446" stroke="${C}" stroke-width="3.5"/>
        <line x1="810" y1="417" x2="874" y2="417" stroke="${C}" stroke-width="3.5"/>
        <path d="M 902 504 L 902 406 C 902 386 966 386 966 406 L 966 504 Z" fill="#8C593B" stroke="${C}" stroke-width="4.5"/>
        <circle cx="950" cy="456" r="5" fill="#F8D16C"/>
        <!-- Kardan adam sahne yuvası -->
        <ellipse cx="480" cy="596" rx="150" ry="30" fill="#E3F0FA" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
        <!-- Uçuşan kar taneleri -->
        <circle cx="340" cy="160" r="7" fill="#FFFDF8"/>
        <circle cx="540" cy="120" r="6" fill="#FFFDF8"/>
        <circle cx="690" cy="200" r="8" fill="#FFFDF8"/>
        <circle cx="1040" cy="148" r="7" fill="#FFFDF8"/>
        <circle cx="430" cy="250" r="5" fill="#FFFDF8"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kuzey Işıkları Buz Pisti">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2D3D63"/>
        <stop offset="55%" stop-color="#4A6491"/>
        <stop offset="100%" stop-color="#87AED0"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_night)"/>
      <!-- Pastel Kuzey Işıkları kurdeleleri -->
      <path d="M 0 190 Q 260 90 540 170 T 1280 120 L 1280 230 Q 940 270 620 220 T 0 260 Z" fill="#8CE2C4" opacity="0.34"/>
      <path d="M 80 140 Q 420 50 760 150 T 1280 90 L 1280 180 Q 860 220 500 170 T 80 210 Z" fill="#C9A8F0" opacity="0.28"/>
      <!-- Yıldızlar & Hilal -->
      <path d="M 1060 96 A 42 42 0 1 0 1114 148 A 34 34 0 1 1 1060 96 Z" fill="#FCE7A2" stroke="${C}" stroke-width="3.5"/>
      <circle cx="210" cy="96" r="5" fill="#FFF8D8"/>
      <circle cx="380" cy="74" r="4" fill="#FFF8D8"/>
      <circle cx="660" cy="88" r="5" fill="#FFF8D8"/>
      <circle cx="880" cy="110" r="4" fill="#FFF8D8"/>
      <!-- Karlı kıyılar & parlayan buz pisti -->
      <path d="M 0 430 Q 320 370 640 420 T 1280 400 L 1280 720 L 0 720 Z" fill="#E9F4FC" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="566" rx="460" ry="110" fill="#BDE3F7" stroke="${C}" stroke-width="5"/>
      <ellipse cx="640" cy="558" rx="390" ry="82" fill="#D7F0FC" opacity="0.8"/>
      <!-- Sıcak ışık dizisi direkleri -->
      <line x1="164" y1="340" x2="164" y2="510" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <line x1="1116" y1="340" x2="1116" y2="510" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <path d="M 164 356 Q 640 426 1116 356" fill="none" stroke="${C}" stroke-width="3.5"/>
      <circle cx="310" cy="382" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="480" cy="396" r="10" fill="#F4A5AE" stroke="${C}" stroke-width="3"/>
      <circle cx="640" cy="402" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="800" cy="396" r="10" fill="#8CE2C4" stroke="${C}" stroke-width="3"/>
      <circle cx="970" cy="382" r="10" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WINTER_PACK31 = {
    SNOWMAN_PARTS_6,
    WINTER_FRIENDS_6,
    WINTER_TREATS_2,
    WINTER_SCENES_2,
    playWinterBellCue,
    renderSnowmanPartSvg,
    renderWinterFriendSvg,
    renderWinterTreatSvg,
    renderWinterSceneSvg,
  };
}

})();
// ---- 32-cayir-bocekleri-ve-kelebek-bahcesi (meadow-bugs-garden.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 32 — Bobo'nun Çayır Böcekleri & Kelebek Bahçesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyEyes(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.6}" cy="${cy - 1.6}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.6}" cy="${cy - 1.6}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
const MEADOW_BUGS_6 = [
  {
    id: 'ladybug',
    tr: 'Benekli Uğur Böceği',
    en: 'Spotted Ladybug',
    factTr: 'Kırmızı kanatlarımda beneklerimi sayabilir misin?',
    accent: '#E46A5D',
    noteFreq: 523.25,
  },
  {
    id: 'honeybee',
    tr: 'Çizgili Bal Arısı',
    en: 'Friendly Honeybee',
    factTr: 'Vızzz! Çiçeklerden çiçeklere tatlı nektar taşıyorum!',
    accent: '#F5C451',
    noteFreq: 587.33,
  },
  {
    id: 'monarch_butterfly',
    tr: 'Renkli Kral Kelebek',
    en: 'Garden Butterfly',
    factTr: 'Kanatlarımı çırpınca çayırda renkler uçuşur!',
    accent: '#F19B55',
    noteFreq: 659.25,
  },
  {
    id: 'grasshopper',
    tr: 'Zıplayan Çekirge',
    en: 'Bouncy Grasshopper',
    factTr: 'Hop hop! Uzun bacaklarımla yapraktan yaprağa zıplarım!',
    accent: '#78B979',
    noteFreq: 698.46,
  },
  {
    id: 'spiral_snail',
    tr: 'Spiralli Salyangoz',
    en: 'Spiral Snail',
    factTr: 'Evimi sırtımda taşırım, hiç acelem yok!',
    accent: '#C9966B',
    noteFreq: 783.99,
  },
  {
    id: 'glow_firefly',
    tr: 'Altın Ateşböceği',
    en: 'Golden Firefly',
    factTr: 'Akşam olunca minik fenerimle yolu aydınlatırım!',
    accent: '#F7D76E',
    noteFreq: 880.0,
  },
];

/** @type {const} */
const GARDEN_FINDS_6 = [
  {
    id: 'smiling_daisy',
    tr: 'Gülümseyen Papatya',
    en: 'Smiling Daisy',
    cheerTr: 'Bembeyaz yapraklarım güneşe gülümsüyor!',
    accent: '#F7CE68',
  },
  {
    id: 'spring_tulip',
    tr: 'Pembe Bahar Lalesi',
    en: 'Spring Tulip',
    cheerTr: 'Lale kadehi kelebekler için yumuşak bir durak!',
    accent: '#EC8BA4',
  },
  {
    id: 'leaf_umbrella',
    tr: 'Dev Yaprak Şemsiyesi',
    en: 'Leaf Umbrella',
    cheerTr: 'Yağmur damlalarında uğur böceğinin şemsiyesi!',
    accent: '#6DB378',
  },
  {
    id: 'golden_honeycomb',
    tr: 'Altın Bal Peteği',
    en: 'Golden Honeycomb',
    cheerTr: 'Altıgen odacıklarda mis gibi çiçek balı var!',
    accent: '#F0B64C',
  },
  {
    id: 'mushroom_house',
    tr: 'Benekli Mantar Ev',
    en: 'Spotted Mushroom House',
    cheerTr: 'Minik çayır dostlarının sıcacık oyun evi!',
    accent: '#E27467',
  },
  {
    id: 'morning_dewdrop',
    tr: 'Parlak Çiğ Damlası',
    en: 'Morning Dewdrop',
    cheerTr: 'Sabah güneşinde ayna gibi parlayan su damlası!',
    accent: '#78BEE0',
  },
];

/** @type {const} */
const GARDEN_TOOLS_2 = [
  {
    id: 'observation_jar',
    tr: 'Gözlemle & Bırak Kavanozu',
    en: 'Look & Release Jar',
    cheerTr: 'Böcek dostumuza yakından bakıp tekrar çayıra bırakıyoruz!',
    accent: '#82C0DD',
  },
  {
    id: 'flower_basket',
    tr: 'Kelebek Çiçek Sepeti',
    en: 'Butterfly Flower Basket',
    cheerTr: 'Çiçek kokusu kelebek dostlarımızı hemen çağırır!',
    accent: '#D29B67',
  },
];

/** @type {const} */
const MEADOW_SCENES_2 = [
  {
    id: 'butterfly_flower_meadow',
    tr: 'Güneşli Kelebek Çayırı',
    en: 'Sunny Butterfly Meadow',
    mood: 'day',
    descTr: 'Papatyalar ve laleler arasında minik böcek dostlarıyla keşif zamanı.',
  },
  {
    id: 'firefly_clover_twilight',
    tr: 'Ateşböceği Yonca Akşamı',
    en: 'Firefly Clover Twilight',
    mood: 'twilight',
    descTr: 'Akşam rüzgârında altın fenerli ateşböcekleri yoncaların üstünde süzülüyor.',
  },
];

/**
 * Web Audio ile yumuşak arp / kanat çırpışı tınısı çalar.
 * @param {number} [freq=659.25]
 */
function playMeadowFlutterCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.36);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'ladybug'|'honeybee'|'monarch_butterfly'|'grasshopper'|'spiral_snail'|'glow_firefly'} bugId
 * @param {string} [uid='p32_mb']
 */
function renderMeadowBugSvg(bugId, uid = 'p32_mb') {
  const id = `${uid}_${bugId}`;
  let art = '';

  if (bugId === 'ladybug') {
    art = `
      <ellipse cx="200" cy="330" rx="110" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Antenler -->
      <path d="M 176 116 Q 158 84 140 94" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="138" cy="94" r="6" fill="${C}"/>
      <path d="M 224 116 Q 242 84 260 94" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="262" cy="94" r="6" fill="${C}"/>
      <!-- Ayaklar -->
      <path d="M 114 206 L 86 196 M 106 244 L 80 250 M 120 282 L 96 298" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 286 206 L 314 196 M 294 244 L 320 250 M 280 282 L 304 298" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Kırmızı kabuk -->
      <ellipse cx="200" cy="236" rx="94" ry="84" fill="#E46A5D" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="158" x2="200" y2="318" stroke="${C}" stroke-width="5"/>
      <!-- Benekler -->
      <circle cx="152" cy="214" r="14" fill="${C}"/>
      <circle cx="164" cy="268" r="12" fill="${C}"/>
      <circle cx="248" cy="214" r="14" fill="${C}"/>
      <circle cx="236" cy="268" r="12" fill="${C}"/>
      <!-- Gülümseyen baş -->
      <ellipse cx="200" cy="144" rx="58" ry="42" fill="#5A4C46" stroke="${C}" stroke-width="5"/>
      <circle cx="182" cy="140" r="6" fill="#FFFDF8"/>
      <circle cx="183" cy="140" r="3" fill="${C}"/>
      <circle cx="218" cy="140" r="6" fill="#FFFDF8"/>
      <circle cx="219" cy="140" r="3" fill="${C}"/>
      <path d="M 188 156 Q 200 166 212 156" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else if (bugId === 'honeybee') {
    art = `
      <ellipse cx="200" cy="332" rx="98" ry="16" fill="#DDEBD6" opacity="0.75"/>
      <!-- Şeffaf kanatlar -->
      <ellipse cx="164" cy="138" rx="44" ry="28" transform="rotate(-24 164 138)" fill="#E3F4FC" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="236" cy="138" rx="44" ry="28" transform="rotate(24 236 138)" fill="#E3F4FC" stroke="${C}" stroke-width="4.5"/>
      <!-- Antenler -->
      <path d="M 116 172 Q 94 140 82 148" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="148" r="5" fill="${C}"/>
      <path d="M 142 162 Q 130 130 116 134" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="114" cy="134" r="5" fill="${C}"/>
      <!-- Tombul sarı gövde -->
      <ellipse cx="204" cy="224" rx="100" ry="70" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <!-- Çizgiler -->
      <path d="M 188 156 Q 178 224 188 292" fill="none" stroke="${C}" stroke-width="18" stroke-linecap="round"/>
      <path d="M 236 160 Q 226 224 236 288" fill="none" stroke="${C}" stroke-width="18" stroke-linecap="round"/>
      <path d="M 278 182 Q 272 224 278 266" fill="none" stroke="${C}" stroke-width="14" stroke-linecap="round"/>
      <!-- Gülümseyen yüz -->
      ${happyEyes(142, 214, 15)}
    `;
  } else if (bugId === 'monarch_butterfly') {
    art = `
      <ellipse cx="200" cy="340" rx="108" ry="16" fill="#DDEBD6" opacity="0.75"/>
      <!-- Üst kanatlar -->
      <path d="M 190 198 C 142 96 66 98 68 166 C 70 212 132 230 188 222 Z" fill="#F19B55" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 210 198 C 258 96 334 98 332 166 C 330 212 268 230 212 222 Z" fill="#F19B55" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Alt kanatlar -->
      <path d="M 190 226 C 122 224 88 278 124 306 C 156 328 188 286 194 248 Z" fill="#F6C465" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 210 226 C 278 224 312 278 276 306 C 244 328 212 286 206 248 Z" fill="#F6C465" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kanat benekleri -->
      <circle cx="116" cy="158" r="14" fill="#FFF7DF"/>
      <circle cx="284" cy="158" r="14" fill="#FFF7DF"/>
      <circle cx="144" cy="272" r="10" fill="#FFF7DF"/>
      <circle cx="256" cy="272" r="10" fill="#FFF7DF"/>
      <!-- Antenler -->
      <path d="M 192 146 Q 174 108 156 114" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="154" cy="114" r="5" fill="${C}"/>
      <path d="M 208 146 Q 226 108 244 114" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="246" cy="114" r="5" fill="${C}"/>
      <!-- Gövde & Baş -->
      <rect x="184" y="168" width="32" height="122" rx="16" fill="#6F5B52" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="154" r="24" fill="#8C7468" stroke="${C}" stroke-width="5"/>
      <circle cx="192" cy="152" r="4" fill="#FFFDF8"/>
      <circle cx="208" cy="152" r="4" fill="#FFFDF8"/>
      <path d="M 194 162 Q 200 168 206 162" fill="none" stroke="#FFFDF8" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (bugId === 'grasshopper') {
    art = `
      <ellipse cx="200" cy="330" rx="120" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Zıplayan arka bacak -->
      <path d="M 214 236 L 268 158 L 314 294 L 336 296" fill="none" stroke="#65A367" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 214 236 L 268 158 L 314 294 L 336 296" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Ön bacaklar -->
      <path d="M 142 258 L 128 302 M 182 262 L 180 302" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Gövde -->
      <ellipse cx="206" cy="236" rx="88" ry="42" transform="rotate(-10 206 236)" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="222" cy="222" rx="56" ry="22" transform="rotate(-12 222 222)" fill="#9BD19A" stroke="${C}" stroke-width="4"/>
      <!-- Baş & Antenler -->
      <path d="M 118 164 Q 96 112 72 118" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M 138 156 Q 130 108 108 106" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="122" cy="202" r="46" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${happyEyes(118, 198, 13)}
    `;
  } else if (bugId === 'spiral_snail') {
    art = `
      <ellipse cx="200" cy="328" rx="126" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Yumuşak gövde -->
      <path d="M 76 286 C 76 254 114 246 164 252 L 298 256 C 326 256 330 296 292 302 L 106 302 C 84 302 76 296 76 286 Z" fill="#F5D7A4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Baş & Göz sapları -->
      <path d="M 106 226 L 94 176 M 136 224 L 146 176" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="94" cy="172" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="96" cy="172" r="5" fill="${C}"/>
      <circle cx="146" cy="172" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="144" cy="172" r="5" fill="${C}"/>
      <circle cx="118" cy="252" r="36" fill="#F5D7A4" stroke="${C}" stroke-width="5"/>
      <ellipse cx="96" cy="260" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
      <path d="M 104 264 Q 116 274 128 264" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Spiral kabuk -->
      <circle cx="228" cy="204" r="78" fill="#D29A6D" stroke="${C}" stroke-width="5"/>
      <path d="M 228 144 A 60 60 0 1 1 174 224 A 40 40 0 1 1 242 232 A 22 22 0 1 1 214 198" fill="none" stroke="#FFF4DF" stroke-width="7" stroke-linecap="round"/>
      <path d="M 228 144 A 60 60 0 1 1 174 224 A 40 40 0 1 1 242 232 A 22 22 0 1 1 214 198" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <!-- Altın ışık halesi -->
      <circle cx="256" cy="248" r="76" fill="#FCE588" opacity="0.45"/>
      <circle cx="256" cy="248" r="50" fill="#FFF4B8" opacity="0.7"/>
      <!-- Kanatlar -->
      <ellipse cx="184" cy="144" rx="48" ry="26" transform="rotate(-24 184 144)" fill="#DCEEF9" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="242" cy="152" rx="44" ry="24" transform="rotate(20 242 152)" fill="#DCEEF9" stroke="${C}" stroke-width="4.5"/>
      <!-- Gövde & Parlayan Fener kuyruk -->
      <ellipse cx="212" cy="228" rx="84" ry="52" transform="rotate(14 212 228)" fill="#6C627A" stroke="${C}" stroke-width="5"/>
      <path d="M 228 192 C 266 196 296 226 286 256 C 276 284 238 286 214 268 Z" fill="#FBE075" stroke="${C}" stroke-width="4.5"/>
      <!-- Baş -->
      <path d="M 116 172 Q 96 142 82 150 M 142 162 Q 130 132 116 138" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="136" cy="206" r="42" fill="#827792" stroke="${C}" stroke-width="5"/>
      <circle cx="122" cy="200" r="6" fill="#FFFDF8"/>
      <circle cx="123" cy="200" r="3" fill="${C}"/>
      <circle cx="148" cy="200" r="6" fill="#FFFDF8"/>
      <circle cx="149" cy="200" r="3" fill="${C}"/>
      <path d="M 126 218 Q 136 228 146 218" fill="none" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${bugId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'smiling_daisy'|'spring_tulip'|'leaf_umbrella'|'golden_honeycomb'|'mushroom_house'|'morning_dewdrop'} findId
 * @param {string} [uid='p32_gf']
 */
function renderGardenFindSvg(findId, uid = 'p32_gf') {
  const id = `${uid}_${findId}`;
  let art = '';

  if (findId === 'smiling_daisy') {
    const petals = Array.from({ length: 10 }, (_, idx) => {
      const angle = idx * 36;
      return `<ellipse cx="200" cy="108" rx="22" ry="44" transform="rotate(${angle} 200 180)" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>`;
    }).join('');
    art = `
      <path d="M 200 220 Q 196 286 202 338" fill="none" stroke="#6DB378" stroke-width="12" stroke-linecap="round"/>
      <path d="M 200 296 C 154 274 142 308 176 320 Z" fill="#7CC087" stroke="${C}" stroke-width="4"/>
      <path d="M 202 284 C 248 262 260 296 226 308 Z" fill="#7CC087" stroke="${C}" stroke-width="4"/>
      ${petals}
      <circle cx="200" cy="180" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      ${happyEyes(200, 174, 14)}
    `;
  } else if (findId === 'spring_tulip') {
    art = `
      <ellipse cx="200" cy="342" rx="88" ry="15" fill="#DDEBD6" opacity="0.8"/>
      <path d="M 200 224 L 200 338" stroke="#6DB378" stroke-width="12" stroke-linecap="round"/>
      <path d="M 198 326 C 138 290 124 236 154 226 C 176 220 190 272 198 312 Z" fill="#7CC087" stroke="${C}" stroke-width="4.5"/>
      <path d="M 202 326 C 262 290 276 236 246 226 C 224 220 210 272 202 312 Z" fill="#7CC087" stroke="${C}" stroke-width="4.5"/>
      <!-- Lale yaprakları -->
      <path d="M 134 156 C 134 92 174 88 200 132 C 226 88 266 92 266 156 C 266 218 238 238 200 238 C 162 238 134 218 134 156 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 164 152 C 164 106 200 84 200 84 C 200 84 236 106 236 152 C 236 204 220 234 200 234 C 180 234 164 204 164 152 Z" fill="#F5A6BA" stroke="${C}" stroke-width="4.5"/>
      ${happyEyes(200, 168, 13)}
    `;
  } else if (findId === 'leaf_umbrella') {
    art = `
      <ellipse cx="200" cy="336" rx="108" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <path d="M 200 176 L 200 314 C 200 334 172 334 172 314" fill="none" stroke="#8C6447" stroke-width="10" stroke-linecap="round"/>
      <path d="M 74 212 C 84 106 316 106 326 212 C 284 196 242 200 200 212 C 158 200 116 196 74 212 Z" fill="#6DB378" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 200 116 L 200 210 M 200 144 L 138 178 M 200 144 L 262 178" fill="none" stroke="#9BD5A2" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Su damlacıkları -->
      <path d="M 118 96 Q 126 112 118 118 Q 110 112 118 96 Z" fill="#7CC0E6" stroke="${C}" stroke-width="3"/>
      <path d="M 278 104 Q 286 120 278 126 Q 270 120 278 104 Z" fill="#7CC0E6" stroke="${C}" stroke-width="3"/>
    `;
  } else if (findId === 'golden_honeycomb') {
    const hex = (cx, cy, r = 38) => {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="#F4C152" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>`;
    };
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="18" fill="#F2E7CF" opacity="0.8"/>
      ${hex(166, 154)}
      ${hex(234, 154)}
      ${hex(132, 212)}
      ${hex(200, 212)}
      ${hex(268, 212)}
      ${hex(166, 270)}
      ${hex(234, 270)}
      <path d="M 192 288 C 192 314 214 328 214 304 C 214 294 206 286 192 288 Z" fill="#F6D575" stroke="${C}" stroke-width="4"/>
    `;
  } else if (findId === 'mushroom_house') {
    art = `
      <ellipse cx="200" cy="336" rx="118" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Gövde -->
      <path d="M 134 216 L 266 216 L 278 320 C 278 332 122 332 122 320 Z" fill="#FFF5E4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kapı & Pencere -->
      <path d="M 168 326 L 168 262 C 168 238 232 238 232 262 L 232 326 Z" fill="#B67C52" stroke="${C}" stroke-width="4.5"/>
      <circle cx="218" cy="288" r="5" fill="#F7CE68"/>
      <!-- Kırmızı benekli şapka -->
      <path d="M 76 220 C 78 106 322 106 324 220 C 266 238 134 238 76 220 Z" fill="#E27467" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="142" cy="166" r="18" fill="#FFFDF8"/>
      <circle cx="206" cy="138" r="15" fill="#FFFDF8"/>
      <circle cx="264" cy="176" r="17" fill="#FFFDF8"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="100" ry="16" fill="#D5ECF7" opacity="0.8"/>
      <path d="M 200 78 C 254 156 292 204 292 252 C 292 302 250 332 200 332 C 150 332 108 302 108 252 C 108 204 146 156 200 78 Z" fill="#8CD0EE" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 148 214 C 142 184 162 152 178 136" fill="none" stroke="#FFFDF8" stroke-width="9" stroke-linecap="round" opacity="0.8"/>
      <circle cx="144" cy="238" r="6" fill="#FFFDF8" opacity="0.85"/>
      ${happyEyes(200, 250, 16)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${findId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'observation_jar'|'flower_basket'} toolId
 * @param {string} [uid='p32_gt']
 */
function renderGardenToolSvg(toolId, uid = 'p32_gt') {
  const id = `${uid}_${toolId}`;
  const art =
    toolId === 'observation_jar'
      ? `
      <ellipse cx="200" cy="340" rx="102" ry="16" fill="#DDEBD6" opacity="0.8"/>
      <!-- Cam kavanoz -->
      <rect x="114" y="138" width="172" height="192" rx="34" fill="#E3F4FC" stroke="${C}" stroke-width="5"/>
      <!-- Hava delikli kapak -->
      <rect x="130" y="102" width="140" height="38" rx="14" fill="#E8A25C" stroke="${C}" stroke-width="5"/>
      <circle cx="166" cy="120" r="4" fill="${C}"/>
      <circle cx="200" cy="120" r="4" fill="${C}"/>
      <circle cx="234" cy="120" r="4" fill="${C}"/>
      <!-- İçindeki yeşil yaprak & minik uğur böceği -->
      <path d="M 136 300 Q 200 260 264 294" fill="none" stroke="#6DB378" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="200" cy="252" rx="22" ry="18" fill="#E46A5D" stroke="${C}" stroke-width="4"/>
      <circle cx="192" cy="250" r="3" fill="${C}"/>
      <circle cx="208" cy="252" r="3" fill="${C}"/>
      <!-- Büyüteç camı parlaklığı -->
      <path d="M 136 174 L 136 254" stroke="#FFFDF8" stroke-width="8" stroke-linecap="round" opacity="0.8"/>
    `
      : `
      <ellipse cx="200" cy="336" rx="120" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Sepet sapı -->
      <path d="M 116 206 C 116 96 284 96 284 206" fill="none" stroke="#C58B55" stroke-width="16" stroke-linecap="round"/>
      <path d="M 116 206 C 116 96 284 96 284 206" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Çiçekler -->
      <circle cx="152" cy="190" r="24" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="152" cy="190" r="9" fill="#F7CE68"/>
      <circle cx="200" cy="176" r="26" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="176" r="10" fill="#F7CE68"/>
      <circle cx="248" cy="190" r="24" fill="#9AC5EA" stroke="${C}" stroke-width="4"/>
      <circle cx="248" cy="190" r="9" fill="#F7CE68"/>
      <!-- Örgü sepet gövdesi -->
      <path d="M 88 206 L 312 206 L 284 316 C 280 328 120 328 116 316 Z" fill="#D89E64" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="100" y1="244" x2="300" y2="244" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="108" y1="282" x2="292" y2="282" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="154" y1="206" x2="162" y2="322" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="200" y1="206" x2="200" y2="324" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <line x1="246" y1="206" x2="238" y2="322" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${toolId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'butterfly_flower_meadow'|'firefly_clover_twilight'} sceneId
 * @param {string} [uid='p32_sc']
 */
function renderMeadowSceneSvg(sceneId, uid = 'p32_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'butterfly_flower_meadow') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Kelebek Çayırı">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#BDE4F9"/>
          <stop offset="62%" stop-color="#E7F6FD"/>
          <stop offset="100%" stop-color="#FFF9E8"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <circle cx="1080" cy="128" r="58" fill="#FCE29C" stroke="${C}" stroke-width="4.5"/>
        <!-- Bulutlar -->
        <path d="M 160 154 C 160 124 198 112 222 128 C 242 104 294 110 302 142 C 324 146 326 180 296 182 L 176 182 C 154 182 150 164 160 154 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
        <path d="M 620 122 C 620 96 654 88 674 102 C 694 82 742 88 748 116 C 768 120 770 148 744 150 L 634 150 C 614 150 612 132 620 122 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
        <!-- Yumuşak yeşil çayır tepeleri -->
        <path d="M 0 430 Q 340 330 680 410 T 1280 380 L 1280 720 L 0 720 Z" fill="#A9D69A" stroke="${C}" stroke-width="4.5"/>
        <path d="M 0 510 Q 380 440 780 510 T 1280 490 L 1280 720 L 0 720 Z" fill="#8CC57D" stroke="${C}" stroke-width="4.5"/>
        <!-- Dev kır çiçekleri -->
        <g stroke="${C}" stroke-width="4">
          <line x1="210" y1="450" x2="210" y2="570" stroke="#5D9A62" stroke-width="9"/>
          <circle cx="210" cy="442" r="28" fill="#FFFDF8"/>
          <circle cx="210" cy="442" r="12" fill="#F7CE68"/>
          <line x1="1040" y1="436" x2="1040" y2="564" stroke="#5D9A62" stroke-width="9"/>
          <circle cx="1040" cy="428" r="28" fill="#EC8BA4"/>
          <circle cx="1040" cy="428" r="12" fill="#F7CE68"/>
          <line x1="340" y1="530" x2="340" y2="620" stroke="#5D9A62" stroke-width="8"/>
          <circle cx="340" cy="522" r="22" fill="#9AC5EA"/>
          <circle cx="340" cy="522" r="9" fill="#F7CE68"/>
        </g>
        <!-- Keşif alanı -->
        <ellipse cx="640" cy="596" rx="190" ry="34" fill="#B9E1A8" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ateşböceği Yonca Akşamı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_twi" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#35456D"/>
        <stop offset="58%" stop-color="#586996"/>
        <stop offset="100%" stop-color="#8A9AC0"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_twi)"/>
      <circle cx="1040" cy="136" r="46" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 0 440 Q 320 370 660 430 T 1280 410 L 1280 720 L 0 720 Z" fill="#517A66" stroke="${C}" stroke-width="4.5"/>
      <path d="M 0 530 Q 400 470 840 530 T 1280 510 L 1280 720 L 0 720 Z" fill="#3E6454" stroke="${C}" stroke-width="4.5"/>
      <!-- Parlayan ateşböceği ışıkları -->
      <g>
        <circle cx="240" cy="310" r="24" fill="#FBE075" opacity="0.32"/>
        <circle cx="240" cy="310" r="8" fill="#FFF4B8"/>
        <circle cx="480" cy="240" r="28" fill="#FBE075" opacity="0.32"/>
        <circle cx="480" cy="240" r="9" fill="#FFF4B8"/>
        <circle cx="760" cy="296" r="26" fill="#FBE075" opacity="0.32"/>
        <circle cx="760" cy="296" r="8" fill="#FFF4B8"/>
        <circle cx="960" cy="350" r="22" fill="#FBE075" opacity="0.32"/>
        <circle cx="960" cy="350" r="7" fill="#FFF4B8"/>
        <circle cx="620" cy="410" r="26" fill="#FBE075" opacity="0.34"/>
        <circle cx="620" cy="410" r="8" fill="#FFF4B8"/>
      </g>
      <!-- Yoncalar -->
      <g fill="#6AA57B" stroke="${C}" stroke-width="4">
        <circle cx="184" cy="548" r="22"/>
        <circle cx="218" cy="548" r="22"/>
        <circle cx="201" cy="522" r="22"/>
        <circle cx="1050" cy="546" r="22"/>
        <circle cx="1084" cy="546" r="22"/>
        <circle cx="1067" cy="520" r="22"/>
      </g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_MEADOW_PACK32 = {
    MEADOW_BUGS_6,
    GARDEN_FINDS_6,
    GARDEN_TOOLS_2,
    MEADOW_SCENES_2,
    playMeadowFlutterCue,
    renderMeadowBugSvg,
    renderGardenFindSvg,
    renderGardenToolSvg,
    renderMeadowSceneSvg,
  };
}

})();
// ---- 33-oyuncakci-sato-ve-hikayeler (toyshop-castle-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 33 — Bobo'nun Oyuncakçı Dükkânı, Masal Şatosu & 6 Yeni Hikâye (16 SVG)
 * 4 klasik oyuncak + 4 masal şatosu öğesi + 2 adet 16:9 sahne + 6 yeni 4-sahneli hikâye kapağı.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function softFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
const CLASSIC_TOYS_4 = [
  {
    id: 'rocking_horse',
    tr: 'Ahşap Sallanan At',
    en: 'Wooden Rocking Horse',
    cheerTr: 'Tıkır tıkır öne arkaya sallanalım, dıgıdık!',
    accent: '#C98E62',
    noteFreq: 523.25,
  },
  {
    id: 'plush_teddy',
    tr: 'Yumuşacık Peluş Ayı',
    en: 'Cuddly Teddy Bear',
    cheerTr: 'Kocaman sıcacık bir peluş sarılması!',
    accent: '#C28A5B',
    noteFreq: 587.33,
  },
  {
    id: 'spinning_top',
    tr: 'Renkli Ahşap Topaç',
    en: 'Rainbow Spinning Top',
    cheerTr: 'Vııızzz! Topaç gökkuşağı gibi dönüyor!',
    accent: '#E86F5C',
    noteFreq: 659.25,
  },
  {
    id: 'music_box',
    tr: 'Kurmalı Müzik Kutusu',
    en: 'Wind-Up Music Box',
    cheerTr: 'Anahtarı çevir, tatlı ninni melodisi başlasın!',
    accent: '#9D88D6',
    noteFreq: 783.99,
  },
];

/** @type {const} */
const CASTLE_ITEMS_4 = [
  {
    id: 'friendly_dragon',
    tr: 'Dost Minik Ejderha',
    en: 'Friendly Little Dragon',
    cheerTr: 'Ateş değil, rengârenk sabun köpüğü üflüyorum!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'star_paper_crown',
    tr: 'Yıldızlı Kâğıt Taç',
    en: 'Starry Paper Crown',
    cheerTr: 'Hayal gücünün kralı ve kraliçesi sensin!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
  {
    id: 'cloud_cape',
    tr: 'Sihirli Bulut Pelerini',
    en: 'Magic Cloud Cape',
    cheerTr: 'Pelerini takınca iyilik kahramanına dönüşürüz!',
    accent: '#78B7DC',
    noteFreq: 783.99,
  },
  {
    id: 'wish_lantern',
    tr: 'Parlayan Dilek Feneri',
    en: 'Glowing Wish Lantern',
    cheerTr: 'Güzel bir dilek tut, fener yıldızlara uçsun!',
    accent: '#F2A459',
    noteFreq: 880.0,
  },
];

/** @type {const} */
const WONDERLAND_SCENES_2 = [
  {
    id: 'wooden_toyshop_window',
    tr: 'Ahşap Oyuncakçı Vitrini',
    en: 'Wooden Toyshop Window',
    mood: 'day',
    descTr: 'Sıcak ışıklı ahşap raflarda sallanan at, topaç ve müzik kutusu seni bekliyor.',
  },
  {
    id: 'cloud_castle_courtyard',
    tr: 'Bulutlu Masal Şatosu Avlusu',
    en: 'Cloud Castle Courtyard',
    mood: 'twilight',
    descTr: 'Pastel kuleler ve dost ejderhayla barışçıl masal şatosu avlusu.',
  },
];

/**
 * 6 yeni 4-sahneli neşeli hikâye (Paket 31 Kış + Paket 32 Bahçe + Paket 33 Oyuncakçı & Şato)
 */
const WONDERLAND_TALES_6 = [
  {
    id: 'snowman_missing_carrot',
    titleTr: 'Kardan Adamın Gülümseyen Havucu',
    titleEn: 'The Snowman’s Smiling Carrot',
    theme: 'winter',
    accent: '#6FA9DC',
    heroCue: 'Bobo, Pipo ve Yavru Penguen',
    coverMotif: 'snowman',
    choices: [
      { id: 'scarf_warm', labelTr: 'Kırmızı Atkıyı Sar', rewardTr: 'Kardan adam sıcacık gülümsedi!' },
      { id: 'beanie_hop', labelTr: 'Ponponlu Bereyi Tak', rewardTr: 'Ponpon kar altında zıpladı!' },
    ],
    scenes: [
      {
        title: 'Karlı Sabah',
        age34: 'Pencereden bembeyaz kar yağıyor! Bobo hemen eldivenlerini giydi.',
        age57: 'Sabah kasaba pamuk gibi karla kaplanmıştı. Bobo ve Pipo bahçede dev bir kardan adam yapmaya karar verdi.',
        dialogue: 'Bobo: "Yuvarlayalım Pipo! Kocaman bir kartopu geliyor!"',
        actionHint: 'Kartopuna dokun ve büyüt',
      },
      {
        title: 'Havuç Nerede?',
        age34: 'Kardan adam hazır ama burnu yok! Penguen Pingu minik bir havuç getirdi.',
        age57: 'İki beyaz küre üst üste kondu ama havuç burun kayıptı. Tam o sırada paytak adımlarla Penguen Pingu çıkageldi.',
        dialogue: 'Pingu: "Mutfaktan en turuncu havucu ben getirdim!"',
        actionHint: 'Havuç burnu yerine yerleştir',
      },
      {
        title: 'Sıcak Kakao Molası',
        age34: 'Lulu herkese marşmelovlu sıcak kakao getirdi. Elleri hemen ısındı.',
        age57: 'Kardan adamın atkısı ve beresi takılınca Lulu buharı tüten tarçınlı sıcak kakao kupalarını dağıttı.',
        dialogue: 'Lulu: "Önce üfle, sonra yudumla! Mmm, harika!"',
        actionHint: 'Kakao kupasına dokun ve buhar çıkar',
      },
      {
        title: 'Kar Dansı',
        age34: 'Kardan adam gülümsüyor, herkes kar altında neşeyle zıplıyor!',
        age57: 'Akşam fenerleri yanarken dört dost kardan adamın etrafında el ele dönüp neşeli bir kış şarkısı söyledi.',
        dialogue: 'Pipo: "Kış mevsimi arkadaşlarla çok sıcacık!"',
        actionHint: 'Kristal kar tanesini parlat',
      },
    ],
  },
  {
    id: 'aurora_skating_night',
    titleTr: 'Kuzey Işıkları Altında Paten',
    titleEn: 'Skating Under the Northern Lights',
    theme: 'winter',
    accent: '#86BFE0',
    heroCue: 'Bobo, Toto ve Kar Baykuşu',
    coverMotif: 'aurora',
    choices: [
      { id: 'slow_glide', labelTr: 'Yavaşça El Ele Kay', rewardTr: 'Buz üstünde yıldız izi çıktı!' },
      { id: 'sled_ride', labelTr: 'Kırmızı Kızakla Süzül', rewardTr: 'Toto kahkahalarla kaydı!' },
    ],
    scenes: [
      {
        title: 'Parlayan Gökyüzü',
        age34: 'Gökyüzünde yeşil ve mor ışıklar dans ediyor! Çok güzel!',
        age57: 'Akşam gökyüzünde pastel yeşil ve lila kuzey ışıkları belirince Kar Baykuşu dostlarını buz pistine davet etti.',
        dialogue: 'Kar Baykuşu: "Hu-huu! Gökyüzü bugün resim defteri gibi!"',
        actionHint: 'Kuzey ışıklarına dokun',
      },
      {
        title: 'Toto’nun İlk Adımı',
        age34: 'Toto paten giydi ama biraz çekindi. Bobo elini tuttu.',
        age57: 'Kaplumbağa Toto buzda kaymaktan biraz çekiniyordu. Bobo gülümseyip kırmızı ahşap kızağı getirdi.',
        dialogue: 'Bobo: "Önce kızakla ısınalım, sonra el ele kayarız Toto!"',
        actionHint: 'Kızağı yumuşakça it',
      },
      {
        title: 'Buzda Çiçek Deseni',
        age34: 'Sııızz! Bobo ve Toto buzun üstünde büyük bir kalp çizdi.',
        age57: 'Toto cesaretini toplayıp Bobo’nun elini tuttu; birlikte yavaşça dönerek buzda kocaman bir yıldız çizdiler.',
        dialogue: 'Toto: "Vay canına! Yavaşça denemek çok keyifliymiş!"',
        actionHint: 'Patenle yıldız çiz',
      },
      {
        title: 'Yıldız Kurabiye Ödülü',
        age34: 'Herkes tarçınlı yıldız kurabiyesini paylaşıp gülümsedi.',
        age57: 'Paten keyfi bitince kar küresini sallayıp sıcacık tarçınlı kurabiyelerini paylaştılar.',
        dialogue: 'Bobo: "Yeni bir şey denediğin için alkışlar Toto’ya!"',
        actionHint: 'Yıldız kurabiyeyi paylaş',
      },
    ],
  },
  {
    id: 'ladybug_seven_spots',
    titleTr: 'Uğur Böceğinin Kayıp Benekleri',
    titleEn: 'Ladybug’s Lost Spots',
    theme: 'meadow',
    accent: '#E46A5D',
    heroCue: 'Bobo, Pipo ve Uğur Böceği',
    coverMotif: 'ladybug',
    choices: [
      { id: 'count_daisy', labelTr: 'Papatyada Ara', rewardTr: 'İki minik benek papatyada gülümsedi!' },
      { id: 'count_leaf', labelTr: 'Yaprak Şemsiyeye Bak', rewardTr: 'Çiğ damlası benekleri parlattı!' },
    ],
    scenes: [
      {
        title: 'Sabah Çayırı',
        age34: 'Uğur böceği yaprakta oturuyor. "Beneklerimi sayalım mı?" dedi.',
        age57: 'Güneşli papatya çayırında minik uğur böceği sabah çiğinde yıkanırken beneklerinin sayısını karıştırdı.',
        dialogue: 'Uğur Böceği: "Bir, iki, üç... Acaba diğer beneklerim nerede?"',
        actionHint: 'Uğur böceğine dokun',
      },
      {
        title: 'Papatya & Bal Arısı',
        age34: 'Bal arısı vızıldayıp geldi: "Çiçeklere birlikte bakalım!"',
        age57: 'Çizgili Bal Arısı ve Bobo çiçeklerin arasına bakıp neşeyle saymaya başladılar.',
        dialogue: 'Bal Arısı: "Vızzz! Sırtındaki tüm benekler yerli yerinde!"',
        actionHint: 'Papatyayı salla',
      },
      {
        title: 'Çiğ Damlası Aynası',
        age34: 'Parlak su damlasına baktılar! Bütün benekler parlıyordu.',
        age57: 'Bobo parlak bir çiğ damlasını ayna gibi tutunca uğur böceği tüm sevimli beneklerini görüp kıkırdadı.',
        dialogue: 'Bobo: "Bak! Hiçbiri kaybolmamış, hepsi ışıl ışıl!"',
        actionHint: 'Çiğ damlasına dokun',
      },
      {
        title: 'Mantar Evde Şenlik',
        age34: 'Tüm çayır dostları mantar evin önünde oyun oynadı!',
        age57: 'Uğur böceği, arı ve salyangoz mantar evin önünde bal peteği ikramıyla neşeli bir bahçe şenliği yaptı.',
        dialogue: 'Pipo: "Doğadaki her minik dost çok değerli!"',
        actionHint: 'Mantar evin kapısını çal',
      },
    ],
  },
  {
    id: 'firefly_lantern_parade',
    titleTr: 'Ateşböceğinin Işıklı Geçidi',
    titleEn: 'The Firefly Lantern Parade',
    theme: 'meadow',
    accent: '#78B979',
    heroCue: 'Bobo, Lulu ve Altın Ateşböceği',
    coverMotif: 'firefly',
    choices: [
      { id: 'butterfly_dance', labelTr: 'Kelebekle Süzül', rewardTr: 'Kelebekler ışıklı halkalar çizdi!' },
      { id: 'snail_song', labelTr: 'Salyangozla Yavaş Yürü', rewardTr: 'Salyangoz alkışla gülümsedi!' },
    ],
    scenes: [
      {
        title: 'Yonca Akşamı',
        age34: 'Güneş uyudu, çayırda minik sarı ışıklar yanmaya başladı!',
        age57: 'Akşam serinliğinde yonca tarlasında altın fenerli ateşböceği yolu göstermek için ışık yaktı.',
        dialogue: 'Ateşböceği: "Karanlıktan korkma, minik ışığım burada!"',
        actionHint: 'Ateşböceğini parlat',
      },
      {
        title: 'Salyangozun Hızı',
        age34: 'Salyangoz yavaşça geliyor. "Beni beklediğiniz için teşekkürler!"',
        age57: 'Zıplayan Çekirge hemen öne fırlamıştı ama Lulu durup spiralli salyangozu beklemeyi önerdi.',
        dialogue: 'Lulu: "Hep birlikte aynı ritimde yürürsek daha eğlenceli!"',
        actionHint: 'Salyangozu alkışla',
      },
      {
        title: 'Gözlemle ve Özgür Bırak',
        age34: 'Bobo büyüteçle kelebeğe baktı, sonra ona el salladı!',
        age57: 'Bobo gözlem kavanozunu açıp ateşböceğine yakından hayranlıkla baktıktan sonra gökyüzüne uğurladı.',
        dialogue: 'Bobo: "Doğadaki tüm dostlar özgür olunca en mutlu!"',
        actionHint: 'Kavanoz kapağını aç',
      },
      {
        title: 'Işıklı Ninni',
        age34: 'Ateşböcekleri gökyüzünde kalp çizip herkese iyi geceler diledi.',
        age57: 'Yüzlerce minik altın ışık yoncaların üstünde süzülerek ormana huzurlu bir iyi geceler selamı verdi.',
        dialogue: 'Toto: "İyi geceler minik ışık dostları!"',
        actionHint: 'Yıldız ışıklarını yak',
      },
    ],
  },
  {
    id: 'wooden_toyshop_symphony',
    titleTr: 'Oyuncakçı Dükkânında Müzik Kutusu',
    titleEn: 'The Music Box in the Toyshop',
    theme: 'toyshop',
    accent: '#C98E62',
    heroCue: 'Bobo, Pipo ve Peluş Ayı',
    coverMotif: 'toyshop',
    choices: [
      { id: 'spin_top', labelTr: 'Renkli Topacı Çevir', rewardTr: 'Topaç gökkuşağı halkası çizdi!' },
      { id: 'rock_horse', labelTr: 'Sallanan Ata Bin', rewardTr: 'Tıkır tıkır neşeli ritim başladı!' },
    ],
    scenes: [
      {
        title: 'Sıcak Vitrin',
        age34: 'Oyuncakçı dükkânında ahşap at, topaç ve yumuşak ayı var!',
        age57: 'Kasabanın en sıcak ışıklı ahşap oyuncakçısında Bobo ve Pipo kurmalı müzik kutusunu keşfetti.',
        dialogue: 'Bobo: "Bak Pipo! Anahtarı çevirince ne çalacak acaba?"',
        actionHint: 'Müzik kutusunu kur',
      },
      {
        title: 'Topaç & Sallanan At',
        age34: 'Topaç vııızz diye döndü! Sallanan at tıkır tıkır eşlik etti.',
        age57: 'Müzik kutusundan kristal notalar yükselirken renkli topaç dönmeye, sallanan at ritim tutmaya başladı.',
        dialogue: 'Pipo: "Bütün oyuncaklar birlikte konser veriyor!"',
        actionHint: 'Topacı döndür',
      },
      {
        title: 'Paylaşma Sırası',
        age34: 'Bobo peluş ayıyı Toto’ya verdi, sonra sırayla oynadılar.',
        age57: 'Herkes aynı anda peluş ayıya sarılmak isteyince Bobo neşeli bir "sıra bende, sıra sende" oyunu başlattı.',
        dialogue: 'Bobo: "Paylaşınca oyuncaklar iki kat eğlenceli oluyor!"',
        actionHint: 'Peluş ayıya sarıl',
      },
      {
        title: 'Oyuncakları Toplama Dansı',
        age34: 'Oyun bitti! Şarkı söyleyerek her oyuncağı rafına koydular.',
        age57: 'Müzik kutusu son notasını çalarken dört dost güle oynaya tüm oyuncakları ahşap raflarına yerleştirdi.',
        dialogue: 'Lulu: "Düzenli raf, yarınki oyun için hazır demek!"',
        actionHint: 'Oyuncakları rafa diz',
      },
    ],
  },
  {
    id: 'bubble_dragon_castle',
    titleTr: 'Köpük Üfleyen Dost Ejderha',
    titleEn: 'The Bubble-Blowing Friendly Dragon',
    theme: 'castle',
    accent: '#9D88D6',
    heroCue: 'Bobo, Lulu ve Minik Ejderha',
    coverMotif: 'dragon',
    choices: [
      { id: 'wear_crown', labelTr: 'Yıldızlı Tacı Tak', rewardTr: 'Avluda yıldız köpükleri uçtu!' },
      { id: 'fly_lantern', labelTr: 'Dilek Fenerini Uçur', rewardTr: 'Şato kuleleri altın gibi parladı!' },
    ],
    scenes: [
      {
        title: 'Bulutlu Şato Kapısı',
        age34: 'Pastel renkli masal şatosunda yeşil, sevimli bir ejderha yaşıyor!',
        age57: 'Bulutların üstündeki masal şatosuna gelen Bobo ve dostları, utangaç ama çok tatlı yeşil ejderhayla tanıştı.',
        dialogue: 'Ejderha: "Merhaba! Ben ateş değil, sabun köpüğü üflüyorum!"',
        actionHint: 'Dost ejderhaya el salla',
      },
      {
        title: 'Dev Gökkuşağı Köpükleri',
        age34: 'Püüüff! Ejderha kocaman renkli köpükler üfledi, hepsi zıpladı!',
        age57: 'Minik ejderha derin bir nefes alıp üfleyince şato avlusunu gökkuşağı parıltılı dev köpükler kapladı.',
        dialogue: 'Lulu: "Vay canına! Bu köpükler bulut gibi süzülüyor!"',
        actionHint: 'Köpüklere dokun ve patlat',
      },
      {
        title: 'İyilik Pelerini & Taç',
        age34: 'Bobo kâğıt tacını ejderhayla paylaştı. Ejderha çok sevindi!',
        age57: 'Bobo kendi yaptığı yıldızlı kâğıt tacı ve bulut pelerinini paylaşarak ejderhayı şatonun "Neşe Şövalyesi" ilan etti.',
        dialogue: 'Ejderha: "Farklı olmak meğer ne kadar güzelmiş!"',
        actionHint: 'Yıldızlı tacı tak',
      },
      {
        title: 'Dilek Feneri Akşamı',
        age34: 'Sıcak dilek feneri gökyüzüne yükseldi. Herkes mutlu uyudu!',
        age57: 'Masal şatosunun avlusundan yükselen dilek fenerleri tüm kasabaya sevgi ve huzur ışığı gönderdi.',
        dialogue: 'Bobo: "Hayal kurdukça her yer bir masal şatosu!"',
        actionHint: 'Dilek fenerini göğe bırak',
      },
    ],
  },
];

/**
 * @param {string} id
 */
function getWonderlandTaleById(id) {
  return WONDERLAND_TALES_6.find((t) => t.id === id) || WONDERLAND_TALES_6[0];
}

/**
 * Web Audio ile kurmalı müzik kutusu / selesta melodisi çalar.
 * @param {number} [freq=659.25]
 */
function playMusicBoxCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [freq, freq * 1.25, freq * 1.5, freq * 2];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.45);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'rocking_horse'|'plush_teddy'|'spinning_top'|'music_box'} toyId
 * @param {string} [uid='p33_toy']
 */
function renderClassicToySvg(toyId, uid = 'p33_toy') {
  const id = `${uid}_${toyId}`;
  let art = '';

  if (toyId === 'rocking_horse') {
    art = `
      <ellipse cx="200" cy="340" rx="132" ry="16" fill="#EFE4D6" opacity="0.8"/>
      <!-- Sallanan kavisli taban -->
      <path d="M 68 292 Q 200 356 332 292" fill="none" stroke="#B67C52" stroke-width="18" stroke-linecap="round"/>
      <path d="M 68 292 Q 200 356 332 292" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Bacaklar -->
      <path d="M 140 242 L 122 308 M 256 242 L 274 308" stroke="#C98E62" stroke-width="20" stroke-linecap="round"/>
      <path d="M 140 242 L 122 308 M 256 242 L 274 308" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Kuyruk -->
      <path d="M 276 206 C 316 196 322 240 296 258 C 282 246 276 226 276 206 Z" fill="#F2E2C4" stroke="${C}" stroke-width="4.5"/>
      <!-- At gövdesi & boynu -->
      <path d="M 116 202 C 116 176 276 176 276 208 C 276 246 254 256 198 256 C 140 256 116 240 116 202 Z" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- Kırmızı eyer -->
      <path d="M 164 182 Q 198 214 234 182 L 228 220 Q 198 232 170 220 Z" fill="#E46F61" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Baş & Yele -->
      <path d="M 120 198 L 106 116 C 102 96 144 86 164 114 L 180 186 Z" fill="#D59B6D" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 110 116 C 74 126 70 154 98 162 L 126 156 Z" fill="#E3B387" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 148 106 Q 174 116 168 142 Q 186 154 176 178" fill="none" stroke="#F2E2C4" stroke-width="10" stroke-linecap="round"/>
      <circle cx="116" cy="126" r="5" fill="${C}"/>
      <circle cx="104" cy="144" r="6" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (toyId === 'plush_teddy') {
    art = `
      <ellipse cx="200" cy="342" rx="108" ry="18" fill="#EFE4D6" opacity="0.8"/>
      <!-- Kulaklar -->
      <circle cx="136" cy="108" r="28" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <circle cx="136" cy="108" r="14" fill="#E9C39D"/>
      <circle cx="264" cy="108" r="28" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <circle cx="264" cy="108" r="14" fill="#E9C39D"/>
      <!-- Kollar & Bacaklar -->
      <ellipse cx="116" cy="228" rx="28" ry="42" transform="rotate(24 116 228)" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="284" cy="228" rx="28" ry="42" transform="rotate(-24 284 228)" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="312" rx="34" ry="26" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="314" rx="18" ry="14" fill="#E9C39D"/>
      <ellipse cx="248" cy="312" rx="34" ry="26" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="248" cy="314" rx="18" ry="14" fill="#E9C39D"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="254" rx="74" ry="70" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="260" rx="44" ry="42" fill="#E9C39D"/>
      <!-- Kırmızı papyon -->
      <path d="M 168 196 L 200 212 L 168 228 Z M 232 196 L 200 212 L 232 228 Z" fill="#E46F61" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="212" r="9" fill="#F2944B" stroke="${C}" stroke-width="4"/>
      <!-- Baş -->
      <circle cx="200" cy="146" r="64" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="166" rx="28" ry="22" fill="#F3D9BA"/>
      <ellipse cx="200" cy="158" rx="9" ry="6" fill="${C}"/>
      <path d="M 190 170 Q 200 180 210 170" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="176" cy="138" r="5.5" fill="${C}"/>
      <circle cx="224" cy="138" r="5.5" fill="${C}"/>
      <ellipse cx="156" cy="154" rx="8" ry="4.5" fill="#F4A5AE" opacity="0.6"/>
      <ellipse cx="244" cy="154" rx="8" ry="4.5" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (toyId === 'spinning_top') {
    art = `
      <ellipse cx="200" cy="340" rx="88" ry="15" fill="#EFE4D6" opacity="0.8"/>
      <!-- Tutamak -->
      <rect x="184" y="76" width="32" height="58" rx="14" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- Alt uç -->
      <path d="M 164 276 L 200 332 L 236 276 Z" fill="#D59B6D" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Gökkuşağı gövde -->
      <path d="M 88 188 C 88 134 312 134 312 188 C 312 246 254 294 200 294 C 146 294 88 246 88 188 Z" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <path d="M 94 190 Q 200 214 306 190 L 296 226 Q 200 250 104 226 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <path d="M 116 244 Q 200 264 284 244 L 266 270 Q 200 286 134 270 Z" fill="#78B7DC" stroke="${C}" stroke-width="4.5"/>
      <!-- Dönüş hareket çizgileri -->
      <path d="M 64 172 Q 52 192 66 212 M 336 172 Q 348 192 334 212" fill="none" stroke="#9BB4C9" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="118" ry="18" fill="#EAE3F5" opacity="0.8"/>
      <!-- Kurma anahtarı -->
      <line x1="286" y1="244" x2="326" y2="244" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="336" cy="230" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <circle cx="336" cy="258" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <!-- Müzik kutusu gövdesi -->
      <rect x="96" y="176" width="194" height="148" rx="22" fill="#9D88D6" stroke="${C}" stroke-width="5"/>
      <rect x="116" y="196" width="154" height="108" rx="14" fill="#C4B5EC" stroke="${C}" stroke-width="4"/>
      <!-- Üstünde dönen altın yıldız & notalar -->
      <line x1="193" y1="138" x2="193" y2="176" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 193 74 L 204 100 L 232 103 L 211 121 L 217 148 L 193 134 L 169 148 L 175 121 L 154 103 L 182 100 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="130" cy="116" r="8" fill="#EC8BA4" stroke="${C}" stroke-width="3.5"/>
      <line x1="138" y1="116" x2="138" y2="82" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="256" cy="122" r="8" fill="#78B7DC" stroke="${C}" stroke-width="3.5"/>
      <line x1="264" y1="122" x2="264" y2="88" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      ${softFace(193, 246, 16)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${toyId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'friendly_dragon'|'star_paper_crown'|'cloud_cape'|'wish_lantern'} itemId
 * @param {string} [uid='p33_ci']
 */
function renderCastleItemSvg(itemId, uid = 'p33_ci') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'friendly_dragon') {
    art = `
      <ellipse cx="200" cy="340" rx="114" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Kanatlar -->
      <path d="M 128 214 C 72 152 62 212 96 244 C 110 256 128 242 136 232 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 272 214 C 328 152 338 212 304 244 C 290 256 272 242 264 232 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Kuyruk -->
      <path d="M 256 284 C 306 296 334 274 328 250 C 312 266 286 266 264 260 Z" fill="#78B979" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="252" rx="74" ry="74" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="264" rx="44" ry="48" fill="#DCEEC8"/>
      <path d="M 166 254 Q 200 264 234 254 M 168 280 Q 200 290 232 280" fill="none" stroke="#9AC894" stroke-width="4" stroke-linecap="round"/>
      <!-- Baş & minik boynuzlar -->
      <path d="M 166 96 L 154 70 L 182 88 Z M 234 96 L 246 70 L 218 88 Z" fill="#F7CE68" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="144" r="58" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 140, 16)}
      <!-- Sabun köpükleri -->
      <circle cx="98" cy="118" r="16" fill="#DDF3FC" stroke="#78B7DC" stroke-width="3.5"/>
      <circle cx="122" cy="90" r="10" fill="#FDE6F0" stroke="#EC8BA4" stroke-width="3"/>
    `;
  } else if (itemId === 'star_paper_crown') {
    art = `
      <ellipse cx="200" cy="316" rx="122" ry="18" fill="#F5EBD6" opacity="0.8"/>
      <path d="M 78 274 L 94 126 L 150 186 L 200 100 L 250 186 L 306 126 L 322 274 C 242 296 158 296 78 274 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 86 248 Q 200 272 314 248" fill="none" stroke="#FFF4CE" stroke-width="9" stroke-linecap="round"/>
      <!-- Taşlar -->
      <circle cx="94" cy="118" r="11" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="92" r="13" fill="#78B7DC" stroke="${C}" stroke-width="4"/>
      <circle cx="306" cy="118" r="11" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 200 176 L 208 196 L 228 198 L 212 212 L 216 232 L 200 222 L 184 232 L 188 212 L 172 198 L 192 196 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'cloud_cape') {
    art = `
      <ellipse cx="200" cy="340" rx="124" ry="18" fill="#DFEFF9" opacity="0.8"/>
      <!-- Pelerin kumaşı -->
      <path d="M 146 116 L 254 116 L 318 308 C 254 328 146 328 82 308 Z" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Bulut & yıldız desenleri -->
      <path d="M 156 226 C 156 206 184 200 198 212 C 212 196 248 202 252 224 C 266 226 266 248 246 248 L 166 248 C 152 248 150 234 156 226 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
      <circle cx="152" cy="172" r="8" fill="#FCE29C"/>
      <circle cx="250" cy="178" r="7" fill="#FCE29C"/>
      <circle cx="204" cy="284" r="9" fill="#FCE29C"/>
      <!-- Yaka & yıldız toka -->
      <path d="M 134 104 Q 200 134 266 104 L 256 132 Q 200 160 144 132 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="136" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <!-- Işık halesi -->
      <circle cx="200" cy="186" r="118" fill="#FCE59B" opacity="0.4"/>
      <path d="M 122 174 C 122 92 278 92 278 174 L 252 272 C 234 282 166 282 148 272 Z" fill="#F5AC62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="200" cy="184" rx="54" ry="70" fill="#FFE8A3" opacity="0.8"/>
      <ellipse cx="200" cy="272" rx="52" ry="12" fill="#D47E44" stroke="${C}" stroke-width="4.5"/>
      <!-- Yıldız kesikleri & püskül -->
      <path d="M 200 140 L 208 160 L 228 162 L 212 176 L 216 196 L 200 186 L 184 196 L 188 176 L 172 162 L 192 160 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 200 284 L 200 326 M 188 300 L 182 332 M 212 300 L 218 332" stroke="#E86F5C" stroke-width="5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'wooden_toyshop_window'|'cloud_castle_courtyard'} sceneId
 * @param {string} [uid='p33_sc']
 */
function renderWonderlandSceneSvg(sceneId, uid = 'p33_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'wooden_toyshop_window') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ahşap Oyuncakçı Vitrini">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DF"/>
          <stop offset="100%" stop-color="#F6E3C3"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_bg)"/>
        <!-- Kırmızı-krem tente -->
        <path d="M 0 0 L 1280 0 L 1280 118 Q 1180 148 1080 118 T 880 118 T 680 118 T 480 118 T 280 118 T 80 118 L 0 118 Z" fill="#E46F61" stroke="${C}" stroke-width="5"/>
        <rect x="160" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="440" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="720" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="1000" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <!-- Ahşap vitrin rafları -->
        <rect x="96" y="294" width="1088" height="24" rx="10" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="96" y="512" width="1088" height="28" rx="10" fill="#B87A4E" stroke="${C}" stroke-width="5"/>
        <!-- Raf üstü minik dekor bloklar -->
        <rect x="150" y="236" width="56" height="56" rx="8" fill="#78B7DC" stroke="${C}" stroke-width="4"/>
        <rect x="214" y="246" width="46" height="46" rx="8" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
        <rect x="1030" y="236" width="58" height="56" rx="8" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
        <!-- Sıcak ışık dizisi -->
        <path d="M 110 156 Q 640 210 1170 156" fill="none" stroke="${C}" stroke-width="3.5"/>
        <circle cx="280" cy="174" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="520" cy="186" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="760" cy="186" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="1000" cy="174" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <!-- Zemin halısı -->
        <ellipse cx="640" cy="634" rx="340" ry="44" fill="#E8C69B" stroke="${C}" stroke-width="4" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bulutlu Masal Şatosu Avlusu">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7C8F5"/>
        <stop offset="55%" stop-color="#F6DCEB"/>
        <stop offset="100%" stop-color="#FFF5DF"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_sky)"/>
      <!-- Pastel Masal Şatosu Kuleleri -->
      <g stroke="${C}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="350" y="256" width="96" height="236" fill="#FFFDF8"/>
        <polygon points="338,258 398,158 458,258" fill="#8BC4E6"/>
        <rect x="834" y="256" width="96" height="236" fill="#FFFDF8"/>
        <polygon points="822,258 882,158 942,258" fill="#EC9DB4"/>
        <rect x="572" y="196" width="136" height="296" fill="#FFF8EE"/>
        <polygon points="554,198 640,78 726,198" fill="#A995DE"/>
        <rect x="446" y="320" width="388" height="172" fill="#FFFDF8"/>
        <!-- Şato kapısı -->
        <path d="M 592 492 L 592 402 C 592 368 688 368 688 402 L 688 492 Z" fill="#C98E62"/>
      </g>
      <!-- Bayraklar -->
      <path d="M 640 78 L 640 42 L 678 54 L 640 66" fill="#F7CE68" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Bulutlu avlu zemini -->
      <path d="M 0 514 Q 210 462 420 508 T 860 508 T 1280 496 L 1280 720 L 0 720 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="604" rx="220" ry="34" fill="#EFE7FA" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
    </g>
  </svg>`;
}

/**
 * 6 yeni hikâye kapağı SVG üretici (400x400)
 * @param {string} taleId
 * @param {string} [uid='p33_cov']
 */
function renderWonderlandCoverSvg(taleId, uid = 'p33_cov') {
  const tale = getWonderlandTaleById(taleId);
  const id = `${uid}_${tale.id}`;
  let motif = '';

  if (tale.coverMotif === 'snowman') {
    motif = `
      <circle cx="200" cy="264" r="64" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="176" r="46" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 156 212 Q 200 228 244 212 L 240 232 Q 200 248 160 232 Z" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
      <path d="M 200 176 L 238 184 L 200 192 Z" fill="#F2944B" stroke="${C}" stroke-width="3.5"/>
      <circle cx="186" cy="164" r="5" fill="${C}"/>
      <circle cx="214" cy="164" r="5" fill="${C}"/>
      <path d="M 164 138 L 236 138 L 228 96 L 172 96 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'aurora') {
    motif = `
      <path d="M 54 156 Q 154 90 250 144 T 346 116 L 346 184 Q 246 210 150 176 T 54 204 Z" fill="#8CE2C4" opacity="0.6"/>
      <path d="M 70 280 Q 200 246 330 280" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round"/>
      <path d="M 134 268 L 266 268" stroke="#E06B5E" stroke-width="16" stroke-linecap="round"/>
      <circle cx="290" cy="108" r="24" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 160 206 L 194 206 L 200 244 L 154 244 Z" fill="#86BFE0" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'ladybug') {
    motif = `
      <ellipse cx="200" cy="236" rx="76" ry="66" fill="#E46A5D" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="172" x2="200" y2="300" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="220" r="11" fill="${C}"/>
      <circle cx="236" cy="220" r="11" fill="${C}"/>
      <circle cx="174" cy="264" r="9" fill="${C}"/>
      <circle cx="226" cy="264" r="9" fill="${C}"/>
      <ellipse cx="200" cy="162" rx="46" ry="32" fill="#5A4C46" stroke="${C}" stroke-width="4.5"/>
      <circle cx="186" cy="158" r="5" fill="#FFFDF8"/>
      <circle cx="214" cy="158" r="5" fill="#FFFDF8"/>
    `;
  } else if (tale.coverMotif === 'firefly') {
    motif = `
      <circle cx="236" cy="228" r="64" fill="#FCE588" opacity="0.45"/>
      <ellipse cx="188" cy="152" rx="38" ry="22" transform="rotate(-22 188 152)" fill="#DCEEF9" stroke="${C}" stroke-width="4"/>
      <ellipse cx="204" cy="216" rx="68" ry="42" fill="#6C627A" stroke="${C}" stroke-width="5"/>
      <circle cx="242" cy="224" r="28" fill="#FBE075" stroke="${C}" stroke-width="4"/>
      <circle cx="144" cy="198" r="32" fill="#827792" stroke="${C}" stroke-width="4.5"/>
      <circle cx="136" cy="194" r="4.5" fill="#FFFDF8"/>
      <circle cx="154" cy="194" r="4.5" fill="#FFFDF8"/>
    `;
  } else if (tale.coverMotif === 'toyshop') {
    motif = `
      <rect x="116" y="182" width="168" height="122" rx="20" fill="#9D88D6" stroke="${C}" stroke-width="5"/>
      <path d="M 200 92 L 212 120 L 242 124 L 220 144 L 226 174 L 200 158 L 174 174 L 180 144 L 158 124 L 188 120 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      ${softFace(200, 240, 15)}
    `;
  } else {
    motif = `
      <circle cx="118" cy="130" r="18" fill="#DDF3FC" stroke="#78B7DC" stroke-width="3.5"/>
      <circle cx="290" cy="136" r="14" fill="#FDE6F0" stroke="#EC8BA4" stroke-width="3.5"/>
      <ellipse cx="200" cy="252" rx="62" ry="58" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="260" rx="34" ry="36" fill="#DCEEC8"/>
      <circle cx="200" cy="160" r="48" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 156, 14)}
      <path d="M 164 116 L 178 96 L 200 112 L 222 96 L 236 116 Z" fill="#F5C451" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${tale.titleTr}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">
      <rect x="24" y="24" width="352" height="352" rx="38" fill="${tale.accent}" opacity="0.22" stroke="${C}" stroke-width="5"/>
      <rect x="40" y="40" width="320" height="320" rx="28" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WONDERLAND_PACK33 = {
    CLASSIC_TOYS_4,
    CASTLE_ITEMS_4,
    WONDERLAND_SCENES_2,
    WONDERLAND_TALES_6,
    getWonderlandTaleById,
    playMusicBoxCue,
    renderClassicToySvg,
    renderCastleItemSvg,
    renderWonderlandSceneSvg,
    renderWonderlandCoverSvg,
  };
}

})();
// ---- 34-gunesli-plaj-ve-kumdan-kale (sunny-beach-sandcastle.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 34 — Bobo'nun Güneşli Plajı & Kumdan Kale Atölyesi (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

const SANDCASTLE_PARTS_6 = [
  {
    id: 'main_tower',
    tr: 'Orta Kum Kulesi',
    en: 'Center Sand Tower',
    cheerTr: 'Kocaman yumuşacık orta kum kulemiz yükseldi!',
    accent: '#E8C58E',
    noteFreq: 523.25,
  },
  {
    id: 'shell_gate',
    tr: 'Deniz Kabuğu Kapı',
    en: 'Seashell Gate',
    cheerTr: 'Sedef kabuklu kapı kalemize çok yakıştı!',
    accent: '#EC9DB4',
    noteFreq: 587.33,
  },
  {
    id: 'waving_flag',
    tr: 'Dalgalanan Plaj Bayrağı',
    en: 'Waving Beach Flag',
    cheerTr: 'Rüzgârda neşeyle dalgalanan bayrak en tepeye dikildi!',
    accent: '#E46F61',
    noteFreq: 659.25,
  },
  {
    id: 'star_turret',
    tr: 'Yıldızlı Kule Başlığı',
    en: 'Starry Turret Cap',
    cheerTr: 'Güneş ışığında parlayan kule çatısı hazır!',
    accent: '#78B7DC',
    noteFreq: 698.46,
  },
  {
    id: 'wood_bridge',
    tr: 'Minik Ahşap Köprü',
    en: 'Little Wood Bridge',
    cheerTr: 'Yengeç dostumuz bu minik köprüden geçebilir!',
    accent: '#C98E62',
    noteFreq: 783.99,
  },
  {
    id: 'starfish_badge',
    tr: 'Denizyıldızı Süsü',
    en: 'Starfish Ornament',
    cheerTr: 'Gülümseyen denizyıldızı kalemizin uğur rozeti oldu!',
    accent: '#F29B59',
    noteFreq: 880.0,
  },
];

const BEACH_ITEMS_6 = [
  {
    id: 'beach_ball',
    tr: 'Çizgili Plaj Topu',
    en: 'Striped Beach Ball',
    soundTr: 'Zıp zıp! Rengârenk top kumda zıplıyor!',
    accent: '#E86F5C',
    noteFreq: 523.25,
  },
  {
    id: 'bucket_spade',
    tr: 'Kova & Kürek Takımı',
    en: 'Bucket & Spade',
    soundTr: 'Kumu doldur, ters çevir, işte harika bir kule!',
    accent: '#F5C451',
    noteFreq: 587.33,
  },
  {
    id: 'friendly_crab',
    tr: 'Gülümseyen Pembe Yengeç',
    en: 'Friendly Pink Crab',
    soundTr: 'Tık tık yan yan yürüyorum, merhaba arkadaşım!',
    accent: '#EA7D7B',
    noteFreq: 659.25,
  },
  {
    id: 'happy_seagull',
    tr: 'Neşeli Martı',
    en: 'Happy Seagull',
    soundTr: 'Viiik viik! Deniz rüzgârında süzülüyorum!',
    accent: '#82B8DC',
    noteFreq: 698.46,
  },
  {
    id: 'beach_umbrella',
    tr: 'Çizgili Plaj Şemsiyesi',
    en: 'Striped Beach Umbrella',
    soundTr: 'Gölgede dinlenip su içmek harika hissettiriyor!',
    accent: '#6FA9DC',
    noteFreq: 783.99,
  },
  {
    id: 'duck_floatie',
    tr: 'Ördekli Yüzme Simidi',
    en: 'Duck Swim Ring',
    soundTr: 'Vak vak! Sığ sularda güvenle yüzüyoruz!',
    accent: '#F7CE68',
    noteFreq: 880.0,
  },
];

const BEACH_TREATS_2 = [
  {
    id: 'watermelon_slice',
    tr: 'Tatlı Karpuz Dilimi',
    en: 'Sweet Watermelon Slice',
    cheerTr: 'Serin ve sulu yaz karpuzu hepimizi ferahlattı!',
    accent: '#E46A6A',
  },
  {
    id: 'spiral_seashell',
    tr: 'Sarmal Deniz Kabuğu',
    en: 'Spiral Seashell',
    cheerTr: 'Kulağına yaklaştır, denizin fısıltısını duyacaksın!',
    accent: '#F2B9A5',
  },
];

const BEACH_SCENES_2 = [
  {
    id: 'sunny_sand_bay',
    tr: 'Güneşli Kum Koyu',
    en: 'Sunny Sand Bay',
    mood: 'day',
    descTr: 'Yumuşak altın kumlar ve turkuaz dalgalarla kumdan kale kurma sahnesi.',
  },
  {
    id: 'sunset_lighthouse_beach',
    tr: 'Gün Batımı Fener Plajı',
    en: 'Sunset Lighthouse Beach',
    mood: 'sunset',
    descTr: 'Pembe-turuncu gökyüzünde deniz feneri ışığıyla huzurlu akşam plajı.',
  },
];

/**
 * Web Audio ile yumuşak yaz marimbası / dalga tınısı çalar.
 * @param {number} [freq=587.33]
 */
function playBeachWaveCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.065);
      gain.gain.setValueAtTime(0.001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.065 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.4);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'main_tower'|'shell_gate'|'waving_flag'|'star_turret'|'wood_bridge'|'starfish_badge'} partId
 * @param {string} [uid='p34_sc']
 */
function renderSandcastlePartSvg(partId, uid = 'p34_sc') {
  const id = `${uid}_${partId}`;
  let art = '';

  if (partId === 'main_tower') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 106 324 L 122 146 L 278 146 L 294 324 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kale burçları -->
      <path d="M 110 146 L 110 108 L 146 108 L 146 130 L 182 130 L 182 108 L 218 108 L 218 130 L 254 130 L 254 108 L 290 108 L 290 146 Z" fill="#F0D2A2" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Pencere kemeri -->
      <path d="M 176 238 L 176 196 C 176 176 224 176 224 196 L 224 238 Z" fill="#8A6C52" stroke="${C}" stroke-width="4.5"/>
      <circle cx="148" cy="276" r="5" fill="#C49A62"/>
      <circle cx="252" cy="264" r="6" fill="#C49A62"/>
      <circle cx="238" cy="296" r="4" fill="#C49A62"/>
    `;
  } else if (partId === 'shell_gate') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 104 324 L 104 192 C 104 104 296 104 296 192 L 296 324 Z" fill="#F2B9A5" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 134 324 L 134 214 C 134 150 266 150 266 214 L 266 324 Z" fill="#FFF2E6" stroke="${C}" stroke-width="4.5"/>
      <!-- Deniz kabuğu yelpazesi üstte -->
      <path d="M 154 148 C 154 106 246 106 246 148 Z" fill="#EC8BA4" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 116 L 200 148 M 176 122 L 188 148 M 224 122 L 212 148" stroke="#FFFDF8" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="200" cy="256" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (partId === 'waving_flag') {
    art = `
      <ellipse cx="200" cy="336" rx="96" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <line x1="142" y1="88" x2="142" y2="328" stroke="#8C6245" stroke-width="12" stroke-linecap="round"/>
      <line x1="142" y1="88" x2="142" y2="328" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="142" cy="84" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 148 98 C 204 82 246 126 306 106 L 284 152 L 306 196 C 246 216 204 172 148 188 Z" fill="#E46F61" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 218 124 L 225 142 L 244 144 L 230 156 L 234 174 L 218 164 L 202 174 L 206 156 L 192 144 L 211 142 Z" fill="#FFF7DF" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
    `;
  } else if (partId === 'star_turret') {
    art = `
      <ellipse cx="200" cy="334" rx="118" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 122 320 L 122 222 L 278 222 L 278 320 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="94,228 200,82 306,228" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="200" cy="76" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="174" cy="176" r="9" fill="#FFF7DF"/>
      <circle cx="224" cy="186" r="8" fill="#FFF7DF"/>
      <circle cx="200" cy="144" r="7" fill="#FFF7DF"/>
    `;
  } else if (partId === 'wood_bridge') {
    art = `
      <ellipse cx="200" cy="326" rx="142" ry="18" fill="#D5ECF7" opacity="0.8"/>
      <path d="M 64 268 Q 200 184 336 268 L 336 300 Q 200 226 64 300 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 80 206 Q 200 132 320 206" fill="none" stroke="#B67A4F" stroke-width="10" stroke-linecap="round"/>
      <path d="M 80 206 Q 200 132 320 206" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="204" x2="94" y2="274" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="164" y1="176" x2="164" y2="242" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="236" y1="176" x2="236" y2="242" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="306" y1="204" x2="306" y2="274" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 200 72 C 216 72 228 134 242 152 C 258 164 322 154 326 172 C 330 190 272 216 264 234 C 258 252 288 308 272 320 C 256 332 216 286 200 286 C 184 286 144 332 128 320 C 112 308 142 252 136 234 C 128 216 70 190 74 172 C 78 154 142 164 158 152 C 172 134 184 72 200 72 Z" fill="#F29B59" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="200" cy="126" r="6" fill="#FCE29C"/>
      <circle cx="136" cy="186" r="6" fill="#FCE29C"/>
      <circle cx="264" cy="186" r="6" fill="#FCE29C"/>
      ${happyFace(200, 206, 15)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${partId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'beach_ball'|'bucket_spade'|'friendly_crab'|'happy_seagull'|'beach_umbrella'|'duck_floatie'} itemId
 * @param {string} [uid='p34_bi']
 */
function renderBeachItemSvg(itemId, uid = 'p34_bi') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'beach_ball') {
    art = `
      <ellipse cx="200" cy="336" rx="104" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <circle cx="200" cy="200" r="118" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 200 82 C 142 124 142 276 200 318 C 122 318 82 262 82 200 C 82 138 122 82 200 82 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 82 C 258 124 258 276 200 318 C 278 318 318 262 318 200 C 318 138 278 82 200 82 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 82 C 166 138 166 262 200 318 C 234 262 234 138 200 82 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="196" r="24" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
    `;
  } else if (itemId === 'bucket_spade') {
    art = `
      <ellipse cx="200" cy="340" rx="118" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <!-- Kürek -->
      <path d="M 262 114 L 296 294" stroke="#6FA9DC" stroke-width="14" stroke-linecap="round"/>
      <path d="M 262 114 L 296 294" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="258" cy="100" r="20" fill="none" stroke="${C}" stroke-width="6"/>
      <path d="M 272 268 L 326 260 L 320 320 C 316 336 286 340 278 324 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Kova sapı -->
      <path d="M 102 182 C 102 104 254 104 254 182" fill="none" stroke="${C}" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Kova gövdesi -->
      <path d="M 96 176 L 260 176 L 238 322 C 236 334 120 334 118 322 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="88" y="162" width="180" height="24" rx="12" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <path d="M 178 224 L 186 244 L 206 246 L 190 260 L 194 280 L 178 270 L 162 280 L 166 260 L 150 246 L 170 244 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'friendly_crab') {
    art = `
      <ellipse cx="200" cy="330" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <!-- Kıskaçlar -->
      <path d="M 124 206 L 94 166" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 94 168 C 66 154 68 114 98 114 C 104 128 96 138 110 144 C 118 134 112 120 122 114 C 140 124 132 162 94 168 Z" fill="#EA7D7B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 276 206 L 306 166" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 306 168 C 334 154 332 114 302 114 C 296 128 304 138 290 144 C 282 134 288 120 278 114 C 260 124 268 162 306 168 Z" fill="#EA7D7B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Ayaklar -->
      <path d="M 118 264 L 84 286 M 134 286 L 106 312 M 282 264 L 316 286 M 266 286 L 294 312" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
      <!-- Göz sapları -->
      <line x1="168" y1="184" x2="162" y2="144" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <line x1="232" y1="184" x2="238" y2="144" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="162" cy="138" r="16" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="138" r="6" fill="${C}"/>
      <circle cx="238" cy="138" r="16" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="236" cy="138" r="6" fill="${C}"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="242" rx="92" ry="64" fill="#EA7D7B" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="248" rx="9" ry="5" fill="#F8BDC4" opacity="0.7"/>
      <ellipse cx="248" cy="248" rx="9" ry="5" fill="#F8BDC4" opacity="0.7"/>
      <path d="M 180 250 Q 200 268 220 250" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (itemId === 'happy_seagull') {
    art = `
      <ellipse cx="200" cy="340" rx="94" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <!-- Bacaklar -->
      <path d="M 180 278 L 180 326 L 164 330 M 222 278 L 222 326 L 238 330" fill="none" stroke="#F2A44F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Gövde -->
      <path d="M 114 234 C 114 186 156 172 214 176 C 266 180 306 206 314 234 C 284 274 232 288 182 284 C 138 280 114 260 114 234 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <!-- Gri kanat -->
      <path d="M 164 218 C 206 196 266 206 290 236 C 254 256 200 258 164 242 Z" fill="#A6BFD4" stroke="${C}" stroke-width="4.5"/>
      <!-- Baş & Denizci şapkası -->
      <circle cx="156" cy="154" r="46" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 122 120 Q 156 96 190 120 L 184 134 L 128 134 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <path d="M 112 152 L 76 164 L 114 172 Z" fill="#F2A44F" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="144" cy="150" r="5.5" fill="${C}"/>
      <ellipse cx="156" cy="166" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (itemId === 'beach_umbrella') {
    art = `
      <ellipse cx="200" cy="342" rx="108" ry="16" fill="#EFE1C8" opacity="0.8"/>
      <line x1="200" y1="96" x2="200" y2="338" stroke="#C98E62" stroke-width="12" stroke-linecap="round"/>
      <line x1="200" y1="96" x2="200" y2="338" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <!-- Şemsiye kubbesi -->
      <path d="M 64 222 C 74 102 326 102 336 222 Q 290 202 254 222 Q 200 200 146 222 Q 110 202 64 222 Z" fill="#6FA9DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 146 222 C 156 128 184 108 200 108 C 216 108 244 128 254 222 Q 200 200 146 222 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="96" r="10" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="336" rx="122" ry="18" fill="#D5ECF7" opacity="0.8"/>
      <!-- Simit halkası -->
      <ellipse cx="200" cy="254" rx="118" ry="62" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="252" rx="58" ry="26" fill="#DDF3FC" stroke="${C}" stroke-width="4.5"/>
      <!-- Ördek başı & güneş gözlüğü -->
      <circle cx="132" cy="156" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 88 158 C 64 156 64 180 94 178 Z" fill="#F2944B" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="104" y="138" width="26" height="18" rx="7" fill="#5D7FA3" stroke="${C}" stroke-width="4"/>
      <rect x="138" y="138" width="26" height="18" rx="7" fill="#5D7FA3" stroke="${C}" stroke-width="4"/>
      <line x1="130" y1="146" x2="138" y2="146" stroke="${C}" stroke-width="4"/>
      <path d="M 122 174 Q 134 184 146 174" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'watermelon_slice'|'spiral_seashell'} treatId
 * @param {string} [uid='p34_bt']
 */
function renderBeachTreatSvg(treatId, uid = 'p34_bt') {
  const id = `${uid}_${treatId}`;
  const art =
    treatId === 'watermelon_slice'
      ? `
      <ellipse cx="200" cy="322" rx="124" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 68 184 A 136 136 0 0 0 332 184 Z" fill="#6DB378" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 86 184 A 118 118 0 0 0 314 184 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 98 184 A 104 104 0 0 0 302 184 Z" fill="#E86F6A" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="144" cy="218" rx="5" ry="9" transform="rotate(-20 144 218)" fill="${C}"/>
      <ellipse cx="256" cy="218" rx="5" ry="9" transform="rotate(20 256 218)" fill="${C}"/>
      <ellipse cx="170" cy="256" rx="5" ry="8" fill="${C}"/>
      <ellipse cx="230" cy="256" rx="5" ry="8" fill="${C}"/>
      ${happyFace(200, 214, 16)}
    `
      : `
      <ellipse cx="200" cy="330" rx="112" ry="18" fill="#EFE1C8" opacity="0.8"/>
      <path d="M 96 220 C 96 124 304 124 304 220 C 304 282 252 316 200 316 C 148 316 96 282 96 220 Z" fill="#F5C3B3" stroke="${C}" stroke-width="5"/>
      <path d="M 200 132 L 200 314 M 154 146 L 180 312 M 246 146 L 220 312 M 118 178 L 164 306 M 282 178 L 236 306" stroke="${C}" stroke-width="3.5" opacity="0.55" stroke-linecap="round"/>
      <circle cx="200" cy="224" r="34" fill="#FFF4EC" stroke="${C}" stroke-width="4"/>
      ${happyFace(200, 222, 12)}
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${treatId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'sunny_sand_bay'|'sunset_lighthouse_beach'} sceneId
 * @param {string} [uid='p34_sc']
 */
function renderBeachSceneSvg(sceneId, uid = 'p34_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'sunny_sand_bay') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Kum Koyu">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#AEE0F8"/>
          <stop offset="100%" stop-color="#EBF8FD"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <circle cx="1090" cy="126" r="62" fill="#FCE29C" stroke="${C}" stroke-width="4.5"/>
        <!-- Turkuaz deniz -->
        <rect x="0" y="344" width="1280" height="190" fill="#74C4DC" stroke="${C}" stroke-width="4"/>
        <path d="M 0 468 Q 160 440 320 468 T 640 468 T 960 468 T 1280 468 L 1280 540 L 0 540 Z" fill="#A5DFEE"/>
        <!-- Minik yelkenli -->
        <path d="M 210 356 L 310 356 L 292 384 L 228 384 Z" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="260,264 260,350 306,350" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Altın kum plajı -->
        <path d="M 0 486 Q 360 442 740 494 T 1280 476 L 1280 720 L 0 720 Z" fill="#F4DCAD" stroke="${C}" stroke-width="4.5"/>
        <!-- Kumdan kale sahne yuvası -->
        <ellipse cx="640" cy="604" rx="210" ry="38" fill="#E9CB92" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Gün Batımı Fener Plajı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_sun" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4B5E8"/>
        <stop offset="48%" stop-color="#F8C6B8"/>
        <stop offset="100%" stop-color="#FCE5A6"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_sun)"/>
      <circle cx="640" cy="340" r="88" fill="#FFE69A" stroke="${C}" stroke-width="4"/>
      <rect x="0" y="366" width="1280" height="170" fill="#86B4D4" stroke="${C}" stroke-width="4"/>
      <!-- Kayalık & Deniz Feneri -->
      <path d="M 940 440 Q 1080 340 1280 380 L 1280 540 L 900 540 Z" fill="#9E8F84" stroke="${C}" stroke-width="4.5"/>
      <path d="M 1046 392 L 1062 210 L 1118 210 L 1134 392 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="1055" y="264" width="70" height="36" fill="#E46F61" stroke="${C}" stroke-width="3.5"/>
      <rect x="1058" y="176" width="64" height="34" rx="6" fill="#FFE69A" stroke="${C}" stroke-width="4"/>
      <polygon points="1048,176 1090,136 1132,176" fill="#E46F61" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 0 492 Q 360 456 760 502 T 1280 486 L 1280 720 L 0 720 Z" fill="#EED0A2" stroke="${C}" stroke-width="4.5"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_BEACH_PACK34 = {
    SANDCASTLE_PARTS_6,
    BEACH_ITEMS_6,
    BEACH_TREATS_2,
    BEACH_SCENES_2,
    playBeachWaveCue,
    renderSandcastlePartSvg,
    renderBeachItemSvg,
    renderBeachTreatSvg,
    renderBeachSceneSvg,
  };
}

})();
// ---- 35-renkli-sirk-ve-lunapark (pastel-carnival-fair.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 35 — Bobo'nun Renkli Sirki & Neşeli Lunaparkı (16 SVG)
 * Art Bible uyumlu: #3D322C yumuşak kontur, organik bezier eğriler, kâğıt dokusu filtresi.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

const CARNIVAL_RIDES_6 = [
  {
    id: 'ferris_wheel',
    tr: 'Pastel Dönme Dolap',
    en: 'Pastel Ferris Wheel',
    cheerTr: 'Yavaşça yukarı çıkıp bütün kasabaya el sallıyoruz!',
    accent: '#6FA9DC',
    noteFreq: 523.25,
  },
  {
    id: 'carousel_pony',
    tr: 'Müzikli Atlıkarınca',
    en: 'Musical Carousel',
    cheerTr: 'Tatlı bir melodiyle yukarı aşağı dönüyoruz!',
    accent: '#EC8BA4',
    noteFreq: 587.33,
  },
  {
    id: 'ring_toss',
    tr: 'Renkli Halka Oyunu',
    en: 'Ring Toss Game',
    cheerTr: 'Halkayı at, alkışlar yükselsin! Harika deneme!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'balloon_bunch',
    tr: 'Uçan Balon Demeti',
    en: 'Flying Balloon Bunch',
    cheerTr: 'Rengârenk balonlar gökyüzünde neşeyle süzülüyor!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
  {
    id: 'juggling_balls',
    tr: 'Jonglör Renkli Toplar',
    en: 'Juggling Balls',
    cheerTr: 'Hop bir, hop iki, hop üç! Ritmi yakaladık!',
    accent: '#E86F5C',
    noteFreq: 783.99,
  },
  {
    id: 'popcorn_cart',
    tr: 'Patlamış Mısır Arabası',
    en: 'Popcorn Cart',
    cheerTr: 'Pat pat pat! Sıcacık mısır kokusu her yeri sardı!',
    accent: '#E46F61',
    noteFreq: 880.0,
  },
];

const CARNIVAL_PROPS_6 = [
  {
    id: 'unicycle_bear',
    tr: 'Bisikletli Neşeli Ayıcık',
    en: 'Unicycle Bear',
    cheerTr: 'Dengede duruyorum, alkışlarınız bana güç veriyor!',
    accent: '#C98E62',
    noteFreq: 523.25,
  },
  {
    id: 'cotton_candy',
    tr: 'Pofuduk Pamuk Şeker',
    en: 'Fluffy Cotton Candy',
    cheerTr: 'Pembe bulut gibi yumuşacık şenlik ikramı!',
    accent: '#F29EB8',
    noteFreq: 587.33,
  },
  {
    id: 'golden_ticket',
    tr: 'Altın Şenlik Bileti',
    en: 'Golden Fair Ticket',
    cheerTr: 'Biletin hazır! Sırada hangi oyun var?',
    accent: '#F5C451',
    noteFreq: 659.25,
  },
  {
    id: 'star_megaphone',
    tr: 'Yıldızlı Anons Megafonu',
    en: 'Starry Megaphone',
    cheerTr: 'Duyduk duymadık demeyin, neşe şenliği başlıyor!',
    accent: '#78B7DC',
    noteFreq: 698.46,
  },
  {
    id: 'paper_pinwheel',
    tr: 'Rüzgâr Fırıldağı',
    en: 'Paper Pinwheel',
    cheerTr: 'Derin nefes al ve üfle! Fırıldak fırıl fırıl dönsün!',
    accent: '#9D88D6',
    noteFreq: 783.99,
  },
  {
    id: 'confetti_box',
    tr: 'Sürpriz Konfeti Kutusu',
    en: 'Surprise Confetti Box',
    cheerTr: 'Sürpriz! Kutudan rengârenk yıldızlar fırladı!',
    accent: '#78B979',
    noteFreq: 880.0,
  },
];

const CARNIVAL_PRIZES_2 = [
  {
    id: 'plush_star_prize',
    tr: 'Gülümseyen Peluş Yıldız',
    en: 'Smiling Plush Star',
    cheerTr: 'Şenlik oyunundan sıcacık peluş yıldız kazandın!',
    accent: '#F7CE68',
  },
  {
    id: 'fair_ribbon',
    tr: 'Altın Neşe Kurdelesi',
    en: 'Golden Joy Ribbon',
    cheerTr: 'Katılmak ve eğlenmek en büyük ödül!',
    accent: '#E86F5C',
  },
];

const CARNIVAL_SCENES_2 = [
  {
    id: 'pastel_fairground_day',
    tr: 'Güneşli Pastel Lunapark',
    en: 'Sunny Pastel Fairground',
    mood: 'day',
    descTr: 'Üçgen bayraklar ve neşeli oyun stantlarıyla ışıl ışıl gündüz lunaparkı.',
  },
  {
    id: 'lantern_circus_evening',
    tr: 'Fenerli Akşam Sirk Çadırı',
    en: 'Lantern Circus Evening',
    mood: 'twilight',
    descTr: 'Sıcak ampullerle aydınlanan çizgili sirk çadırı ve akşam gösterisi.',
  },
];

/**
 * Web Audio ile neşeli atlıkarınca melodisi çalar.
 * @param {number} [freq=587.33]
 */
function playCarouselCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.125, freq * 1.25, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.07);
      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.36);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'ferris_wheel'|'carousel_pony'|'ring_toss'|'balloon_bunch'|'juggling_balls'|'popcorn_cart'} rideId
 * @param {string} [uid='p35_cr']
 */
function renderCarnivalRideSvg(rideId, uid = 'p35_cr') {
  const id = `${uid}_${rideId}`;
  let art = '';

  if (rideId === 'ferris_wheel') {
    const cabins = [
      { x: 200, y: 78, fill: '#E86F5C' },
      { x: 292, y: 132, fill: '#F7CE68' },
      { x: 292, y: 238, fill: '#78B979' },
      { x: 200, y: 292, fill: '#6FA9DC' },
      { x: 108, y: 238, fill: '#EC8BA4' },
      { x: 108, y: 132, fill: '#A894DB' },
    ]
      .map(
        (c) => `
      <line x1="200" y1="185" x2="${c.x}" y2="${c.y}" stroke="${C}" stroke-width="4"/>
      <rect x="${c.x - 18}" y="${c.y - 12}" width="36" height="28" rx="10" fill="${c.fill}" stroke="${C}" stroke-width="4"/>
    `,
      )
      .join('');
    art = `
      <ellipse cx="200" cy="348" rx="116" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 122 342 L 200 185 L 278 342" fill="none" stroke="#8C6A54" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="200" cy="185" r="106" fill="none" stroke="${C}" stroke-width="6"/>
      ${cabins}
      <circle cx="200" cy="185" r="22" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
    `;
  } else if (rideId === 'carousel_pony') {
    art = `
      <ellipse cx="200" cy="344" rx="124" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <!-- Taban -->
      <rect x="86" y="308" width="228" height="32" rx="14" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <!-- Direkler -->
      <line x1="138" y1="168" x2="138" y2="308" stroke="#E86F5C" stroke-width="8"/>
      <line x1="200" y1="168" x2="200" y2="308" stroke="#6FA9DC" stroke-width="8"/>
      <line x1="262" y1="168" x2="262" y2="308" stroke="#78B979" stroke-width="8"/>
      <!-- Çizgili tente -->
      <polygon points="74,168 200,72 326,168" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="148,168 200,72 252,168" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="68" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <!-- Minik atlıkarınca atı -->
      <ellipse cx="200" cy="248" rx="46" ry="24" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="222" r="20" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <path d="M 184 236 Q 200 256 216 236" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
    `;
  } else if (rideId === 'ring_toss') {
    art = `
      <ellipse cx="200" cy="336" rx="124" ry="18" fill="#EDE4D8" opacity="0.8"/>
      <rect x="82" y="294" width="236" height="34" rx="14" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- 3 ahşap çubuk -->
      <rect x="122" y="164" width="20" height="132" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <rect x="190" y="138" width="20" height="158" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <rect x="258" y="164" width="20" height="132" rx="9" fill="#E8C58E" stroke="${C}" stroke-width="4.5"/>
      <!-- Renkli halkalar -->
      <ellipse cx="132" cy="272" rx="34" ry="14" fill="none" stroke="#E86F5C" stroke-width="11"/>
      <ellipse cx="200" cy="244" rx="36" ry="14" fill="none" stroke="#6FA9DC" stroke-width="11"/>
      <ellipse cx="200" cy="274" rx="38" ry="14" fill="none" stroke="#78B979" stroke-width="11"/>
      <ellipse cx="268" cy="128" rx="34" ry="14" transform="rotate(-14 268 128)" fill="none" stroke="#F7CE68" stroke-width="11"/>
    `;
  } else if (rideId === 'balloon_bunch') {
    art = `
      <path d="M 134 218 Q 168 276 200 338 M 200 184 L 200 338 M 266 218 Q 232 276 200 338" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="134" cy="158" rx="46" ry="58" fill="#EC8BA4" stroke="${C}" stroke-width="5"/>
      <ellipse cx="266" cy="158" rx="46" ry="58" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="126" rx="50" ry="62" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 180 100 Q 174 114 180 126" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
      <circle cx="200" cy="336" r="10" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
    `;
  } else if (rideId === 'juggling_balls') {
    art = `
      <path d="M 106 236 A 104 104 0 0 1 294 236" fill="none" stroke="#B6C6D6" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
      <circle cx="200" cy="124" r="46" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 164 114 Q 200 140 236 114" fill="none" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="244" r="46" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <circle cx="114" cy="244" r="14" fill="#FFFDF8"/>
      <circle cx="286" cy="244" r="46" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <path d="M 286 220 L 292 238 L 310 240 L 296 252 L 300 268 L 286 258 L 272 268 L 276 252 L 262 240 L 280 238 Z" fill="#FFFDF8"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="346" rx="124" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <!-- Tekerlekler -->
      <circle cx="132" cy="316" r="28" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <circle cx="132" cy="316" r="8" fill="${C}"/>
      <circle cx="268" cy="316" r="28" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <circle cx="268" cy="316" r="8" fill="${C}"/>
      <!-- Kırmızı-beyaz çizgili gövde -->
      <rect x="108" y="196" width="184" height="114" rx="16" fill="#E46F61" stroke="${C}" stroke-width="5"/>
      <rect x="148" y="198" width="26" height="110" fill="#FFFDF8"/>
      <rect x="226" y="198" width="26" height="110" fill="#FFFDF8"/>
      <!-- Patlamış mısır bulutları -->
      <circle cx="152" cy="172" r="26" fill="#FFF6D6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="154" r="30" fill="#FFF9E6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="248" cy="172" r="26" fill="#FFF6D6" stroke="${C}" stroke-width="4.5"/>
      <circle cx="184" cy="184" r="22" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
      <circle cx="222" cy="184" r="22" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${rideId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'unicycle_bear'|'cotton_candy'|'golden_ticket'|'star_megaphone'|'paper_pinwheel'|'confetti_box'} propId
 * @param {string} [uid='p35_cp']
 */
function renderCarnivalPropSvg(propId, uid = 'p35_cp') {
  const id = `${uid}_${propId}`;
  let art = '';

  if (propId === 'unicycle_bear') {
    art = `
      <ellipse cx="200" cy="348" rx="94" ry="15" fill="#EDE4D8" opacity="0.8"/>
      <!-- Tek tekerlek -->
      <circle cx="200" cy="306" r="38" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="306" r="14" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <line x1="200" y1="246" x2="200" y2="306" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <!-- Ayıcık gövdesi & dengedeki kolları -->
      <ellipse cx="200" cy="212" rx="46" ry="50" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <path d="M 156 198 L 100 184 M 244 198 L 300 184" stroke="#C98E62" stroke-width="20" stroke-linecap="round"/>
      <path d="M 156 198 L 100 184 M 244 198 L 300 184" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Baş & minik parti şapkası -->
      <circle cx="164" cy="108" r="18" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
      <circle cx="236" cy="108" r="18" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="134" r="42" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <polygon points="180,96 200,56 220,96" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      ${happyFace(200, 134, 13)}
    `;
  } else if (propId === 'cotton_candy') {
    art = `
      <ellipse cx="200" cy="346" rx="82" ry="14" fill="#EDE4D8" opacity="0.8"/>
      <polygon points="184,236 216,236 206,338 194,338" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="152" cy="186" r="48" fill="#F4A7C1" stroke="${C}" stroke-width="5"/>
      <circle cx="248" cy="186" r="48" fill="#F4A7C1" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="136" r="56" fill="#F8BCD0" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="196" r="52" fill="#F8BCD0"/>
      ${happyFace(200, 174, 16)}
    `;
  } else if (propId === 'golden_ticket') {
    art = `
      <ellipse cx="200" cy="310" rx="134" ry="18" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 68 140 L 332 140 L 332 182 A 22 22 0 0 0 332 226 L 332 268 L 68 268 L 68 226 A 22 22 0 0 0 68 182 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="92" y="160" width="216" height="88" rx="12" fill="none" stroke="#FFF6D6" stroke-width="5" stroke-dasharray="10 8"/>
      <path d="M 200 172 L 210 194 L 234 196 L 216 212 L 220 234 L 200 222 L 180 234 L 184 212 L 166 196 L 190 194 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (propId === 'star_megaphone') {
    art = `
      <ellipse cx="200" cy="336" rx="112" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 142 232 L 164 316 C 168 326 192 324 190 310 L 176 232 Z" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 96 176 L 284 108 L 284 276 L 96 220 Z" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="284" cy="192" rx="20" ry="84" fill="#F7CE68" stroke="${C}" stroke-width="5"/>
      <path d="M 322 152 L 348 138 M 328 192 L 356 192 M 322 232 L 348 246" stroke="#E86F5C" stroke-width="6" stroke-linecap="round"/>
    `;
  } else if (propId === 'paper_pinwheel') {
    art = `
      <line x1="200" y1="184" x2="200" y2="340" stroke="#C98E62" stroke-width="12" stroke-linecap="round"/>
      <line x1="200" y1="184" x2="200" y2="340" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 200 184 L 200 76 C 248 76 266 132 200 184 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 308 184 C 308 232 252 250 200 184 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 200 292 C 152 292 134 236 200 184 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 200 184 L 92 184 C 92 136 148 118 200 184 Z" fill="#78B979" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="184" r="18" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="112" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <rect x="114" y="196" width="172" height="134" rx="18" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <rect x="184" y="196" width="32" height="134" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <rect x="100" y="156" width="200" height="44" rx="14" transform="rotate(-8 200 178)" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <!-- Uçuşan yıldız & konfetiler -->
      <circle cx="146" cy="108" r="10" fill="#F7CE68" stroke="${C}" stroke-width="3"/>
      <circle cx="202" cy="84" r="12" fill="#EC8BA4" stroke="${C}" stroke-width="3"/>
      <circle cx="258" cy="112" r="10" fill="#6FA9DC" stroke="${C}" stroke-width="3"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${propId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'plush_star_prize'|'fair_ribbon'} prizeId
 * @param {string} [uid='p35_pr']
 */
function renderCarnivalPrizeSvg(prizeId, uid = 'p35_pr') {
  const id = `${uid}_${prizeId}`;
  const art =
    prizeId === 'plush_star_prize'
      ? `
      <ellipse cx="200" cy="336" rx="108" ry="16" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 200 72 L 238 150 L 324 162 L 262 222 L 276 308 L 200 268 L 124 308 L 138 222 L 76 162 L 162 150 Z" fill="#F7CE68" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      ${happyFace(200, 198, 16)}
    `
      : `
      <ellipse cx="200" cy="342" rx="96" ry="14" fill="#EDE4D8" opacity="0.8"/>
      <path d="M 164 238 L 138 334 L 178 312 L 196 338 L 202 240 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 236 238 L 262 334 L 222 312 L 204 338 L 198 240 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="176" r="78" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="176" r="56" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <path d="M 200 138 L 210 162 L 236 165 L 216 182 L 222 208 L 200 194 L 178 208 L 184 182 L 164 165 L 190 162 Z" fill="#F5C451" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${prizeId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'pastel_fairground_day'|'lantern_circus_evening'} sceneId
 * @param {string} [uid='p35_sc']
 */
function renderCarnivalSceneSvg(sceneId, uid = 'p35_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'pastel_fairground_day') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Güneşli Pastel Lunapark">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#BDE4F9"/>
          <stop offset="100%" stop-color="#FFF7E6"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_sky)"/>
        <!-- Üçgen şenlik bayrakları -->
        <path d="M 0 110 Q 320 180 640 110 T 1280 110" fill="none" stroke="${C}" stroke-width="4"/>
        <polygon points="140,136 184,142 158,184" fill="#E86F5C" stroke="${C}" stroke-width="3.5"/>
        <polygon points="310,148 354,148 332,190" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
        <polygon points="480,136 524,126 508,172" fill="#78B979" stroke="${C}" stroke-width="3.5"/>
        <polygon points="760,126 804,136 774,174" fill="#6FA9DC" stroke="${C}" stroke-width="3.5"/>
        <polygon points="940,148 984,148 962,190" fill="#EC8BA4" stroke="${C}" stroke-width="3.5"/>
        <polygon points="1110,136 1154,124 1138,170" fill="#A894DB" stroke="${C}" stroke-width="3.5"/>
        <!-- Çayır zemini -->
        <path d="M 0 470 Q 340 420 680 476 T 1280 460 L 1280 720 L 0 720 Z" fill="#A7D698" stroke="${C}" stroke-width="4.5"/>
        <!-- Çizgili Sirk Çadırı -->
        <polygon points="820,478 1000,224 1180,478" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="920,478 1000,224 1080,478" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M 964 478 L 964 388 C 964 362 1036 362 1036 388 L 1036 478 Z" fill="#5B4B44" stroke="${C}" stroke-width="4"/>
        <!-- Oyun alanı yuvası -->
        <ellipse cx="460" cy="596" rx="220" ry="38" fill="#FFF3D6" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Fenerli Akşam Sirk Çadırı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_eve" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#35446B"/>
        <stop offset="60%" stop-color="#596696"/>
        <stop offset="100%" stop-color="#8B8BB4"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_eve)"/>
      <circle cx="1080" cy="118" r="46" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 0 480 Q 380 436 760 486 T 1280 474 L 1280 720 L 0 720 Z" fill="#567C65" stroke="${C}" stroke-width="4.5"/>
      <!-- Işıklı Sirk Çadırı -->
      <polygon points="400,492 640,192 880,492" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="520,492 640,192 760,492" fill="#FFF5DF" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 588 492 L 588 386 C 588 352 692 352 692 386 L 692 492 Z" fill="#FFE69A" stroke="${C}" stroke-width="4.5"/>
      <!-- Sıcak ışık dizisi -->
      <path d="M 100 220 Q 640 310 1180 220" fill="none" stroke="${C}" stroke-width="3.5"/>
      <circle cx="240" cy="252" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="440" cy="274" r="12" fill="#F4A5AE" stroke="${C}" stroke-width="3"/>
      <circle cx="640" cy="282" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
      <circle cx="840" cy="274" r="12" fill="#8CE2C4" stroke="${C}" stroke-width="3"/>
      <circle cx="1040" cy="252" r="12" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_CARNIVAL_PACK35 = {
    CARNIVAL_RIDES_6,
    CARNIVAL_PROPS_6,
    CARNIVAL_PRIZES_2,
    CARNIVAL_SCENES_2,
    playCarouselCue,
    renderCarnivalRideSvg,
    renderCarnivalPropSvg,
    renderCarnivalPrizeSvg,
    renderCarnivalSceneSvg,
  };
}

})();
// ---- 36-kutuphane-dunya-ve-hikayeler (library-world-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Paket 36 — Bobo'nun Kütüphane Ağaç Evi, Dünya Kültürleri & 6 Yeni Hikâye (16 SVG)
 * 4 kütüphane öğesi + 4 dünya dostluk öğesi + 2 adet 16:9 sahne + 6 yeni 4-sahneli hikâye kapağı.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

const LIBRARY_ITEMS_4 = [
  {
    id: 'popup_storybook',
    tr: 'Açılır Masal Kitabı',
    en: 'Pop-Up Storybook',
    cheerTr: 'Sayfayı çevirince masal dünyası canlanıyor!',
    accent: '#6FA9DC',
    noteFreq: 523.25,
  },
  {
    id: 'reading_cushion',
    tr: 'Yumuşak Okuma Minderi',
    en: 'Cozy Reading Cushion',
    cheerTr: 'Pofuduk mindere kurul, hikâye zamanı başlıyor!',
    accent: '#EC8BA4',
    noteFreq: 587.33,
  },
  {
    id: 'colorful_globe',
    tr: 'Dönen Renkli Yerküre',
    en: 'Spinning World Globe',
    cheerTr: 'Parmağını koy, dünyamızda yeni bir ülke keşfet!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'warm_book_lamp',
    tr: 'Sıcacık Okuma Lambası',
    en: 'Warm Reading Lamp',
    cheerTr: 'Yumuşak altın ışık sayfaları sıcacık aydınlatıyor!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
];

const WORLD_FRIENDS_4 = [
  {
    id: 'paper_lantern',
    tr: 'Kırmızı Dilek Feneri',
    en: 'Red Paper Lantern',
    cheerTr: 'Uzak Doğu’dan sıcacık selamlar: Konnichiwa!',
    accent: '#E46F61',
    noteFreq: 659.25,
  },
  {
    id: 'nesting_doll',
    tr: 'Sevimli Minik Matruşka',
    en: 'Friendly Nesting Doll',
    cheerTr: 'İçinden minik sürpriz kardeşler çıkıyor, gülümse!',
    accent: '#EC8BA4',
    noteFreq: 698.46,
  },
  {
    id: 'festive_maraca',
    tr: 'Renkli Ritim Marakası',
    en: 'Colorful Maraca',
    cheerTr: 'Şıkır şıkır! Bütün dünya dostlarıyla ritim tutalım!',
    accent: '#F5C451',
    noteFreq: 783.99,
  },
  {
    id: 'ceramic_teapot',
    tr: 'Çini Desenli Çaydanlık',
    en: 'Tile-Pattern Teapot',
    cheerTr: 'Anadolu’dan mis gibi ıhlamur ve dostluk selamı!',
    accent: '#6FA9DC',
    noteFreq: 880.0,
  },
];

const WORLD_SCENES_2 = [
  {
    id: 'treehouse_book_nook',
    tr: 'Ağaç Ev Okuma Köşesi',
    en: 'Treehouse Book Nook',
    mood: 'day',
    descTr: 'Yeşil yaprakların arasında kitap rafları ve pofuduk minderlerle dolu ağaç ev.',
  },
  {
    id: 'friendship_world_plaza',
    tr: 'Dünya Dostluk Meydanı',
    en: 'World Friendship Plaza',
    mood: 'sunset',
    descTr: 'Rengârenk bayraklar ve müzikle bütün çocukların el ele buluştuğu meydan.',
  },
];

const FESTIVAL_WORLD_TALES_6 = [
  {
    id: 'sandcastle_crab_king',
    titleTr: 'Kumdan Kalenin Yengeç Misafiri',
    titleEn: 'The Sandcastle’s Crab Guest',
    theme: 'beach',
    accent: '#F29B59',
    heroCue: 'Bobo, Pipo ve Pembe Yengeç',
    coverMotif: 'sandcastle',
    choices: [
      { id: 'build_bridge', labelTr: 'Ahşap Köprü Kur', rewardTr: 'Yengeç köprüden neşeyle geçti!' },
      { id: 'shell_door', labelTr: 'Kabuklu Kapı Yap', rewardTr: 'Kapı güneşte sedef gibi parladı!' },
    ],
    scenes: [
      {
        title: 'Altın Kumlar',
        age34: 'Bobo sarı kovasıyla kumu doldurdu. Kocaman bir kale yapıyor!',
        age57: 'Güneşli kum koyunda Bobo ve Pipo kova ile küreklerini alıp en güzel kumdan kaleyi kurmaya başladı.',
        dialogue: 'Bobo: "İşte orta kule! Üstüne de kırmızı bayrağımızı dikelim!"',
        actionHint: 'Bayrağı kulenin tepesine dik',
      },
      {
        title: 'Yan Yan Gelen Dost',
        age34: 'Pembe bir yengeç yan yan geldi ve kaleye gülümsedi!',
        age57: 'Tam kabuklu kapıyı süslerken sevimli pembe bir yengeç tıkır tıkır yürüyerek kalenin önüne geldi.',
        dialogue: 'Yengeç: "Merhaba! Bu harika kalede saklambaç oynayabilir miyim?"',
        actionHint: 'Yengece el salla',
      },
      {
        title: 'Deniz Kabuğu Fısıltısı',
        age34: 'Lulu sarmal deniz kabuğunu kulağına tuttu: "Şuuu! Dalga sesi!"',
        age57: 'Gölgede karpuz dilimlerini yerken Lulu herkese sarmal deniz kabuğundan okyanusun huzurlu sesini dinletti.',
        dialogue: 'Lulu: "Dinle! Deniz bize tatlı bir yaz şarkısı söylüyor!"',
        actionHint: 'Deniz kabuğuna dokun ve dinle',
      },
      {
        title: 'Dalgalara Hoşça Kal',
        age34: 'Gün batımında plajı temiz bıraktılar, denize el salladılar.',
        age57: 'Gün batımı feneri yanarken Bobo ve dostları kova küreklerini toplayıp plajı tertemiz bırakarak eve döndü.',
        dialogue: 'Pipo: "Temiz plaj, tüm deniz dostları için mutlu bir ev!"',
        actionHint: 'Karpuz dilimini paylaş',
      },
    ],
  },
  {
    id: 'seagull_striped_ball',
    titleTr: 'Martı ile Zıplayan Plaj Topu',
    titleEn: 'The Seagull and the Bouncing Beach Ball',
    theme: 'beach',
    accent: '#6FA9DC',
    heroCue: 'Bobo, Toto ve Neşeli Martı',
    coverMotif: 'beachball',
    choices: [
      { id: 'shade_water', labelTr: 'Şemsiye Altında Su İç', rewardTr: 'Herkes serinledi ve enerjisi doldu!' },
      { id: 'duck_splash', labelTr: 'Ördek Simitle Sığ Suda Oyna', rewardTr: 'Neşeli su damlaları sıçradı!' },
    ],
    scenes: [
      {
        title: 'Rüzgârlı Top',
        age34: 'Çizgili plaj topu zıpladı, rüzgârla kumda yuvarlandı!',
        age57: 'Bobo ve Toto paslaşırken neşeli bir yaz rüzgârı çizgili plaj topunu kıyıya doğru yuvarladı.',
        dialogue: 'Toto: "Hop! Topumuz maceraya çıktı, yakalayalım!"',
        actionHint: 'Plaj topuna dokun ve zıplat',
      },
      {
        title: 'Martının Yardımı',
        age34: 'Şapkalı martı geldi, topu yumuşacık geri itti!',
        age57: 'Denizci şapkalı Neşeli Martı süzülerek kondu ve topu gagasıyla nazikçe Bobo’nun önüne yuvarladı.',
        dialogue: 'Martı: "Viiik! İşte topunuz geldi, birlikte oynayalım mı?"',
        actionHint: 'Martıya teşekkür et',
      },
      {
        title: 'Gölge Molası',
        age34: 'Güneş sıcacık! Şemsiyenin altında serin su içtiler.',
        age57: 'Çok koşunca Bobo çizgili plaj şemsiyesinin altında serinleme molası verip güneş kremi ve su hatırlatması yaptı.',
        dialogue: 'Bobo: "Gölge ve su bizi oyun boyunca zinde tutar!"',
        actionHint: 'Plaj şemsiyesini aç',
      },
      {
        title: 'Denizyıldızı Hatırası',
        age34: 'Gülümseyen denizyıldızına el sallayıp günü alkışladılar!',
        age57: 'Sığ suda ördek simidiyle oynadıktan sonra denizyıldızına dokunmadan sevgiyle selam verip gülümsediler.',
        dialogue: 'Toto: "Bugün deniz kenarında harika bir gün geçirdik!"',
        actionHint: 'Denizyıldızına el salla',
      },
    ],
  },
  {
    id: 'pastel_ferris_view',
    titleTr: 'Dönme Dolaptan Kasaba Manzarası',
    titleEn: 'Town View from the Ferris Wheel',
    theme: 'carnival',
    accent: '#EC8BA4',
    heroCue: 'Bobo, Lulu ve Ayıcık',
    coverMotif: 'ferris',
    choices: [
      { id: 'wave_town', labelTr: 'Yukarıdan Kasabaya El Salla', rewardTr: 'Aşağıdaki herkes geri el salladı!' },
      { id: 'spin_pinwheel', labelTr: 'Rüzgâr Fırıldağına Üfle', rewardTr: 'Fırıldak gökkuşağı gibi döndü!' },
    ],
    scenes: [
      {
        title: 'Altın Bilet',
        age34: 'Lunapark açıldı! Bobo altın biletini gösterip içeri girdi.',
        age57: 'Renkli bayrakların dalgalandığı pastel lunaparkta Bobo ve Lulu altın şenlik biletleriyle ilk durağa geldi.',
        dialogue: 'Bobo: "Bak Lulu! Dönme dolabın kabinleri şeker gibi renkli!"',
        actionHint: 'Altın bileti göster',
      },
      {
        title: 'Yavaşça Gökyüzüne',
        age34: 'Kabin yavaşça yükseldi. Bütün ağaçlar minik görünüyor!',
        age57: 'Kabin nazikçe yukarı çıkarken Lulu biraz heyecanlandı ama Bobo ile derin nefes alınca manzaraya hayran kaldı.',
        dialogue: 'Lulu: "Vay canına! İyilik Ağacı ve kasaba buradan harika görünüyor!"',
        actionHint: 'Dönme dolabı çevir',
      },
      {
        title: 'Halka Oyunu & Patlamış Mısır',
        age34: 'Bobo renkli halkayı attı! Patlamış mısırlar pat pat açıldı.',
        age57: 'Aşağı inince halka atma oyununda birbirlerini alkışladılar ve patlamış mısır arabasından sıcacık mısır paylaştılar.',
        dialogue: 'Bobo: "Önemli olan hep birlikte kahkaha atmak!"',
        actionHint: 'Renkli halkayı fırlat',
      },
      {
        title: 'Peluş Yıldız Ödülü',
        age34: 'Gülümseyen peluş yıldızı sırayla kucaklayıp mutlu oldular!',
        age57: 'Günün sonunda kazandıkları peluş yıldızı ağaç evin okuma köşesine koymaya karar verdiler.',
        dialogue: 'Lulu: "Bu lunaparkta her oyun sevgi dolu!"',
        actionHint: 'Peluş yıldıza sarıl',
      },
    ],
  },
  {
    id: 'unicycle_bear_circus',
    titleTr: 'Bisikletli Ayıcığın Neşe Gösterisi',
    titleEn: 'The Unicycle Bear’s Joy Show',
    theme: 'carnival',
    accent: '#E86F5C',
    heroCue: 'Bobo, Pipo ve Bisikletli Ayıcık',
    coverMotif: 'circus',
    choices: [
      { id: 'clap_rhythm', labelTr: 'Alkışla Ritim Tut', rewardTr: 'Ayıcık üç topu havada yakaladı!' },
      { id: 'open_confetti', labelTr: 'Konfeti Kutusunu Aç', rewardTr: 'Çadır yıldızlarla doldu!' },
    ],
    scenes: [
      {
        title: 'Fenerli Sirk Çadırı',
        age34: 'Akşam ışıkları yandı! Çizgili çadırda müzik başladı.',
        age57: 'Sıcak ampullerle süslü sirk çadırında yıldızlı megafondan neşeli bir anons duyuldu: Gösteri başlıyor!',
        dialogue: 'Megafon: "Hoş geldiniz minik dostlar! Alkışlarınız hazır mı?"',
        actionHint: 'Megafona dokun ve anons yap',
      },
      {
        title: 'Jonglör Toplar',
        age34: 'Ayıcık tek tekerlekli bisiklette! Bir top düştü, herkes gülümsedi.',
        age57: 'Bisikletli Ayıcık üç renkli topla jonglörlük yaparken bir top yuvarlandı ama Pipo hemen alkışlayıp moral verdi.',
        dialogue: 'Pipo: "Hiç sorun değil ayıcık! Tekrar dene, yapabilirsin!"',
        actionHint: 'Jonglör toplarını havaya at',
      },
      {
        title: 'Büyük Başarı!',
        age34: 'Hop bir, hop iki, hop üç! Ayıcık bütün topları yakaladı!',
        age57: 'Dostlarının desteğiyle gülümseyen ayıcık üç topu da havada dans ettirerek harika bir gösteri yaptı.',
        dialogue: 'Ayıcık: "Bana inandığınız için teşekkürler arkadaşlar!"',
        actionHint: 'Alkışla ve yıldız çıkar',
      },
      {
        title: 'Pamuk Şeker & Fırıldak',
        age34: 'Sürpriz konfeti kutusu açıldı, herkes neşeyle dans etti!',
        age57: 'Gösteri bitince sürpriz konfeti kutusundan yıldızlar uçuştu; herkes altın neşe kurdelesini taktı.',
        dialogue: 'Bobo: "Pes etmemek en büyük süper güç!"',
        actionHint: 'Konfeti kutusunu aç',
      },
    ],
  },
  {
    id: 'treehouse_popup_book',
    titleTr: 'Ağaç Evdeki Sihirli Açılır Kitap',
    titleEn: 'The Magic Pop-Up Book in the Treehouse',
    theme: 'library',
    accent: '#78B979',
    heroCue: 'Bobo, Pipo, Lulu ve Toto',
    coverMotif: 'library',
    choices: [
      { id: 'turn_page', labelTr: 'Yeni Sayfayı Çevir', rewardTr: 'Kitaptan yıldızlı bir orman açıldı!' },
      { id: 'lamp_glow', labelTr: 'Okuma Lambasını Yak', rewardTr: 'Ağaç ev sıcacık altın ışıkla doldu!' },
    ],
    scenes: [
      {
        title: 'Yapraklı Ağaç Ev',
        age34: 'Bobo pofuduk pembe mindere oturdu. Elinde büyük bir kitap var!',
        age57: 'Yeşil yaprakların arasındaki ağaç ev kütüphanesinde dört dost yağmurlu bir öğleden sonra bir araya geldi.',
        dialogue: 'Bobo: "Bugün açılır masal kitabımızı birlikte okuyalım mı?"',
        actionHint: 'Okuma minderine otur',
      },
      {
        title: 'Canlanan Sayfalar',
        age34: 'Sayfa açıldı! İçinden kağıt dağlar ve bulutlar yükseldi!',
        age57: 'İlk sayfayı çevirdiklerinde kâğıttan minik bir şato ve gökkuşağı köprüsü havaya yükseldi; herkes hayran kaldı.',
        dialogue: 'Lulu: "Her kitap yeni bir maceraya açılan kapı gibi!"',
        actionHint: 'Açılır kitaba dokun',
      },
      {
        title: 'Sırayla Hikâye Anlatma',
        age34: 'Toto bir cümle söyledi, Pipo devam ettirdi! Çok komik oldu!',
        age57: 'Okuma lambasının sıcak ışığında her arkadaş hikâyeye kendi hayalinden bir cümle ekleyerek yeni bir masal uydurdu.',
        dialogue: 'Toto: "Ve sonra uçan kaplumbağa bulutlardan çilek topladı!"',
        actionHint: 'Okuma lambasını parlat',
      },
      {
        title: 'Kitaplara Sevgi',
        age34: 'Kitabı dikkatlice kapatıp rafa koydular. Yarın yine okuyacaklar!',
        age57: 'Masal bitince açılır kitabı nazikçe kapatıp ağaç evin ahşap rafına yerleştirdiler ve birbirlerine sarıldılar.',
        dialogue: 'Bobo: "Okumak hayal gücümüzü kanatlandırır!"',
        actionHint: 'Kitabı rafa yerleştir',
      },
    ],
  },
  {
    id: 'world_friendship_festival',
    titleTr: 'Yerküredeki Dostluk Bayramı',
    titleEn: 'The Friendship Festival Around the Globe',
    theme: 'world',
    accent: '#9D88D6',
    heroCue: 'Bobo ve Dünya Dostları',
    coverMotif: 'world',
    choices: [
      { id: 'shake_maraca', labelTr: 'Renkli Marakayı Salla', rewardTr: 'Meydanda neşeli dans ritmi başladı!' },
      { id: 'light_lantern', labelTr: 'Kırmızı Feneri Yak', rewardTr: 'Sıcak dostluk ışığı her yeri sardı!' },
    ],
    scenes: [
      {
        title: 'Dönen Yerküre',
        age34: 'Bobo renkli yerküreyi çevirdi! Dünyada pek çok güzel ülke var!',
        age57: 'Ağaç evde dönen renkli yerküreye bakan Bobo, dünyanın dört bir yanındaki çocukların oyunlarını merak etti.',
        dialogue: 'Bobo: "Merhaba, Hello, Konnichiwa, Hola! Ne çok güzel selam var!"',
        actionHint: 'Renkli yerküreyi döndür',
      },
      {
        title: 'Fener & Matruşka',
        age34: 'Kırmızı fener parladı, matruşkanın içinden minik kardeşi çıktı!',
        age57: 'Dünya Dostluk Meydanında kırmızı kâğıt fenerler asıldı; sevimli matruşka bebeği açılınca içinden minik gülümseyen kardeşleri çıktı.',
        dialogue: 'Pipo: "Farklı kültürlerin hepsi birbirinden renkli ve güzel!"',
        actionHint: 'Matruşkaya dokun',
      },
      {
        title: 'Maraka & Çini Çaydanlık',
        age34: 'Şıkır şıkır maraka çalıyor! Çini çaydanlıktan ıhlamur ikramı var!',
        age57: 'Renkli marakalarla neşeli bir ritim tutulurken çini desenli çaydanlıktan sıcacık meyve çayı ikram edildi.',
        dialogue: 'Lulu: "Müzik ve gülümseme bütün dünyanın ortak dili!"',
        actionHint: 'Marakayı salla',
      },
      {
        title: 'El Ele Dünya Şarkısı',
        age34: 'Bütün çocuklar gökyüzünün altında el ele şarkı söyledi!',
        age57: 'Gün batımında fenerlerin ışığında tüm dostlar el ele tutuşup barış, sevgi ve arkadaşlık şarkısı söyledi.',
        dialogue: 'Bobo: "Dünya hep birlikte paylaştıkça daha güzel!"',
        actionHint: 'Dostluk fenerini parlat',
      },
    ],
  },
];

/**
 * @param {string} id
 */
function getFestivalWorldTaleById(id) {
  return FESTIVAL_WORLD_TALES_6.find((t) => t.id === id) || FESTIVAL_WORLD_TALES_6[0];
}

/**
 * Web Audio ile sıcak kalimba / hikâye çanı tınısı çalar.
 * @param {number} [freq=587.33]
 */
function playStoryChimeCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.2, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.085);
      gain.gain.setValueAtTime(0.001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.44);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.46);
    });
    /* ortak ses bağlamı kapatılmaz */
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'popup_storybook'|'reading_cushion'|'colorful_globe'|'warm_book_lamp'} itemId
 * @param {string} [uid='p36_li']
 */
function renderLibraryItemSvg(itemId, uid = 'p36_li') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'popup_storybook') {
    art = `
      <ellipse cx="200" cy="330" rx="134" ry="18" fill="#EAE0D1" opacity="0.8"/>
      <!-- Açık kitap sayfaları -->
      <path d="M 68 232 Q 134 206 200 236 Q 266 206 332 232 L 318 314 Q 260 290 200 314 Q 140 290 82 314 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="200" y1="236" x2="200" y2="314" stroke="${C}" stroke-width="4.5"/>
      <!-- Kitaptan yükselen kâğıt gökkuşağı & şato -->
      <path d="M 122 216 A 78 78 0 0 1 278 216" fill="none" stroke="#E86F5C" stroke-width="10" stroke-linecap="round"/>
      <path d="M 136 216 A 64 64 0 0 1 264 216" fill="none" stroke="#F7CE68" stroke-width="10" stroke-linecap="round"/>
      <path d="M 150 216 A 50 50 0 0 1 250 216" fill="none" stroke="#6FA9DC" stroke-width="10" stroke-linecap="round"/>
      <polygon points="172,226 200,164 228,226" fill="#A894DB" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="116" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (itemId === 'reading_cushion') {
    art = `
      <ellipse cx="200" cy="328" rx="132" ry="18" fill="#EAE0D1" opacity="0.8"/>
      <path d="M 88 134 C 144 114 256 114 312 134 C 330 186 330 246 312 296 C 256 318 144 318 88 296 C 70 246 70 186 88 134 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="84" cy="130" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="316" cy="130" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="84" cy="300" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="316" cy="300" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 200 170 L 210 194 L 236 196 L 216 214 L 222 238 L 200 226 L 178 238 L 184 214 L 164 196 L 190 194 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'colorful_globe') {
    art = `
      <ellipse cx="200" cy="346" rx="102" ry="15" fill="#EAE0D1" opacity="0.8"/>
      <!-- Ahşap ayak -->
      <path d="M 142 336 L 258 336 L 236 306 L 164 306 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="200" y1="274" x2="200" y2="306" stroke="${C}" stroke-width="7"/>
      <path d="M 118 96 A 104 104 0 0 0 264 258" fill="none" stroke="#C98E62" stroke-width="10" stroke-linecap="round"/>
      <!-- Yerküre -->
      <circle cx="200" cy="176" r="88" fill="#78BEE0" stroke="${C}" stroke-width="5"/>
      <!-- Kıtalar -->
      <path d="M 140 138 C 164 120 194 134 186 164 C 178 186 146 190 136 168 Z" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 214 146 C 242 132 272 154 260 186 C 246 214 210 202 214 176 Z" fill="#92C98A" stroke="${C}" stroke-width="4"/>
      <path d="M 170 218 C 194 206 226 220 212 246 C 196 258 164 242 170 218 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="346" rx="96" ry="15" fill="#EAE0D1" opacity="0.8"/>
      <!-- Sıcak ışık halesi -->
      <polygon points="104,226 296,226 332,336 68,336" fill="#FCE59B" opacity="0.32"/>
      <!-- Lamba ayağı -->
      <rect x="148" y="314" width="104" height="24" rx="12" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="216" x2="200" y2="314" stroke="#8C6245" stroke-width="12" stroke-linecap="round"/>
      <!-- Abajur -->
      <path d="M 134 108 L 266 108 L 298 226 L 102 226 Z" fill="#F7CE68" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 114 202 Q 200 216 286 202" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
      <line x1="242" y1="226" x2="242" y2="262" stroke="${C}" stroke-width="4"/>
      <circle cx="242" cy="268" r="8" fill="#E86F5C" stroke="${C}" stroke-width="3.5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'paper_lantern'|'nesting_doll'|'festive_maraca'|'ceramic_teapot'} friendId
 * @param {string} [uid='p36_wf']
 */
function renderWorldFriendSvg(friendId, uid = 'p36_wf') {
  const id = `${uid}_${friendId}`;
  let art = '';

  if (friendId === 'paper_lantern') {
    art = `
      <circle cx="200" cy="196" r="118" fill="#FCE29C" opacity="0.34"/>
      <line x1="200" y1="64" x2="200" y2="104" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="200" cy="196" rx="92" ry="82" fill="#E46F61" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="196" rx="54" ry="82" fill="none" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <rect x="156" y="102" width="88" height="22" rx="8" fill="#F5C451" stroke="${C}" stroke-width="4.5"/>
      <rect x="156" y="268" width="88" height="22" rx="8" fill="#F5C451" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 290 L 200 340 M 188 304 L 182 338 M 212 304 L 218 338" stroke="#F5C451" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="200" cy="196" r="24" fill="#FCE59B" stroke="${C}" stroke-width="3.5"/>
    `;
  } else if (friendId === 'nesting_doll') {
    art = `
      <ellipse cx="200" cy="342" rx="102" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Ahşap gövde -->
      <path d="M 122 254 C 122 196 144 172 152 146 C 156 102 174 86 200 86 C 226 86 244 102 248 146 C 256 172 278 196 278 254 C 278 312 246 336 200 336 C 154 336 122 312 122 254 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5"/>
      <!-- Başörtüsü içi yüz -->
      <circle cx="200" cy="144" r="34" fill="#FFF3E0" stroke="${C}" stroke-width="4"/>
      <path d="M 170 130 Q 200 110 230 130" fill="#8C5B3E" stroke="${C}" stroke-width="3.5"/>
      ${happyFace(200, 144, 11)}
      <!-- Önlük & Çiçek -->
      <ellipse cx="200" cy="258" rx="48" ry="52" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="258" r="18" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
      <circle cx="200" cy="236" r="10" fill="#6FA9DC"/>
      <circle cx="200" cy="280" r="10" fill="#6FA9DC"/>
      <circle cx="178" cy="258" r="10" fill="#78B979"/>
      <circle cx="222" cy="258" r="10" fill="#78B979"/>
    `;
  } else if (friendId === 'festive_maraca') {
    art = `
      <ellipse cx="200" cy="338" rx="108" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Sap -->
      <path d="M 192 222 L 130 318 C 122 330 104 318 112 306 L 174 210 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Maraka başı -->
      <ellipse cx="224" cy="166" rx="76" ry="64" transform="rotate(-32 224 166)" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <path d="M 164 146 Q 224 176 286 154" fill="none" stroke="#E86F5C" stroke-width="12" stroke-linecap="round"/>
      <path d="M 180 182 Q 232 204 282 186" fill="none" stroke="#6FA9DC" stroke-width="10" stroke-linecap="round"/>
      <!-- Ritim çizgileri -->
      <path d="M 118 122 Q 108 140 120 158 M 304 114 Q 320 134 308 156" fill="none" stroke="#78B979" stroke-width="5.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="338" rx="116" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Emzik & Kulp -->
      <path d="M 122 224 C 76 218 68 176 86 152 C 96 172 108 192 128 196" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 276 196 C 328 196 328 282 274 282" fill="none" stroke="#6FA9DC" stroke-width="16" stroke-linecap="round"/>
      <path d="M 276 196 C 328 196 328 282 274 282" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="246" rx="84" ry="74" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <!-- Çini lale deseni -->
      <path d="M 174 246 C 174 214 200 206 200 226 C 200 206 226 214 226 246 C 226 274 212 284 200 284 C 188 284 174 274 174 246 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <!-- Kapak -->
      <ellipse cx="200" cy="176" rx="54" ry="18" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="152" r="14" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${friendId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'treehouse_book_nook'|'friendship_world_plaza'} sceneId
 * @param {string} [uid='p36_sc']
 */
function renderWorldSceneSvg(sceneId, uid = 'p36_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'treehouse_book_nook') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ağaç Ev Okuma Köşesi">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DF"/>
          <stop offset="100%" stop-color="#F2DFBE"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_bg)"/>
        <!-- Ahşap duvar çizgileri -->
        <line x1="0" y1="160" x2="1280" y2="160" stroke="#DFC6A1" stroke-width="3"/>
        <line x1="0" y1="320" x2="1280" y2="320" stroke="#DFC6A1" stroke-width="3"/>
        <!-- Yuvarlak ağaç penceresi -->
        <circle cx="640" cy="258" r="146" fill="#BDE4F9" stroke="#B67C52" stroke-width="18"/>
        <circle cx="640" cy="258" r="146" fill="none" stroke="${C}" stroke-width="5"/>
        <circle cx="574" cy="214" r="36" fill="#8CC57D" stroke="${C}" stroke-width="4"/>
        <circle cx="716" cy="224" r="40" fill="#78B979" stroke="${C}" stroke-width="4"/>
        <!-- Sol ve sağ kitap rafları -->
        <rect x="86" y="184" width="260" height="24" rx="8" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="114" y="114" width="34" height="68" rx="6" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
        <rect x="154" y="124" width="32" height="58" rx="6" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
        <rect x="192" y="108" width="36" height="74" rx="6" fill="#78B979" stroke="${C}" stroke-width="4"/>
        <rect x="934" y="184" width="260" height="24" rx="8" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="974" y="118" width="36" height="64" rx="6" fill="#A894DB" stroke="${C}" stroke-width="4"/>
        <rect x="1016" y="108" width="34" height="74" rx="6" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
        <!-- Zemin & okuma halısı -->
        <rect x="0" y="514" width="1280" height="206" fill="#D5A678" stroke="${C}" stroke-width="4.5"/>
        <ellipse cx="640" cy="614" rx="340" ry="54" fill="#F2D7B4" stroke="${C}" stroke-width="4" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dünya Dostluk Meydanı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_plaza" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4C7F5"/>
        <stop offset="55%" stop-color="#F8DCE4"/>
        <stop offset="100%" stop-color="#FFF5DE"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_plaza)"/>
      <circle cx="640" cy="214" r="78" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
      <!-- Renkli dostluk kemeri -->
      <path d="M 220 480 A 420 340 0 0 1 1060 480" fill="none" stroke="#E86F5C" stroke-width="18" stroke-linecap="round"/>
      <path d="M 250 480 A 390 310 0 0 1 1030 480" fill="none" stroke="#F7CE68" stroke-width="18" stroke-linecap="round"/>
      <path d="M 280 480 A 360 280 0 0 1 1000 480" fill="none" stroke="#78B979" stroke-width="18" stroke-linecap="round"/>
      <path d="M 310 480 A 330 250 0 0 1 970 480" fill="none" stroke="#6FA9DC" stroke-width="18" stroke-linecap="round"/>
      <!-- Meydan zemini -->
      <path d="M 0 476 Q 360 444 720 482 T 1280 472 L 1280 720 L 0 720 Z" fill="#F6E6CA" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="602" rx="280" ry="44" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
    </g>
  </svg>`;
}

/**
 * 6 yeni hikâye kapağı SVG üretici (400x400)
 * @param {string} taleId
 * @param {string} [uid='p36_cov']
 */
function renderFestivalWorldCoverSvg(taleId, uid = 'p36_cov') {
  const tale = getFestivalWorldTaleById(taleId);
  const id = `${uid}_${tale.id}`;
  let motif = '';

  if (tale.coverMotif === 'sandcastle') {
    motif = `
      <path d="M 122 294 L 136 164 L 264 164 L 278 294 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 126 164 L 126 134 L 160 134 L 160 150 L 184 150 L 184 134 L 216 134 L 216 150 L 240 150 L 240 134 L 274 134 L 274 164 Z" fill="#F0D2A2" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 176 294 L 176 238 C 176 218 224 218 224 238 L 224 294 Z" fill="#EC8BA4" stroke="${C}" stroke-width="4.5"/>
      <line x1="200" y1="92" x2="200" y2="134" stroke="${C}" stroke-width="5"/>
      <polygon points="200,92 248,108 200,124" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'beachball') {
    motif = `
      <circle cx="200" cy="200" r="88" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 200 112 C 156 144 156 256 200 288 C 142 288 112 246 112 200 C 112 154 142 112 200 112 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 112 C 244 144 244 256 200 288 C 258 288 288 246 288 200 C 288 154 258 112 200 112 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="200" r="22" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'ferris') {
    motif = `
      <path d="M 146 306 L 200 190 L 254 306" fill="none" stroke="#8C6A54" stroke-width="8" stroke-linecap="round"/>
      <circle cx="200" cy="190" r="78" fill="none" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="112" r="14" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
      <circle cx="268" cy="152" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="268" cy="228" r="14" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="268" r="14" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <circle cx="132" cy="228" r="14" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="132" cy="152" r="14" fill="#A894DB" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="190" r="16" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'circus') {
    motif = `
      <polygon points="104,292 200,114 296,292" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="156,292 200,114 244,292" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 178 292 L 178 238 C 178 220 222 220 222 238 L 222 292 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="108" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'library') {
    motif = `
      <path d="M 96 228 Q 148 206 200 232 Q 252 206 304 228 L 292 296 Q 246 276 200 296 Q 154 276 108 296 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 136 214 A 64 64 0 0 1 264 214" fill="none" stroke="#78B979" stroke-width="10" stroke-linecap="round"/>
      <path d="M 152 214 A 48 48 0 0 1 248 214" fill="none" stroke="#F7CE68" stroke-width="10" stroke-linecap="round"/>
      <circle cx="200" cy="126" r="16" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    motif = `
      <circle cx="200" cy="196" r="82" fill="#78BEE0" stroke="${C}" stroke-width="5"/>
      <path d="M 148 164 C 170 148 196 164 188 188 C 180 206 152 206 144 188 Z" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 214 176 C 238 164 264 182 252 212 C 240 236 210 224 214 198 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 114 298 L 286 298" stroke="#E86F5C" stroke-width="8" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${tale.titleTr}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">
      <rect x="24" y="24" width="352" height="352" rx="38" fill="${tale.accent}" opacity="0.22" stroke="${C}" stroke-width="5"/>
      <rect x="40" y="40" width="320" height="320" rx="28" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_FESTIVAL_WORLD_PACK36 = {
    LIBRARY_ITEMS_4,
    WORLD_FRIENDS_4,
    WORLD_SCENES_2,
    FESTIVAL_WORLD_TALES_6,
    getFestivalWorldTaleById,
    playStoryChimeCue,
    renderLibraryItemSvg,
    renderWorldFriendSvg,
    renderWorldSceneSvg,
    renderFestivalWorldCoverSvg,
  };
}

})();
// ---- 37-sicak-firin-ve-pastane (warm-bakery-patisserie.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 37
 * Bobo'nun Sıcak Fırını & Masal Pastanesi (16 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="in" result="clippedNoise"/>
    <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply"/>
  </filter>
`;

const WRAP_ICON = (id, inner, bgFill = '#FFF6EA', ringFill = '#F3DFC5') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <radialGradient id="${id}_glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect x="12" y="12" width="216" height="216" rx="46" fill="url(#${id}_glow)" stroke="${ringFill}" stroke-width="4"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_SCENE = (id, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFE9C8"/>
      <stop offset="55%" stop-color="#FFF5E6"/>
      <stop offset="100%" stop-color="#F6DFC2"/>
    </linearGradient>
    <linearGradient id="${id}_wood" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#E7BA8A"/>
      <stop offset="100%" stop-color="#CFA06F"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const BAKERY_TREATS_6 = [
  {
    id: 'sesame_simit',
    tr: 'Susamlı Simit',
    en: 'Sesame Simit',
    aroma: 'Çıtır & Sıcak',
    accent: '#E3A45B',
    noteFreq: 523.25,
    storyCue: 'Fırından taze çıktı, çıtır susamlar dans ediyor!',
    svgFile: 'bakery-treat-sesame-simit.svg',
  },
  {
    id: 'berry_cupcake',
    tr: 'Çilekli Kapkek',
    en: 'Berry Cupcake',
    aroma: 'Tatlı & Yumuşak',
    accent: '#F09BA8',
    noteFreq: 587.33,
    storyCue: 'Pembe krema tepesinde minik bir çilek gülümsüyor!',
    svgFile: 'bakery-treat-berry-cupcake.svg',
  },
  {
    id: 'smiling_croissant',
    tr: 'Gülümseyen Kruvasan',
    en: 'Smiling Croissant',
    aroma: 'Tereyağlı & Kat Kat',
    accent: '#E9B168',
    noteFreq: 659.25,
    storyCue: 'Hilal gibi kıvrılmış, sabah güneşi kadar sıcacık!',
    svgFile: 'bakery-treat-smiling-croissant.svg',
  },
  {
    id: 'cookie_friend',
    tr: 'Tarçınlı Kurabiye',
    en: 'Cinnamon Cookie',
    aroma: 'Tarçınlı & Neşeli',
    accent: '#D69964',
    noteFreq: 698.46,
    storyCue: 'Küçük kakao damlalarıyla paylaşmaya hazır!',
    svgFile: 'bakery-treat-cookie-friend.svg',
  },
  {
    id: 'warm_bread_loaf',
    tr: 'Köy Ekmeği',
    en: 'Warm Bread Loaf',
    aroma: 'Doyurucu & Mis',
    accent: '#D89E63',
    noteFreq: 783.99,
    storyCue: 'Üstünden incecik sıcak buhar yükseliyor.',
    svgFile: 'bakery-treat-warm-bread-loaf.svg',
  },
  {
    id: 'fruit_tart',
    tr: 'Meyveli Tartolet',
    en: 'Fruit Tart',
    aroma: 'Meyveli & Ferah',
    accent: '#F3B46C',
    noteFreq: 880.0,
    storyCue: 'Yaban mersini, şeftali ve kivi renk şöleni!',
    svgFile: 'bakery-treat-fruit-tart.svg',
  },
];

const BAKERY_TOOLS_6 = [
  {
    id: 'rolling_pin',
    tr: 'Ahşap Merdane',
    en: 'Wooden Rolling Pin',
    action: 'Hamuru Nazikçe Aç',
    accent: '#D7A474',
    noteFreq: 440.0,
    svgFile: 'bakery-tool-rolling-pin.svg',
  },
  {
    id: 'balloon_whisk',
    tr: 'Çırpıcı Tel',
    en: 'Balloon Whisk',
    action: 'Kremayı Köpürt',
    accent: '#9AB8C2',
    noteFreq: 493.88,
    svgFile: 'bakery-tool-balloon-whisk.svg',
  },
  {
    id: 'piping_bag',
    tr: 'Krema Torbası',
    en: 'Piping Bag',
    action: 'Yıldız Süsleme Yap',
    accent: '#F1A4B4',
    noteFreq: 554.37,
    svgFile: 'bakery-tool-piping-bag.svg',
  },
  {
    id: 'oven_peel',
    tr: 'Fırın Küreği',
    en: 'Wooden Oven Peel',
    action: 'Ekmeği Güvenle Çıkar',
    accent: '#C99663',
    noteFreq: 622.25,
    svgFile: 'bakery-tool-oven-peel.svg',
  },
  {
    id: 'oven_mitt',
    tr: 'Fırın Eldiveni',
    en: 'Quilted Oven Mitt',
    action: 'Minik Elleri Koru',
    accent: '#E88C7D',
    noteFreq: 659.25,
    svgFile: 'bakery-tool-oven-mitt.svg',
  },
  {
    id: 'flour_sifter',
    tr: 'Un Eleği',
    en: 'Flour Sifter',
    action: 'Kar Gibi Un Ele',
    accent: '#9FC4B5',
    noteFreq: 739.99,
    svgFile: 'bakery-tool-flour-sifter.svg',
  },
];

const BAKERY_EXTRAS_2 = [
  {
    id: 'ribbon_pastry_box',
    tr: 'Kurdeleli Pasta Kutusu',
    en: 'Ribbon Pastry Box',
    subtitle: 'Arkadaşına Hediye Paketi',
    accent: '#F4A9B8',
    noteFreq: 783.99,
    svgFile: 'bakery-extra-ribbon-pastry-box.svg',
  },
  {
    id: 'milk_pitcher',
    tr: 'Sıcak Süt Sürahisi',
    en: 'Warm Milk Pitcher',
    subtitle: 'Kurabiyenin En İyi Dostu',
    accent: '#9BC1D8',
    noteFreq: 880.0,
    svgFile: 'bakery-extra-milk-pitcher.svg',
  },
];

const BAKERY_SCENES_2 = [
  {
    id: 'warm_morning_bakery',
    tr: 'Bobo’nun Sabah Fırını',
    en: 'Bobo Warm Morning Bakery',
    mood: 'Sabah Güneşi & Taş Fırın',
    svgFile: 'bakery-scene-warm-morning-bakery.svg',
  },
  {
    id: 'garden_pastry_terrace',
    tr: 'Çiçekli Pastane Terası',
    en: 'Flower Pastry Terrace',
    mood: 'Bahçede Paylaşım Sofrası',
    svgFile: 'bakery-scene-garden-pastry-terrace.svg',
  },
];

function renderBakeryTreatSvg(id) {
  switch (id) {
    case 'sesame_simit':
      return WRAP_ICON(
        'p37_simit',
        `
        <ellipse cx="120" cy="186" rx="64" ry="12" fill="#E9D2B5"/>
        <path d="M120 50 C162 50 192 80 192 122 C192 164 162 192 120 192 C78 192 48 164 48 122 C48 80 78 50 120 50 Z M120 84 C98 84 82 100 82 122 C82 144 98 158 120 158 C142 158 158 144 158 122 C158 100 142 84 120 84 Z" fill="#E3A154" stroke="#3D322C" stroke-width="5.5" fill-rule="evenodd"/>
        <path d="M72 86 C86 68 106 60 126 62" fill="none" stroke="#F6CE8E" stroke-width="7"/>
        <path d="M158 76 C174 92 180 112 178 134" fill="none" stroke="#C8813B" stroke-width="5"/>
        <path d="M62 134 C66 156 84 174 106 178" fill="none" stroke="#C8813B" stroke-width="5"/>
        <path d="M90 68 L98 78 M124 58 L128 70 M156 72 L148 82 M174 102 L164 108 M174 140 L162 138 M148 172 L142 162 M114 182 L116 170 M80 166 L88 158 M62 132 L72 130 M64 96 L76 102" stroke="#3D322C" stroke-width="3.5" opacity="0.45"/>
        <g fill="#FFF5DA" stroke="#3D322C" stroke-width="1.8">
          <ellipse cx="104" cy="68" rx="4.5" ry="2.4" transform="rotate(-24 104 68)"/>
          <ellipse cx="138" cy="67" rx="4.5" ry="2.4" transform="rotate(18 138 67)"/>
          <ellipse cx="166" cy="92" rx="4.5" ry="2.4" transform="rotate(52 166 92)"/>
          <ellipse cx="172" cy="126" rx="4.5" ry="2.4" transform="rotate(86 172 126)"/>
          <ellipse cx="154" cy="160" rx="4.5" ry="2.4" transform="rotate(-40 154 160)"/>
          <ellipse cx="122" cy="174" rx="4.5" ry="2.4"/>
          <ellipse cx="88" cy="162" rx="4.5" ry="2.4" transform="rotate(35 88 162)"/>
          <ellipse cx="66" cy="126" rx="4.5" ry="2.4" transform="rotate(80 66 126)"/>
          <ellipse cx="74" cy="90" rx="4.5" ry="2.4" transform="rotate(-48 74 90)"/>
        </g>
        <path d="M98 38 C94 30 100 24 96 18 M122 34 C118 26 124 20 120 14 M144 40 C140 32 146 26 142 20" fill="none" stroke="#D89B63" stroke-width="3.2" opacity="0.7"/>
        `,
        '#FFF6E8',
        '#F2D9B8'
      );

    case 'berry_cupcake':
      return WRAP_ICON(
        'p37_cupcake',
        `
        <ellipse cx="120" cy="192" rx="58" ry="11" fill="#EBD0D5"/>
        <path d="M74 132 L166 132 L154 186 C152 192 146 194 120 194 C94 194 88 192 86 186 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="5"/>
        <path d="M94 134 L100 190 M120 134 L120 192 M146 134 L140 190" stroke="#7FB1A4" stroke-width="4"/>
        <path d="M62 132 C58 108 78 96 96 98 C90 80 106 66 126 68 C144 70 154 84 150 96 C168 96 182 110 176 132 C170 142 70 142 62 132 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="5"/>
        <path d="M78 122 C96 112 144 112 162 122" fill="none" stroke="#FFE0E7" stroke-width="6"/>
        <path d="M120 44 C132 44 140 54 136 66 C132 76 125 82 120 82 C115 82 108 76 104 66 C100 54 108 44 120 44 Z" fill="#E86E78" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M110 46 C116 38 124 38 130 46" fill="#7DB584" stroke="#3D322C" stroke-width="3.5"/>
        <circle cx="104" cy="156" r="3.5" fill="#3D322C"/>
        <circle cx="136" cy="156" r="3.5" fill="#3D322C"/>
        <path d="M112 164 C116 170 124 170 128 164" fill="none" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="94" cy="162" r="5" fill="#F29EB0" opacity="0.65"/>
        <circle cx="146" cy="162" r="5" fill="#F29EB0" opacity="0.65"/>
        <circle cx="88" cy="108" r="3.2" fill="#FFF3B8"/>
        <circle cx="152" cy="106" r="3.2" fill="#BCE3D4"/>
        <circle cx="122" cy="94" r="3.2" fill="#FFF3B8"/>
        `,
        '#FFF3F5',
        '#F5D2DA'
      );

    case 'smiling_croissant':
      return WRAP_ICON(
        'p37_croissant',
        `
        <ellipse cx="120" cy="182" rx="68" ry="12" fill="#ECD8BE"/>
        <path d="M52 152 C44 128 58 98 84 86 C104 76 136 76 156 86 C182 98 196 128 188 152 C182 164 166 164 156 152 C142 138 98 138 84 152 C74 164 58 164 52 152 Z" fill="#EDB464" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M88 86 C80 106 80 128 88 146 M152 86 C160 106 160 128 152 146" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M64 114 C62 128 66 142 74 152 M176 114 C178 128 174 142 166 152" fill="none" stroke="#C9873E" stroke-width="4"/>
        <path d="M98 92 C110 86 130 86 142 92" fill="none" stroke="#FCE0A6" stroke-width="6"/>
        <circle cx="108" cy="112" r="3.8" fill="#3D322C"/>
        <circle cx="132" cy="112" r="3.8" fill="#3D322C"/>
        <path d="M113 122 C117 128 123 128 127 122" fill="none" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="98" cy="118" r="5" fill="#F09E8E" opacity="0.55"/>
        <circle cx="142" cy="118" r="5" fill="#F09E8E" opacity="0.55"/>
        `,
        '#FFF8EC',
        '#F2DCB8'
      );

    case 'cookie_friend':
      return WRAP_ICON(
        'p37_cookie',
        `
        <ellipse cx="120" cy="190" rx="58" ry="11" fill="#EBD7C2"/>
        <path d="M120 52 C146 50 176 66 184 96 C192 124 182 160 158 176 C132 192 94 190 72 170 C50 150 48 112 62 86 C74 62 96 54 120 52 Z" fill="#DCA068" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M78 76 C94 64 118 60 140 66" fill="none" stroke="#F4C795" stroke-width="6"/>
        <circle cx="88" cy="86" r="7" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="152" cy="84" r="6.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="164" cy="134" r="7.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="82" cy="144" r="6.5" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="122" cy="166" r="6" fill="#6D4B3A" stroke="#3D322C" stroke-width="3"/>
        <circle cx="105" cy="114" r="4.2" fill="#3D322C"/>
        <circle cx="135" cy="114" r="4.2" fill="#3D322C"/>
        <path d="M111 128 C116 135 124 135 129 128" fill="none" stroke="#3D322C" stroke-width="4"/>
        <circle cx="94" cy="122" r="5.5" fill="#F09A8E" opacity="0.6"/>
        <circle cx="146" cy="122" r="5.5" fill="#F09A8E" opacity="0.6"/>
        `,
        '#FFF6ED',
        '#EED5BE'
      );

    case 'warm_bread_loaf':
      return WRAP_ICON(
        'p37_bread',
        `
        <ellipse cx="120" cy="186" rx="70" ry="12" fill="#EBD6BD"/>
        <path d="M52 146 C50 100 78 76 120 76 C162 76 190 100 188 146 C188 166 172 176 120 176 C68 176 52 166 52 146 Z" fill="#DDA063" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M58 144 C78 156 162 156 182 144" fill="none" stroke="#B97B42" stroke-width="4.5"/>
        <path d="M84 96 C92 108 102 114 114 116" fill="none" stroke="#F7D8A8" stroke-width="7"/>
        <path d="M112 88 C122 100 132 106 144 108" fill="none" stroke="#F7D8A8" stroke-width="7"/>
        <path d="M140 94 C148 104 156 110 166 112" fill="none" stroke="#F7D8A8" stroke-width="6"/>
        <path d="M86 98 C94 108 102 112 112 114 M114 90 C122 100 130 104 140 106 M142 96 C150 104 156 108 164 110" fill="none" stroke="#3D322C" stroke-width="3.2"/>
        <path d="M96 60 C92 50 100 42 96 34 M120 56 C116 46 124 38 120 30 M144 60 C140 50 148 42 144 34" fill="none" stroke="#D9A06B" stroke-width="3.5" opacity="0.75"/>
        `,
        '#FFF7EC',
        '#EFD8BC'
      );

    case 'fruit_tart':
    default:
      return WRAP_ICON(
        'p37_tart',
        `
        <ellipse cx="120" cy="186" rx="68" ry="12" fill="#EBD8C3"/>
        <path d="M56 130 L184 130 L170 174 C166 182 154 184 120 184 C86 184 74 182 70 174 Z" fill="#E3AA6B" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M54 130 C54 118 66 116 74 124 C82 116 94 116 102 124 C110 116 122 116 130 124 C138 116 150 116 158 124 C166 116 178 118 186 130 Z" fill="#F4C586" stroke="#3D322C" stroke-width="4.5"/>
        <ellipse cx="120" cy="118" rx="54" ry="16" fill="#FFF2CA" stroke="#3D322C" stroke-width="4"/>
        <circle cx="92" cy="108" r="14" fill="#90C78B" stroke="#3D322C" stroke-width="4"/>
        <circle cx="92" cy="108" r="5" fill="#E8F6DF"/>
        <path d="M110 92 C122 80 142 86 144 104 C134 116 112 114 110 92 Z" fill="#F29B6B" stroke="#3D322C" stroke-width="4"/>
        <circle cx="148" cy="108" r="12" fill="#7D8EC4" stroke="#3D322C" stroke-width="4"/>
        <circle cx="118" cy="116" r="11" fill="#E97582" stroke="#3D322C" stroke-width="4"/>
        <path d="M126 76 C136 66 148 70 144 82 C136 86 128 84 126 76 Z" fill="#78B27E" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#FFF8EE',
        '#F0DAC0'
      );
  }
}

function renderBakeryToolSvg(id) {
  switch (id) {
    case 'rolling_pin':
      return WRAP_ICON(
        'p37_pin',
        `
        <g transform="rotate(-28 120 120)">
          <rect x="28" y="108" width="28" height="24" rx="11" fill="#C48F5C" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="184" y="108" width="28" height="24" rx="11" fill="#C48F5C" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="52" y="94" width="136" height="52" rx="18" fill="#E5B480" stroke="#3D322C" stroke-width="5.2"/>
          <path d="M68 108 L172 108" stroke="#F8DCBA" stroke-width="6"/>
          <path d="M74 128 C98 122 142 134 166 126" fill="none" stroke="#C5905D" stroke-width="3.5"/>
        </g>
        <circle cx="176" cy="176" r="8" fill="#FFFFFF" stroke="#E5D5C0" stroke-width="2.5"/>
        <circle cx="160" cy="186" r="5" fill="#FFFFFF" stroke="#E5D5C0" stroke-width="2"/>
        `,
        '#FFF7EE',
        '#EED9C0'
      );

    case 'balloon_whisk':
      return WRAP_ICON(
        'p37_whisk',
        `
        <g transform="rotate(-34 120 120)">
          <rect x="108" y="138" width="24" height="66" rx="12" fill="#9BC3B5" stroke="#3D322C" stroke-width="5"/>
          <circle cx="120" cy="190" r="4.5" fill="#FFF7EE" stroke="#3D322C" stroke-width="3"/>
          <rect x="106" y="128" width="28" height="14" rx="6" fill="#D2DCE2" stroke="#3D322C" stroke-width="4"/>
          <path d="M120 128 C84 114 78 52 120 38 C162 52 156 114 120 128 Z" fill="none" stroke="#3D322C" stroke-width="4.5"/>
          <path d="M120 128 C96 108 94 56 120 40 C146 56 144 108 120 128 Z" fill="none" stroke="#6E828E" stroke-width="3.8"/>
          <path d="M120 128 L120 40" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        <circle cx="72" cy="74" r="6" fill="#FCE6B4"/>
        <circle cx="174" cy="164" r="5" fill="#FCE6B4"/>
        `,
        '#F4FAF8',
        '#D2E7DF'
      );

    case 'piping_bag':
      return WRAP_ICON(
        'p37_piping',
        `
        <g transform="rotate(-24 120 120)">
          <path d="M76 58 L164 58 L128 164 L112 164 Z" fill="#F9C5D2" stroke="#3D322C" stroke-width="5"/>
          <path d="M84 82 L154 82 M94 108 L146 108 M102 134 L138 134" stroke="#FFFFFF" stroke-width="5" opacity="0.65"/>
          <path d="M110 162 L130 162 L126 184 L114 184 Z" fill="#D5DFE6" stroke="#3D322C" stroke-width="4.2"/>
          <path d="M76 58 C88 42 152 42 164 58" fill="#F29EB4" stroke="#3D322C" stroke-width="4.8"/>
        </g>
        <path d="M156 168 C164 156 184 160 184 174 C184 188 164 194 154 184 C148 178 152 172 156 168 Z" fill="#FFF0C8" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF4F7',
        '#F4D2DD'
      );

    case 'oven_peel':
      return WRAP_ICON(
        'p37_peel',
        `
        <g transform="rotate(-32 120 120)">
          <rect x="111" y="138" width="18" height="72" rx="9" fill="#C99664" stroke="#3D322C" stroke-width="4.8"/>
          <path d="M70 54 C70 40 170 40 170 54 L164 134 C162 142 152 146 120 146 C88 146 78 142 76 134 Z" fill="#E6B885" stroke="#3D322C" stroke-width="5.2"/>
          <path d="M86 64 L86 128 M120 56 L120 132 M154 64 L154 128" stroke="#CFA06E" stroke-width="3.5"/>
          <circle cx="120" cy="196" r="4" fill="#FFF7EE" stroke="#3D322C" stroke-width="2.8"/>
        </g>
        `,
        '#FFF8EE',
        '#EEDAC0'
      );

    case 'oven_mitt':
      return WRAP_ICON(
        'p37_mitt',
        `
        <path d="M84 188 L156 188 L156 108 C156 72 138 52 114 52 C88 52 72 72 72 106 L72 118 C58 114 48 124 52 138 C56 150 68 156 84 158 Z" fill="#EE9686" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="78" y="170" width="84" height="22" rx="9" fill="#FFF2DC" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M86 84 L144 126 M84 114 L146 156 M142 82 L84 124 M144 112 L94 152" stroke="#D97C6C" stroke-width="3.2" opacity="0.7"/>
        <path d="M156 176 C168 170 176 178 170 188 C166 194 158 190 156 186" fill="none" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF5F2',
        '#F4D5CC'
      );

    case 'flour_sifter':
    default:
      return WRAP_ICON(
        'p37_sifter',
        `
        <path d="M74 74 L160 74 L152 152 L82 152 Z" fill="#A8CFC0" stroke="#3D322C" stroke-width="5.2"/>
        <ellipse cx="117" cy="74" rx="43" ry="11" fill="#FFF7EB" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M158 92 C182 92 186 134 154 136" fill="none" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M88 152 L146 152" stroke="#3D322C" stroke-width="4"/>
        <path d="M90 112 L144 112" stroke="#7BA796" stroke-width="4"/>
        <g fill="#FFFFFF" stroke="#D8C8B4" stroke-width="2">
          <circle cx="96" cy="170" r="4"/>
          <circle cx="116" cy="176" r="4.5"/>
          <circle cx="136" cy="168" r="4"/>
          <circle cx="106" cy="190" r="3.8"/>
          <circle cx="128" cy="192" r="4"/>
        </g>
        `,
        '#F4FAF7',
        '#D2E6DC'
      );
  }
}

function renderBakeryExtraSvg(id) {
  if (id === 'ribbon_pastry_box') {
    return WRAP_ICON(
      'p37_box',
      `
      <ellipse cx="120" cy="190" rx="70" ry="12" fill="#EBD5DC"/>
      <rect x="54" y="102" width="132" height="82" rx="14" fill="#FFF3E4" stroke="#3D322C" stroke-width="5.2"/>
      <rect x="46" y="84" width="148" height="26" rx="10" fill="#FAD0DC" stroke="#3D322C" stroke-width="5"/>
      <rect x="108" y="84" width="24" height="100" fill="#EA8FA8" stroke="#3D322C" stroke-width="4"/>
      <path d="M120 84 C98 54 74 68 88 84 Z M120 84 C142 54 166 68 152 84 Z" fill="#F29DB4" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="120" cy="84" r="8" fill="#E47E9A" stroke="#3D322C" stroke-width="4"/>
      `,
      '#FFF4F7',
      '#F3D4DE'
    );
  }
  return WRAP_ICON(
    'p37_pitcher',
    `
    <ellipse cx="120" cy="190" rx="56" ry="11" fill="#D7E5EE"/>
    <path d="M84 72 C76 72 72 64 80 60 L152 60 C158 60 158 72 148 76 L156 172 C156 184 146 190 118 190 C90 190 80 184 80 172 Z" fill="#FDFBF7" stroke="#3D322C" stroke-width="5.2"/>
    <path d="M150 92 C180 94 182 148 154 154" fill="none" stroke="#3D322C" stroke-width="5.5"/>
    <path d="M84 114 C102 108 134 120 152 114 L154 170 C154 182 144 186 118 186 C92 186 82 182 82 170 Z" fill="#B9D9EA" opacity="0.55"/>
    <path d="M84 142 L152 142 M84 158 L152 158" stroke="#8FB7D0" stroke-width="4"/>
    `,
    '#F3F9FC',
    '#D0E3EF'
  );
}

function renderBakerySceneSvg(id) {
  if (id === 'warm_morning_bakery') {
    return WRAP_SCENE(
      'p37_scene_morning',
      `
      <rect width="1280" height="720" fill="url(#p37_scene_morning_sky)"/>
      <rect x="0" y="0" width="1280" height="470" fill="#FFF3E0"/>
      <rect x="0" y="468" width="1280" height="252" fill="#F0D7BA"/>
      <rect x="92" y="76" width="276" height="240" rx="28" fill="#DDF0F8" stroke="#3D322C" stroke-width="6"/>
      <circle cx="176" cy="146" r="38" fill="#FCE094"/>
      <path d="M94 268 C158 240 232 246 366 266 L366 314 L94 314 Z" fill="#BBD8A4"/>
      <line x1="230" y1="76" x2="230" y2="316" stroke="#3D322C" stroke-width="5"/>
      <line x1="92" y1="196" x2="368" y2="196" stroke="#3D322C" stroke-width="5"/>
      <path d="M446 470 L446 250 C446 138 526 88 640 88 C754 88 834 138 834 250 L834 470 Z" fill="#E8C9AE" stroke="#3D322C" stroke-width="6.5"/>
      <path d="M518 470 L518 292 C518 220 570 184 640 184 C710 184 762 220 762 292 L762 470 Z" fill="#6F4C3E" stroke="#3D322C" stroke-width="6"/>
      <path d="M542 468 C552 384 596 350 640 350 C684 350 728 384 738 468 Z" fill="#F4A261"/>
      <path d="M582 468 C592 414 618 394 640 394 C662 394 688 414 698 468 Z" fill="#FFE08C"/>
      <rect x="910" y="148" width="290" height="22" rx="10" fill="#CFA06F" stroke="#3D322C" stroke-width="5"/>
      <rect x="910" y="280" width="290" height="22" rx="10" fill="#CFA06F" stroke="#3D322C" stroke-width="5"/>
      <ellipse cx="976" cy="126" rx="44" ry="24" fill="#DDA063" stroke="#3D322C" stroke-width="4.5"/>
      <ellipse cx="1084" cy="126" rx="44" ry="24" fill="#E5AE6E" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="964" cy="252" r="26" fill="#E3A154" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="964" cy="252" r="10" fill="#FFF3E0" stroke="#3D322C" stroke-width="3.5"/>
      <circle cx="1050" cy="252" r="26" fill="#E3A154" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="1050" cy="252" r="10" fill="#FFF3E0" stroke="#3D322C" stroke-width="3.5"/>
      <path d="M1110 278 L1158 278 L1152 246 L1116 246 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="4"/>
      <path d="M1108 248 C1114 224 1154 224 1160 248 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="4"/>
      <rect x="52" y="458" width="1176" height="44" rx="16" fill="url(#p37_scene_morning_wood)" stroke="#3D322C" stroke-width="6"/>
      <rect x="78" y="502" width="1124" height="180" rx="18" fill="#F7E4CC" stroke="#3D322C" stroke-width="5.5"/>
      <path d="M260 504 L260 680 M450 504 L450 680 M640 504 L640 680 M830 504 L830 680 M1020 504 L1020 680" stroke="#E2C4A2" stroke-width="4"/>
      <path d="M36 44 Q640 112 1244 44" fill="none" stroke="#3D322C" stroke-width="4"/>
      <polygon points="150,58 190,62 168,104" fill="#F4A9B8" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="310,72 352,74 330,116" fill="#FCE094" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="928,74 970,72 950,116" fill="#A9D3C7" stroke="#3D322C" stroke-width="3.5"/>
      <polygon points="1090,62 1130,58 1112,104" fill="#F4A9B8" stroke="#3D322C" stroke-width="3.5"/>
      `
    );
  }

  return WRAP_SCENE(
    'p37_scene_terrace',
    `
    <rect width="1280" height="720" fill="#E4F4FA"/>
    <circle cx="1090" cy="128" r="56" fill="#FCE397"/>
    <path d="M0 440 C260 390 520 404 780 424 C980 440 1140 412 1280 430 L1280 720 L0 720 Z" fill="#C7DFA9"/>
    <rect x="0" y="514" width="1280" height="206" fill="#EBDAC2" stroke="#3D322C" stroke-width="5"/>
    <path d="M60 80 L1220 80 L1254 220 L26 220 Z" fill="#FFF5EA" stroke="#3D322C" stroke-width="6"/>
    <path d="M180 80 L280 80 L268 220 L164 220 Z M420 80 L520 80 L516 220 L412 220 Z M660 80 L760 80 L764 220 L660 220 Z M900 80 L1000 80 L1012 220 L908 220 Z" fill="#F3A6B6" opacity="0.82"/>
    <path d="M26 220 Q92 256 158 220 Q224 256 290 220 Q356 256 422 220 Q488 256 554 220 Q620 256 686 220 Q752 256 818 220 Q884 256 950 220 Q1016 256 1082 220 Q1148 256 1214 220 Q1234 236 1254 220" fill="#FFF5EA" stroke="#3D322C" stroke-width="5.5"/>
    <path d="M120 490 L196 490 L184 556 L132 556 Z" fill="#DF9C76" stroke="#3D322C" stroke-width="5"/>
    <circle cx="158" cy="456" r="24" fill="#F4A9B8" stroke="#3D322C" stroke-width="4"/>
    <circle cx="158" cy="456" r="8" fill="#FCE094"/>
    <path d="M1084 490 L1160 490 L1148 556 L1096 556 Z" fill="#DF9C76" stroke="#3D322C" stroke-width="5"/>
    <circle cx="1122" cy="456" r="24" fill="#A9D3C7" stroke="#3D322C" stroke-width="4"/>
    <circle cx="1122" cy="456" r="8" fill="#FCE094"/>
    <ellipse cx="640" cy="542" rx="280" ry="52" fill="#FFF6EC" stroke="#3D322C" stroke-width="6"/>
    <path d="M406 560 L406 672 M874 560 L874 672 M640 594 L640 688" stroke="#3D322C" stroke-width="9"/>
    <ellipse cx="640" cy="526" rx="112" ry="22" fill="#FAD2DD" stroke="#3D322C" stroke-width="4.5"/>
    <path d="M582 518 C590 486 690 486 698 518 Z" fill="#F2B86A" stroke="#3D322C" stroke-width="4.5"/>
    `
  );
}

function playBakeryDingCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.38);
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_BAKERY_PACK37 = {
    BAKERY_TREATS_6,
    BAKERY_TOOLS_6,
    BAKERY_EXTRAS_2,
    BAKERY_SCENES_2,
    renderBakeryTreatSvg,
    renderBakeryToolSvg,
    renderBakeryExtraSvg,
    renderBakerySceneSvg,
    playBakeryDingCue,
  };
}

})();
// ---- 38-spor-ve-hareket-olimpiyatlari (sunny-sports-movement.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 38
 * Bobo'nun Güneşli Spor & Hareket Olimpiyatları (16 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="in" result="clippedNoise"/>
    <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply"/>
  </filter>
`;

const WRAP_ICON = (id, inner, bgFill = '#F3FAF4', ringFill = '#CFE6D4') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <radialGradient id="${id}_glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect x="12" y="12" width="216" height="216" rx="46" fill="url(#${id}_glow)" stroke="${ringFill}" stroke-width="4"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_SCENE = (id, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#CBEBFA"/>
      <stop offset="65%" stop-color="#EDF8FD"/>
      <stop offset="100%" stop-color="#FFF5DF"/>
    </linearGradient>
    <linearGradient id="${id}_grass" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#B9DCA0"/>
      <stop offset="100%" stop-color="#96C47E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const SPORTS_GAMES_6 = [
  {
    id: 'soccer_ball',
    tr: 'Dostluk Futbol Topu',
    en: 'Friendship Soccer Ball',
    moveCue: 'Pas ver, takımca gülümse!',
    accent: '#82B98C',
    noteFreq: 523.25,
    svgFile: 'sport-game-soccer-ball.svg',
  },
  {
    id: 'basketball_hoop',
    tr: 'Minik Basket Potası',
    en: 'Mini Basketball Hoop',
    moveCue: 'Zıpla, at, alkışla!',
    accent: '#EE9E6C',
    noteFreq: 587.33,
    svgFile: 'sport-game-basketball-hoop.svg',
  },
  {
    id: 'jump_rope',
    tr: 'Renkli Atlama İpi',
    en: 'Colorful Jump Rope',
    moveCue: 'Bir-iki-üç, ritimle zıpla!',
    accent: '#F09AA8',
    noteFreq: 659.25,
    svgFile: 'sport-game-jump-rope.svg',
  },
  {
    id: 'balance_scooter',
    tr: 'Denge Scooterı',
    en: 'Balance Scooter',
    moveCue: 'Kaskını tak, rüzgârla süzül!',
    accent: '#8BB9D9',
    noteFreq: 698.46,
    svgFile: 'sport-game-balance-scooter.svg',
  },
  {
    id: 'yoga_mat',
    tr: 'Kedi-Kuş Yoga Matı',
    en: 'Stretchy Yoga Mat',
    moveCue: 'Derin nefes al, ağaç gibi uza!',
    accent: '#B4A1D6',
    noteFreq: 783.99,
    svgFile: 'sport-game-yoga-mat.svg',
  },
  {
    id: 'flying_frisbee',
    tr: 'Uçan Frizbi',
    en: 'Flying Frisbee',
    moveCue: 'Yumuşakça at, birlikte yakala!',
    accent: '#F2C166',
    noteFreq: 880.0,
    svgFile: 'sport-game-flying-frisbee.svg',
  },
];

const SPORTS_GEAR_6 = [
  {
    id: 'comfy_sneaker',
    tr: 'Koşu Ayakkabısı',
    en: 'Comfy Running Sneaker',
    tip: 'Hızlı ve güvenli adımlar!',
    accent: '#8AB8D8',
    noteFreq: 440.0,
    svgFile: 'sport-gear-comfy-sneaker.svg',
  },
  {
    id: 'water_bottle',
    tr: 'Su Matarası',
    en: 'Water Bottle',
    tip: 'Oyun molasında su iç!',
    accent: '#8AC9BA',
    noteFreq: 493.88,
    svgFile: 'sport-gear-water-bottle.svg',
  },
  {
    id: 'sun_cap',
    tr: 'Güneş Şapkası',
    en: 'Sunny Sport Cap',
    tip: 'Güneşli günde başını koru!',
    accent: '#F2C572',
    noteFreq: 554.37,
    svgFile: 'sport-gear-sun-cap.svg',
  },
  {
    id: 'cheer_whistle',
    tr: 'Oyun Düdüğü',
    en: 'Fair-Play Whistle',
    tip: 'Adil oyun başlasın: Fiiiuu!',
    accent: '#E99488',
    noteFreq: 622.25,
    svgFile: 'sport-gear-cheer-whistle.svg',
  },
  {
    id: 'mini_trampoline',
    tr: 'Zıpzıp Trambolin',
    en: 'Mini Trampoline',
    tip: 'Bulutlara kadar yumuşak sıçra!',
    accent: '#98C496',
    noteFreq: 659.25,
    svgFile: 'sport-gear-mini-trampoline.svg',
  },
  {
    id: 'course_flag',
    tr: 'Parkur Bayrağı',
    en: 'Course Finish Flag',
    tip: 'Herkes bitişte kucaklaşır!',
    accent: '#F2A3B2',
    noteFreq: 739.99,
    svgFile: 'sport-gear-course-flag.svg',
  },
];

const SPORTS_MEDALS_2 = [
  {
    id: 'friendship_trophy',
    tr: 'Dostluk Kupası',
    en: 'Friendship Trophy',
    subtitle: 'Centilmenlik & Paylaşım Ödülü',
    accent: '#F2C464',
    noteFreq: 783.99,
    svgFile: 'sport-medal-friendship-trophy.svg',
  },
  {
    id: 'rainbow_medal',
    tr: 'Gökkuşağı Madalyası',
    en: 'Rainbow Medal',
    subtitle: 'Deneyen Her Çocuk Şampiyon!',
    accent: '#F09CA8',
    noteFreq: 880.0,
    svgFile: 'sport-medal-rainbow-medal.svg',
  },
];

const SPORTS_SCENES_2 = [
  {
    id: 'sunny_grass_field',
    tr: 'Güneşli Çim Saha',
    en: 'Sunny Grass Field',
    mood: 'Takım Oyunu & Neşeli Tribün',
    svgFile: 'sport-scene-sunny-grass-field.svg',
  },
  {
    id: 'rainbow_obstacle_park',
    tr: 'Gökkuşağı Hareket Parkuru',
    en: 'Rainbow Obstacle Park',
    mood: 'Denge, Sıçrama & Dostluk Bitişi',
    svgFile: 'sport-scene-rainbow-obstacle-park.svg',
  },
];

function renderSportGameSvg(id) {
  switch (id) {
    case 'soccer_ball':
      return WRAP_ICON(
        'p38_soccer',
        `
        <ellipse cx="120" cy="192" rx="56" ry="11" fill="#CDE1C6"/>
        <circle cx="120" cy="120" r="68" fill="#FFFDF8" stroke="#3D322C" stroke-width="5.5"/>
        <polygon points="120,96 142,112 134,138 106,138 98,112" fill="#6F8C9B" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M120 96 L120 62 M142 112 L176 98 M134 138 L156 172 M106 138 L84 172 M98 112 L64 98" stroke="#3D322C" stroke-width="4"/>
        <path d="M104 54 L120 64 L136 54" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M174 84 L174 102 L188 114" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M66 84 L66 102 L52 114" fill="#6F8C9B" stroke="#3D322C" stroke-width="3.8"/>
        <path d="M88 74 C98 66 112 62 126 62" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.7"/>
        `,
        '#F2FAF2',
        '#CBE4CD'
      );

    case 'basketball_hoop':
      return WRAP_ICON(
        'p38_hoop',
        `
        <rect x="44" y="42" width="152" height="96" rx="16" fill="#FFF8EE" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="78" y="72" width="84" height="52" rx="8" fill="none" stroke="#EA8B78" stroke-width="5"/>
        <ellipse cx="120" cy="126" rx="42" ry="10" fill="none" stroke="#E57A63" stroke-width="7"/>
        <path d="M82 128 L96 188 L144 188 L158 128" fill="none" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M96 130 L108 188 M120 132 L120 188 M144 130 L132 188 M88 152 L152 152 M92 170 L148 170" stroke="#A7B8C2" stroke-width="3.2"/>
        <circle cx="164" cy="96" r="24" fill="#F29E63" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M142 96 L186 96 M164 74 C156 86 156 106 164 118" fill="none" stroke="#3D322C" stroke-width="3"/>
        `,
        '#FFF6EE',
        '#F2D6BE'
      );

    case 'jump_rope':
      return WRAP_ICON(
        'p38_rope',
        `
        <path d="M74 128 C64 184 96 198 120 198 C144 198 176 184 166 128" fill="none" stroke="#F198A8" stroke-width="8"/>
        <path d="M74 128 C64 184 96 198 120 198 C144 198 176 184 166 128" fill="none" stroke="#3D322C" stroke-width="2.5" stroke-dasharray="10 10"/>
        <g transform="rotate(-18 74 96)">
          <rect x="60" y="54" width="26" height="72" rx="13" fill="#9BC8B7" stroke="#3D322C" stroke-width="5"/>
          <path d="M64 76 L82 76 M64 96 L82 96" stroke="#FFFFFF" stroke-width="4"/>
        </g>
        <g transform="rotate(18 166 96)">
          <rect x="154" y="54" width="26" height="72" rx="13" fill="#F5C76E" stroke="#3D322C" stroke-width="5"/>
          <path d="M158 76 L176 76 M158 96 L176 96" stroke="#FFFFFF" stroke-width="4"/>
        </g>
        <path d="M108 66 L120 52 L132 66 M120 52 L120 84" fill="none" stroke="#8AB7D4" stroke-width="4.5"/>
        `,
        '#FFF4F7',
        '#F2D1DC'
      );

    case 'balance_scooter':
      return WRAP_ICON(
        'p38_scooter',
        `
        <ellipse cx="120" cy="192" rx="72" ry="10" fill="#D5E4EE"/>
        <circle cx="70" cy="172" r="20" fill="#7D96A8" stroke="#3D322C" stroke-width="5"/>
        <circle cx="70" cy="172" r="7" fill="#FFF8EC"/>
        <circle cx="172" cy="172" r="20" fill="#7D96A8" stroke="#3D322C" stroke-width="5"/>
        <circle cx="172" cy="172" r="7" fill="#FFF8EC"/>
        <rect x="66" y="156" width="106" height="16" rx="8" fill="#8CC0DF" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M154 158 L142 66" stroke="#3D322C" stroke-width="7"/>
        <path d="M122 66 L166 62" stroke="#F09A84" stroke-width="11"/>
        <path d="M122 66 L166 62" stroke="#3D322C" stroke-width="4"/>
        <circle cx="144" cy="96" r="10" fill="#FCE08E" stroke="#3D322C" stroke-width="3.8"/>
        `,
        '#F2F9FD',
        '#CEE2F0'
      );

    case 'yoga_mat':
      return WRAP_ICON(
        'p38_yoga',
        `
        <ellipse cx="120" cy="186" rx="76" ry="12" fill="#DFD7EC"/>
        <path d="M44 154 L148 118 C164 114 184 128 192 146 L94 184 C74 188 52 174 44 154 Z" fill="#C4B4E3" stroke="#3D322C" stroke-width="5"/>
        <ellipse cx="72" cy="158" rx="22" ry="28" transform="rotate(-18 72 158)" fill="#A895CE" stroke="#3D322C" stroke-width="5"/>
        <ellipse cx="72" cy="158" rx="11" ry="15" transform="rotate(-18 72 158)" fill="#E9E0F7" stroke="#3D322C" stroke-width="3.5"/>
        <circle cx="128" cy="78" r="18" fill="#FCE29C" stroke="#3D322C" stroke-width="4"/>
        <path d="M128 52 L128 42 M152 78 L162 78 M104 78 L94 78 M146 60 L153 53 M110 60 L103 53" stroke="#E5AF56" stroke-width="4"/>
        <path d="M114 152 L152 138" stroke="#EFE8FA" stroke-width="5"/>
        `,
        '#F8F5FD',
        '#DFD4F0'
      );

    case 'flying_frisbee':
    default:
      return WRAP_ICON(
        'p38_frisbee',
        `
        <path d="M36 96 C54 88 72 86 90 90 M32 118 C54 112 72 112 88 116" fill="none" stroke="#9AC4DD" stroke-width="4.5"/>
        <g transform="rotate(-14 128 122)">
          <ellipse cx="128" cy="128" rx="74" ry="30" fill="#F4C266" stroke="#3D322C" stroke-width="5.2"/>
          <ellipse cx="128" cy="122" rx="56" ry="20" fill="#FBE09F" stroke="#3D322C" stroke-width="4"/>
          <ellipse cx="128" cy="120" rx="28" ry="10" fill="#F29EA8" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        <path d="M168 68 L174 80 L186 84 L174 90 L168 102 L162 90 L150 84 L162 80 Z" fill="#FCE08B" stroke="#3D322C" stroke-width="3"/>
        `,
        '#FFF9EC',
        '#F2E0BA'
      );
  }
}

function renderSportGearSvg(id) {
  switch (id) {
    case 'comfy_sneaker':
      return WRAP_ICON(
        'p38_sneaker',
        `
        <ellipse cx="120" cy="186" rx="74" ry="11" fill="#D4E4EE"/>
        <path d="M46 154 L46 106 C58 104 70 116 82 116 C96 116 104 94 114 90 L146 122 C172 126 192 138 194 156 L194 174 L46 174 Z" fill="#8BBAD9" stroke="#3D322C" stroke-width="5.2"/>
        <rect x="44" y="160" width="152" height="18" rx="8" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M114 106 L128 100 M124 116 L138 110 M134 126 L148 120" stroke="#FFFDF8" stroke-width="4.5"/>
        <path d="M72 146 L112 136" stroke="#FCE08F" stroke-width="7"/>
        `,
        '#F3F9FD',
        '#CFE2EF'
      );

    case 'water_bottle':
      return WRAP_ICON(
        'p38_bottle',
        `
        <ellipse cx="120" cy="194" rx="44" ry="10" fill="#CFE6DF"/>
        <rect x="104" y="42" width="32" height="18" rx="7" fill="#F29E8B" stroke="#3D322C" stroke-width="4.5"/>
        <rect x="94" y="58" width="52" height="18" rx="8" fill="#FFF8EE" stroke="#3D322C" stroke-width="4.5"/>
        <rect x="82" y="76" width="76" height="114" rx="24" fill="#92CFC0" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M84 122 C102 114 138 130 156 122 L156 168 C156 180 146 188 134 188 L106 188 C94 188 84 180 84 168 Z" fill="#BCE4D9" opacity="0.65"/>
        <path d="M120 100 C128 112 132 120 132 126 C132 134 126 140 120 140 C114 140 108 134 108 126 C108 120 112 112 120 100 Z" fill="#FFFDF8" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#F2FAF8',
        '#CBE6DE'
      );

    case 'sun_cap':
      return WRAP_ICON(
        'p38_cap',
        `
        <ellipse cx="120" cy="176" rx="76" ry="12" fill="#F1E0C4"/>
        <path d="M56 144 C56 88 90 66 124 66 C158 66 184 94 184 144 Z" fill="#F5C972" stroke="#3D322C" stroke-width="5.2"/>
        <path d="M124 66 C112 92 108 118 108 144" fill="none" stroke="#E0A84C" stroke-width="4"/>
        <path d="M44 144 C78 134 156 136 200 152 C194 166 154 168 112 162 C74 158 48 156 44 144 Z" fill="#8BBAD9" stroke="#3D322C" stroke-width="5"/>
        <circle cx="124" cy="62" r="9" fill="#EE9686" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF9EE',
        '#F2E1BE'
      );

    case 'cheer_whistle':
      return WRAP_ICON(
        'p38_whistle',
        `
        <path d="M58 128 C58 96 86 78 122 86 L184 86 L184 114 L152 124 C150 156 126 176 96 174 C72 172 58 152 58 128 Z" fill="#EE998B" stroke="#3D322C" stroke-width="5.2"/>
        <circle cx="96" cy="130" r="18" fill="#FBD1C8" stroke="#3D322C" stroke-width="4"/>
        <circle cx="54" cy="110" r="12" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M158 60 L170 46 M178 70 L194 62 M186 96 L202 96" stroke="#E5B058" stroke-width="4.5"/>
        `,
        '#FFF5F3',
        '#F4D4CE'
      );

    case 'mini_trampoline':
      return WRAP_ICON(
        'p38_trampoline',
        `
        <path d="M62 156 L54 188 M100 162 L98 192 M140 162 L142 192 M178 156 L186 188" stroke="#3D322C" stroke-width="6"/>
        <ellipse cx="120" cy="142" rx="78" ry="26" fill="#9BC899" stroke="#3D322C" stroke-width="5.2"/>
        <ellipse cx="120" cy="140" rx="58" ry="17" fill="#6D7D8C" stroke="#3D322C" stroke-width="4.2"/>
        <path d="M120 112 L120 68 M104 82 L120 66 L136 82" fill="none" stroke="#F0A16A" stroke-width="5.5"/>
        <circle cx="92" cy="94" r="5" fill="#FCE08B"/>
        <circle cx="148" cy="94" r="5" fill="#F29EB0"/>
        `,
        '#F3FAF2',
        '#D0E6CE'
      );

    case 'course_flag':
    default:
      return WRAP_ICON(
        'p38_flag',
        `
        <ellipse cx="96" cy="194" rx="44" ry="10" fill="#EBD4DC"/>
        <line x1="84" y1="48" x2="84" y2="192" stroke="#3D322C" stroke-width="7"/>
        <circle cx="84" cy="46" r="10" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
        <path d="M88 58 C118 48 148 70 182 60 L170 114 C140 124 114 102 88 112 Z" fill="#F4A3B3" stroke="#3D322C" stroke-width="5"/>
        <polygon points="134,72 138,83 150,83 140,90 144,101 134,94 124,101 128,90 118,83 130,83" fill="#FFF4B8" stroke="#3D322C" stroke-width="2.5"/>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );
  }
}

function renderSportMedalSvg(id) {
  if (id === 'friendship_trophy') {
    return WRAP_ICON(
      'p38_trophy',
      `
      <ellipse cx="120" cy="196" rx="56" ry="10" fill="#EEDCB8"/>
      <path d="M74 68 C50 68 48 112 78 116 M166 68 C190 68 192 112 162 116" fill="none" stroke="#3D322C" stroke-width="5.5"/>
      <path d="M74 56 L166 56 L156 116 C152 136 138 148 120 148 C102 148 88 136 84 116 Z" fill="#F6C96A" stroke="#3D322C" stroke-width="5.2"/>
      <rect x="110" y="148" width="20" height="24" fill="#E5B150" stroke="#3D322C" stroke-width="4.5"/>
      <rect x="84" y="170" width="72" height="22" rx="8" fill="#8C6B54" stroke="#3D322C" stroke-width="4.8"/>
      <path d="M120 82 C126 74 138 78 136 88 C134 98 120 108 120 108 C120 108 106 98 104 88 C102 78 114 74 120 82 Z" fill="#F08D9C" stroke="#3D322C" stroke-width="3.5"/>
      `,
      '#FFF9EC',
      '#F3DFB8'
    );
  }

  return WRAP_ICON(
    'p38_medal',
    `
    <path d="M78 44 L108 112 L132 112 L162 44 L138 44 L120 86 L102 44 Z" fill="#8BB9D9" stroke="#3D322C" stroke-width="4.8"/>
    <path d="M90 44 L114 98 L126 98 L150 44" fill="none" stroke="#F4A3B3" stroke-width="8"/>
    <circle cx="120" cy="144" r="46" fill="#F7CC6D" stroke="#3D322C" stroke-width="5.2"/>
    <circle cx="120" cy="144" r="34" fill="#FCE39D" stroke="#3D322C" stroke-width="3.5"/>
    <polygon points="120,118 128,134 146,136 133,148 136,166 120,157 104,166 107,148 94,136 112,134" fill="#F098A6" stroke="#3D322C" stroke-width="3.5"/>
    `,
    '#FFF6F0',
    '#F2D9C8'
  );
}

function renderSportSceneSvg(id) {
  if (id === 'sunny_grass_field') {
    return WRAP_SCENE(
      'p38_scene_field',
      `
      <rect width="1280" height="720" fill="url(#p38_scene_field_sky)"/>
      <circle cx="196" cy="128" r="56" fill="#FCE190"/>
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="440" cy="120" rx="70" ry="26"/>
        <ellipse cx="490" cy="112" rx="48" ry="22"/>
        <ellipse cx="940" cy="142" rx="76" ry="28"/>
      </g>
      <path d="M0 390 C280 340 540 364 820 356 C1040 350 1160 368 1280 384 L1280 720 L0 720 Z" fill="url(#p38_scene_field_grass)"/>
      <path d="M0 510 L1280 510" stroke="#FFFFFF" stroke-width="7" opacity="0.72"/>
      <ellipse cx="640" cy="590" rx="180" ry="52" fill="none" stroke="#FFFFFF" stroke-width="7" opacity="0.72"/>
      <rect x="86" y="340" width="210" height="150" rx="12" fill="none" stroke="#FFFDF8" stroke-width="8"/>
      <path d="M86 340 L296 340 L270 490 L112 490 Z" fill="#FFFFFF" opacity="0.22" stroke="#3D322C" stroke-width="5"/>
      <rect x="984" y="340" width="210" height="150" rx="12" fill="none" stroke="#FFFDF8" stroke-width="8"/>
      <path d="M984 340 L1194 340 L1168 490 L1010 490 Z" fill="#FFFFFF" opacity="0.22" stroke="#3D322C" stroke-width="5"/>
      <path d="M40 72 Q640 162 1240 72" fill="none" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="240,98 286,104 260,152" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      <polygon points="440,118 486,120 462,168" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
      <polygon points="620,124 666,124 644,172" fill="#8BBAD9" stroke="#3D322C" stroke-width="4"/>
      <polygon points="800,120 846,118 824,168" fill="#A9D49E" stroke="#3D322C" stroke-width="4"/>
      <polygon points="994,104 1040,98 1020,152" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      `
    );
  }

  return WRAP_SCENE(
    'p38_scene_park',
    `
    <rect width="1280" height="720" fill="url(#p38_scene_park_sky)"/>
    <path d="M220 410 A420 260 0 0 1 1060 410" fill="none" stroke="#F4A6B4" stroke-width="24" opacity="0.72"/>
    <path d="M244 410 A396 238 0 0 1 1036 410" fill="none" stroke="#FCE08E" stroke-width="24" opacity="0.75"/>
    <path d="M268 410 A372 216 0 0 1 1012 410" fill="none" stroke="#A8D8A0" stroke-width="24" opacity="0.75"/>
    <path d="M292 410 A348 194 0 0 1 988 410" fill="none" stroke="#9ACCE6" stroke-width="24" opacity="0.75"/>
    <path d="M0 400 C320 374 960 374 1280 400 L1280 720 L0 720 Z" fill="url(#p38_scene_park_grass)"/>
    <path d="M40 640 C260 540 500 660 760 550 C960 470 1120 560 1240 520" fill="none" stroke="#F6E5C8" stroke-width="74"/>
    <path d="M40 640 C260 540 500 660 760 550 C960 470 1120 560 1240 520" fill="none" stroke="#3D322C" stroke-width="4" stroke-dasharray="16 14" opacity="0.45"/>
    <polygon points="310,590 342,508 374,590" fill="#F29E63" stroke="#3D322C" stroke-width="5"/>
    <polygon points="610,582 642,500 674,582" fill="#8BBAD9" stroke="#3D322C" stroke-width="5"/>
    <polygon points="910,540 942,458 974,540" fill="#F4A3B3" stroke="#3D322C" stroke-width="5"/>
    <line x1="1080" y1="360" x2="1080" y2="540" stroke="#3D322C" stroke-width="8"/>
    <line x1="1210" y1="360" x2="1210" y2="540" stroke="#3D322C" stroke-width="8"/>
    <rect x="1080" y="370" width="130" height="44" rx="10" fill="#FFF7EA" stroke="#3D322C" stroke-width="5"/>
    <circle cx="1145" cy="392" r="12" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
    `
  );
}

function playSportCheerCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const notes = [freq, freq * 1.25, freq * 1.5];
    notes.forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.11, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_SPORTS_PACK38 = {
    SPORTS_GAMES_6,
    SPORTS_GEAR_6,
    SPORTS_MEDALS_2,
    SPORTS_SCENES_2,
    renderSportGameSvg,
    renderSportGearSvg,
    renderSportMedalSvg,
    renderSportSceneSvg,
    playSportCheerCue,
  };
}

})();
// ---- 39-el-sanatlari-origami-ve-hikayeler (crafts-origami-tales.js) ----
(function(){'use strict';
const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};
/**
 * Boya · Duy · Söyle — Studio Drop Paket 39
 * Bobo'nun El Sanatları, Origami Atölyesi & 6 Yeni Hikâye (16 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="in" result="clippedNoise"/>
    <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply"/>
  </filter>
`;

const WRAP_ICON = (id, inner, bgFill = '#FFF6F8', ringFill = '#F0D6DF') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <radialGradient id="${id}_glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect x="12" y="12" width="216" height="216" rx="46" fill="url(#${id}_glow)" stroke="${ringFill}" stroke-width="4"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_SCENE = (id, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF5E6"/>
      <stop offset="60%" stop-color="#FDF0F3"/>
      <stop offset="100%" stop-color="#EBF5EE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_COVER = (id, skyTop, skyBot, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440" width="360" height="440" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_cov" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
  </defs>
  <rect x="14" y="14" width="332" height="412" rx="34" fill="url(#${id}_cov)" stroke="#3D322C" stroke-width="6"/>
  <rect x="28" y="28" width="304" height="384" rx="24" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.65"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const ORIGAMI_CRAFTS_4 = [
  {
    id: 'paper_crane',
    tr: 'Origami Turna Kuşu',
    en: 'Origami Paper Crane',
    foldTip: 'Kanatlarını nazikçe aç, gökyüzüne selam ver!',
    accent: '#F1A4B4',
    noteFreq: 523.25,
    svgFile: 'craft-origami-paper-crane.svg',
  },
  {
    id: 'paper_boat',
    tr: 'Kağıt Yelkenli Tekne',
    en: 'Origami Paper Boat',
    foldTip: 'Serin derede süzülerek yolculuğa çıkar!',
    accent: '#8CBAD8',
    noteFreq: 587.33,
    svgFile: 'craft-origami-paper-boat.svg',
  },
  {
    id: 'paper_plane',
    tr: 'Kağıt Uçak',
    en: 'Origami Paper Plane',
    foldTip: 'Kanatları dengeli katla, rüzgârla uçsun!',
    accent: '#F4C572',
    noteFreq: 659.25,
    svgFile: 'craft-origami-paper-plane.svg',
  },
  {
    id: 'paper_tulip',
    tr: 'Origami Lale Çiçeği',
    en: 'Origami Paper Tulip',
    foldTip: 'Bahar gibi açan rengârenk kağıt çiçek!',
    accent: '#A4CFA0',
    noteFreq: 783.99,
    svgFile: 'craft-origami-paper-tulip.svg',
  },
];

const CRAFT_TOOLS_4 = [
  {
    id: 'safe_scissors',
    tr: 'Küt Uçlu Güvenli Makas',
    en: 'Child-Safe Scissors',
    tip: 'Kağıdı yavaş ve dikkatli kes!',
    accent: '#F09AA8',
    noteFreq: 440.0,
    svgFile: 'craft-tool-safe-scissors.svg',
  },
  {
    id: 'glue_stick',
    tr: 'Pratik Yapıştırıcı',
    en: 'Craft Glue Stick',
    tip: 'İncecik sür, parçaları dostça buluştur!',
    accent: '#8CBAD8',
    noteFreq: 493.88,
    svgFile: 'craft-tool-glue-stick.svg',
  },
  {
    id: 'pompom_jar',
    tr: 'Renkli Ponpon Kavanozu',
    en: 'Colorful Pompom Jar',
    tip: 'Yumuşacık ponponlarla süsle!',
    accent: '#C4B1DF',
    noteFreq: 554.37,
    svgFile: 'craft-tool-pompom-jar.svg',
  },
  {
    id: 'play_clay',
    tr: 'Doğal Oyun Hamuru',
    en: 'Natural Play Clay',
    tip: 'Yoğur, yuvarla, yeni şekiller yarat!',
    accent: '#F3BE6E',
    noteFreq: 622.25,
    svgFile: 'craft-tool-play-clay.svg',
  },
];

const CRAFT_SCENES_2 = [
  {
    id: 'sunny_craft_table',
    tr: 'Güneşli El Sanatları Masası',
    en: 'Sunny Craft Workshop Table',
    mood: 'Renkli Kağıtlar & Yaratıcı Masa',
    svgFile: 'craft-scene-sunny-craft-table.svg',
  },
  {
    id: 'paper_boat_stream',
    tr: 'Kağıt Tekne Deresi',
    en: 'Paper Boat Meadow Stream',
    mood: 'Dere Boyu & Origami Yolculuğu',
    svgFile: 'craft-scene-paper-boat-stream.svg',
  },
];

const MAKER_PLAY_TALES_6 = [
  {
    id: 'tale_warm_simit_morning',
    packTheme: 'bakery',
    themeLabel: 'Sıcak Fırın',
    tr: 'Bobo ve Susamlı Simit Sabahı',
    en: 'Bobo and the Warm Simit Morning',
    coverFile: 'story-cover-warm-simit-morning.svg',
    accent: '#E3A45B',
    summary: {
      age34: 'Bobo sabah erkenden fırını açtı ve sıcacık simitler pişirdi.',
      age57: 'Sabah güneşi kasabayı ısıtırken Bobo çıtır susamlı simitlerin sırrını arkadaşlarıyla paylaştı.',
    },
    scenes: [
      {
        title: 'Sıcak Taş Fırın Uyanıyor',
        text34: 'Fırından mis gibi ekmek kokusu yayıldı. Bobo önlüğünü giydi.',
        text57: 'Bobo un eleğini salladı; kar taneleri gibi düşen unlarla yumuşacık hamur yoğurdu.',
        choices: [
          { label: 'Susam serpelim', feedback: 'Harika! Çıtır susamlar halka hamuru altın gibi süsledi.' },
          { label: 'Fırın eldiveni giyelim', feedback: 'Çok akıllıca! Önce minik ellerimizi güvenle koruduk.' },
        ],
      },
      {
        title: 'Altın Halka Simitler',
        text34: 'Merdane yuvarlandı, hamur kocaman bir halka oldu.',
        text57: 'Bobo ve Pırıl iki hamur şeridini örgü gibi sarıp sabırla fırın küreğine dizdi.',
        choices: [
          { label: 'Büyük simit yapalım', feedback: 'Kocaman paylaşmalık bir sabah simidi hazırlandı!' },
          { label: 'Minik simitler yapalım', feedback: 'Her arkadaşa tam eline göre minik simitler çıktı!' },
        ],
      },
      {
        title: 'Çın Çın Fırın Zili',
        text34: 'Çın çın! Simitler çıtır çıtır pişti, sıcacık buhar çıktı.',
        text57: 'Fırın zili neşeyle çaldı; Bobo fırın küreğiyle altın rengi simitleri tezgâha indirdi.',
        choices: [
          { label: 'Biraz soğumasını bekleyelim', feedback: 'Sabırlı bekleyiş! Ilık simitler şimdi güvenle yenebilir.' },
          { label: 'Süt sürahisini hazırlayalım', feedback: 'Sıcacık süt ve çıtır simit harika bir sabah ikilisi!' },
        ],
      },
      {
        title: 'Komşularla Kahvaltı Şöleni',
        text34: 'Tüm dostlar terasta toplandı, simitlerini bölüşüp gülümsedi.',
        text57: 'Paylaşılan her lokma masal kasabasını biraz daha ısıttı; Bobo neşeyle el salladı.',
        choices: [
          { label: 'Kuşlara kırıntı bırakalım', feedback: 'Minik serçeler cıvıldayarak teşekkür etti!' },
          { label: 'Yarın için tarif yazalım', feedback: 'Bobo tarif defterine gülümseyen bir simit çizdi!' },
        ],
      },
    ],
  },
  {
    id: 'tale_berry_cupcake_box',
    packTheme: 'bakery',
    themeLabel: 'Masal Pastanesi',
    tr: 'Çilekli Kapkek Sürprizi',
    en: 'The Berry Cupcake Surprise',
    coverFile: 'story-cover-berry-cupcake-box.svg',
    accent: '#F09BA8',
    summary: {
      age34: 'Bobo arkadaşı için pembe kremalı çilekli kapkek hazırladı.',
      age57: 'Pastane terasında kurdeleli bir hediye kutusu hazırlayan Bobo, özenli süslemenin mutluluğunu keşfetti.',
    },
    scenes: [
      {
        title: 'Köpük Köpük Krema',
        text34: 'Çırpıcı tel döndü, kâsede pembe bulut gibi krema oldu.',
        text57: 'Bobo çilek püresini kremaya ekledi ve ritmik hareketlerle yumuşacık bir köpük çırptı.',
        choices: [
          { label: 'Yavaşça karıştıralım', feedback: 'Pürüzsüz ve ipek gibi pembe bir krema oldu!' },
          { label: 'Çilek koklayalım', feedback: 'Mmm! Yaz bahçesi gibi mis kokuyor.' },
        ],
      },
      {
        title: 'Yıldız Krema Süslemesi',
        text34: 'Krema torbasından pembe yıldızlar kapkekin üstüne kondu.',
        text57: 'Bobo krema torbasını nazikçe sıktı, her kapkekin tepesine spiral bir taç kondurdu.',
        choices: [
          { label: 'Üstüne çilek koyalım', feedback: 'Kırmızı minik çilek kapkeke taç gibi yakıştı!' },
          { label: 'Renkli şeker serpelim', feedback: 'Minik pastel tanecikler gökkuşağı gibi parladı!' },
        ],
      },
      {
        title: 'Kurdeleli Hediye Kutusu',
        text34: 'Kapkekler pembe kutuya yerleşti, üstüne fiyonk bağlandı.',
        text57: 'Bobo pasta kutusunu dikkatlice kapattı ve kurdeleyi kelebek kanadı gibi bağladı.',
        choices: [
          { label: 'Kalp çizili kart ekleyelim', feedback: 'Kendi çizdiğin kart hediyeyi çok daha özel yaptı!' },
          { label: 'Kutuyu iki elle taşıyalım', feedback: 'Dengeli ve özenli adımlarla tek bir krema bile bozulmadı.' },
        ],
      },
      {
        title: 'Bahçede Tatlı Teşekkür',
        text34: 'Arkadaşı kutuyu açınca çok sevindi ve Bobo’ya sarıldı.',
        text57: 'Terastaki çiçeklerin arasında kapkekler paylaşıldı; emek verip hediye etmenin neşesi kalpleri doldurdu.',
        choices: [
          { label: 'Birlikte çay-süt içelim', feedback: 'Sıcak süt eşliğinde neşeli sohbet başladı!' },
          { label: 'Yeni meyveli tart deneyelim', feedback: 'Sıradaki pastane macerası şimdiden hazır!' },
        ],
      },
    ],
  },
  {
    id: 'tale_friendship_cup',
    packTheme: 'sports',
    themeLabel: 'Spor Olimpiyatı',
    tr: 'Güneşli Saha ve Dostluk Kupası',
    en: 'Sunny Field and the Friendship Cup',
    coverFile: 'story-cover-friendship-cup.svg',
    accent: '#82B98C',
    summary: {
      age34: 'Bobo ve arkadaşları çim sahada paslaştı, herkes birlikte kazandı.',
      age57: 'Güneşli çim sahadaki dostluk maçında Bobo, gol atmaktan daha güzel olanın takımca paslaşmak olduğunu gördü.',
    },
    scenes: [
      {
        title: 'Isınma ve Esneme',
        text34: 'Oyun başlamadan kollar yukarı uzandı, bacaklar esnedi.',
        text57: 'Bobo düdüğü çalmadan önce tüm arkadaşlarına kedi-kuş esnemesi yaptırdı.',
        choices: [
          { label: 'Güneş şapkamızı takalım', feedback: 'Süper! Güneşli sahada gözlerimiz çok rahat.' },
          { label: 'Su mataramızı yanımıza alalım', feedback: 'Oyun molasında serin suyumuz hazır olacak!' },
        ],
      },
      {
        title: 'Paslaşan Takım',
        text34: 'Top bir Bobo’da, bir Pırıl’da! Herkes topa dokunup güldü.',
        text57: 'Bobo kaleye yakınken topu bekleyen küçük dostunu gördü ve ona yumuşak bir pas uzattı.',
        choices: [
          { label: 'Arkadaşına pas ver', feedback: 'Harika takım ruhu! Arkadaşın sevinçle golü attı!' },
          { label: 'Hep birlikte alkışla', feedback: 'Alkışlar çim sahada neşe dalgası gibi yayıldı!' },
        ],
      },
      {
        title: 'Düşen Dostu Kaldırmak',
        text34: 'Minik kirpi çime yumuşakça düştü, Bobo hemen elini uzattı.',
        text57: 'Oyun bir an durdu; tüm oyuncular gelip kirpinin iyi olduğunu sordu ve gülümsedi.',
        choices: [
          { label: 'El uzatıp kaldıralım', feedback: 'Gerçek centilmenlik! Kirpi teşekkür edip oyuna döndü.' },
          { label: 'Kısa su molası verelim', feedback: 'Herkes suyundan bir yudum alıp tazelendi!' },
        ],
      },
      {
        title: 'Herkese Dostluk Kupası',
        text34: 'Maç bitince herkes el ele tutuştu, Dostluk Kupası parladı!',
        text57: 'Günün sonunda skor değil kahkahalar sayıldı; altın Dostluk Kupası elden ele dolaştı.',
        choices: [
          { label: 'Gökkuşağı madalyası takalım', feedback: 'Deneyen ve gülümseyen her çocuk şampiyon!' },
          { label: 'Takım fotoğrafı çekelim', feedback: 'Peynir! Çim sahada unutulmaz bir dostluk anısı.' },
        ],
      },
    ],
  },
  {
    id: 'tale_rainbow_parkour',
    packTheme: 'sports',
    themeLabel: 'Hareket Parkuru',
    tr: 'Gökkuşağı Parkurunda Denge',
    en: 'Balance at the Rainbow Parkour',
    coverFile: 'story-cover-rainbow-parkour.svg',
    accent: '#8BB9D9',
    summary: {
      age34: 'Bobo zıpzıp trambolinden atladı, scooterla dengede kaydı.',
      age57: 'Gökkuşağı Hareket Parkuru’nda her engeli kendi hızında aşan Bobo, denemenin ve nefes almanın gücünü keşfetti.',
    },
    scenes: [
      {
        title: 'Atlama İpi Ritmi',
        text34: 'Bir, iki, üç! Bobo renkli ipin üstünden neşeyle zıpladı.',
        text57: 'Bobo önce yavaş ritim tuttu, sonra arkadaşlarıyla şarkı söyleyerek ip atladı.',
        choices: [
          { label: 'Yavaş ritimle başla', feedback: 'Harika denge! Her sıçrayış daha kolay geliyor.' },
          { label: 'Şarkıyla zıpla', feedback: 'Ritim tutunca ayaklar bulut gibi hafifledi!' },
        ],
      },
      {
        title: 'Denge Scooterı Virajı',
        text34: 'Scooter kıvrımlı yoldan nazikçe süzüldü.',
        text57: 'Bobo kaskını kontrol etti, iki ayağını sırayla kullanarak rengârenk kukaların arasından geçti.',
        choices: [
          { label: 'Kukaların etrafından kıvrıl', feedback: 'Usta denge! Hiçbir kuka devrilmedi.' },
          { label: 'Fren yapmayı dene', feedback: 'Güvenli duruş! Kontrol hep sende.' },
        ],
      },
      {
        title: 'Zıpzıp Trambolin ve Nefes',
        text34: 'Zıp zıp! Bobo bulutlara el sallayıp yoga matında dinlendi.',
        text57: 'Üç yumuşak sıçrayıştan sonra Bobo yoga matına oturdu, derin bir çiçek nefesi aldı.',
        choices: [
          { label: 'Çiçek kokla, mum üfle', feedback: 'Kalp atışları sakinleşti, beden tazelendi.' },
          { label: 'Ağaç pozu yap', feedback: 'Köklerin güçlü, dalların gökyüzüne uzanıyor!' },
        ],
      },
      {
        title: 'Parkur Bayrağında Kucaklaşma',
        text34: 'Bitiş bayrağı dalgalandı, tüm dostlar birbirini alkışladı.',
        text57: 'Hızlı olmak değil keyifle tamamlamak önemliydi; Bobo parkur bayrağının altında gökkuşağı madalyasını aldı.',
        choices: [
          { label: 'Frizbi atarak kutlayalım', feedback: 'Sarı frizbi gökyüzünde yumuşak bir yay çizdi!' },
          { label: 'Parkuru dostlarla baştan kuralım', feedback: 'Yeni yaratıcı parkur için herkes çok heyecanlı!' },
        ],
      },
    ],
  },
  {
    id: 'tale_origami_paper_boat',
    packTheme: 'crafts',
    themeLabel: 'Origami Atölyesi',
    tr: 'Kağıt Tekne ve Dere Yolculuğu',
    en: 'The Paper Boat Stream Journey',
    coverFile: 'story-cover-origami-paper-boat.svg',
    accent: '#8CBAD8',
    summary: {
      age34: 'Bobo mavi kağıttan tekne katladı ve derede yüzdürdü.',
      age57: 'Düz bir kare kağıdı sabırla katlayıp yelkenliye dönüştüren Bobo, çayır deresinde minik bir masal yolculuğu başlattı.',
    },
    scenes: [
      {
        title: 'Kare Kağıdın Sırrı',
        text34: 'Masanın üstünde mavi, sarı ve pembe kağıtlar parladı.',
        text57: 'Bobo gökyüzü mavisi kağıdı seçti, kenarlarını özenle eşleştirip ilk kat izini bastırdı.',
        choices: [
          { label: 'İkiye düzgün katlayalım', feedback: 'Köşeler tam öpüştü, harika bir başlangıç!' },
          { label: 'Kenarlara yıldız çizelim', feedback: 'Teknenin yelkeninde minik yıldızlar parlayacak!' },
        ],
      },
      {
        title: 'Şapkadan Tekneye Dönüşüm',
        text34: 'Kağıt önce şapka oldu, sonra açınca tekneye dönüştü!',
        text57: 'Katlar nazikçe açılıp çekilince sihir gibi bir yelkenli ortaya çıktı; Bobo hayranlıkla baktı.',
        choices: [
          { label: 'Yelkeni düzeltelim', feedback: 'Dimdik duran yelken rüzgârı yakalamaya hazır!' },
          { label: 'Minik kağıt bayrak yapıştıralım', feedback: 'Yapıştırıcıyla minik sarı bayrak tepeye kondu!' },
        ],
      },
      {
        title: 'Çayır Deresinde Süzülüş',
        text34: 'Tekne suya kondu, dalgalar onu nazikçe ileri taşıdı.',
        text57: 'Bobo dere kenarında yürüyerek teknesini izledi; nilüfer yaprakları arasından süzülen tekneye kelebekler eşlik etti.',
        choices: [
          { label: 'Hafifçe üfleyip rüzgâr olalım', feedback: 'Fuuu! Kağıt tekne neşeyle hızlandı!' },
          { label: 'Kıyıdaki kurbağaya el sallayalım', feedback: 'Vrak vrak! Kurbağa kaptana selam verdi.' },
        ],
      },
      {
        title: 'Tekne Limana Ulaştı',
        text34: 'Tekne çiçekli kıyıya vardı, Bobo onu güvenle kuruttu.',
        text57: 'Bobo kağıt teknesini sudan alıp güneşli bir taşın üstünde kuruttu; ertesi gün arkadaşlarına katlamayı öğretecekti.',
        choices: [
          { label: 'Şimdi kağıt uçak katlayalım', feedback: 'Suda tekne, gökyüzünde kağıt uçak!' },
          { label: 'Anı rafına koyalım', feedback: 'Origami tekne atölyenin en güzel hatırası oldu.' },
        ],
      },
    ],
  },
  {
    id: 'tale_pompom_crane_workshop',
    packTheme: 'crafts',
    themeLabel: 'El Sanatları',
    tr: 'Renkli Ponponlar ve Origami Turna',
    en: 'Colorful Pompoms and the Paper Crane',
    coverFile: 'story-cover-pompom-crane.svg',
    accent: '#C4B1DF',
    summary: {
      age34: 'Bobo masada ponpon, hamur ve origami kuşla harika süs yaptı.',
      age57: 'Yağmurlu bir öğleden sonra el sanatları masasında buluşan Bobo ve dostları, sabırla katladıkları turna kuşuyla odayı bahara çevirdi.',
    },
    scenes: [
      {
        title: 'Yaratıcı Masa Hazır',
        text34: 'Güvenli makas, yapıştırıcı ve ponpon kavanozu masaya dizildi.',
        text57: 'Bobo renkli kağıtları, doğal oyun hamurunu ve yumuşacık ponponları düzenli bir yarım daire şeklinde yerleştirdi.',
        choices: [
          { label: 'Önce hamurdan çiçek yapalım', feedback: 'Sarı ve lila hamurlardan harika bir çiçek açtı!' },
          { label: 'Pembe kağıt seçelim', feedback: 'Origami turna kuşu için yumuşacık bahar rengi!' },
        ],
      },
      {
        title: 'Kanat Çırpan Origami Turna',
        text34: 'Kat kat kağıtlar birleşti, pembe bir kuş kanat açtı!',
        text57: 'Zor görünen bir katta Bobo derin nefes aldı, adım adım tekrar denedi ve turnanın zarif kanatlarını açtı.',
        choices: [
          { label: 'Sabırla tekrar deneyelim', feedback: 'Aferin! Denemek ellerimizi her seferinde ustalaştırır.' },
          { label: 'Kanatlara minik kalp çizelim', feedback: 'Turna kuşu sevgi mesajı taşır gibi görünüyor!' },
        ],
      },
      {
        title: 'Ponpon Gökkuşağı',
        text34: 'Renkli ponponlar karton buluta yapıştı, pofuduk oldu.',
        text57: 'Küt uçlu güvenli makasla kesilen kağıt şeritler ve ponponlar birleşip masaya rengârenk bir gökkuşağı kurdu.',
        choices: [
          { label: 'Origami lale de ekleyelim', feedback: 'Kağıt lale gökkuşağının altına bahar getirdi!' },
          { label: 'Masayı birlikte toplayalım', feedback: 'Kağıt kırpıntıları geri dönüşüm kutusuna gitti, tertemiz!' },
        ],
      },
      {
        title: 'Küçük Sanat Galerisi',
        text34: 'Tüm eserler pencere önüne dizildi, güneş onları parlattı.',
        text57: 'Bobo ve dostları atölye köşesinde küçük bir sergi açtı; her çocuk kendi hayal gücünü gururla anlattı.',
        choices: [
          { label: 'Sergiyi alkışlayalım', feedback: 'Yaşasın! Her minik el harika bir sanatçı!' },
          { label: 'Bir eseri arkadaşına hediye et', feedback: 'Paylaşılan el emeği yüzlerde kocaman gülümseme açtı!' },
        ],
      },
    ],
  },
];

function renderOrigamiCraftSvg(id) {
  switch (id) {
    case 'paper_crane':
      return WRAP_ICON(
        'p39_crane',
        `
        <ellipse cx="120" cy="192" rx="58" ry="10" fill="#EBD3DC"/>
        <polygon points="120,118 44,74 96,138" fill="#F7BAC7" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="120,118 196,68 148,136" fill="#F19EAE" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="88,136 120,112 152,136 120,168" fill="#FAD2DC" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="88,136 66,92 52,100 76,144" fill="#F19EAE" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="152,136 184,96 174,146" fill="#E88B9E" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M96 138 L120 118 L148 136" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.65"/>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );

    case 'paper_boat':
      return WRAP_ICON(
        'p39_boat',
        `
        <path d="M40 176 Q74 164 108 176 T176 176 T204 176" fill="none" stroke="#9ACAE3" stroke-width="6"/>
        <path d="M54 190 Q94 180 134 190 T192 190" fill="none" stroke="#BCE0F2" stroke-width="4.5"/>
        <polygon points="120,56 78,132 162,132" fill="#FFFDF8" stroke="#3D322C" stroke-width="5"/>
        <polygon points="120,56 120,132 162,132" fill="#DCEFF8" stroke="#3D322C" stroke-width="4"/>
        <polygon points="46,126 194,126 168,166 72,166" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.2"/>
        <polygon points="72,166 120,136 168,166" fill="#A9D1E8" stroke="#3D322C" stroke-width="4"/>
        `,
        '#F2F9FD',
        '#CDE2F0'
      );

    case 'paper_plane':
      return WRAP_ICON(
        'p39_plane',
        `
        <path d="M44 174 C66 164 82 156 96 146" fill="none" stroke="#A6C8DC" stroke-width="4.5" stroke-dasharray="8 8"/>
        <polygon points="196,62 46,112 104,132" fill="#FCE094" stroke="#3D322C" stroke-width="5"/>
        <polygon points="196,62 104,132 142,174" fill="#F4C264" stroke="#3D322C" stroke-width="5"/>
        <polygon points="104,132 108,168 128,148" fill="#E3A54A" stroke="#3D322C" stroke-width="4.5"/>
        <line x1="196" y1="62" x2="104" y2="132" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF9EC',
        '#F2E0BA'
      );

    case 'paper_tulip':
    default:
      return WRAP_ICON(
        'p39_tulip',
        `
        <line x1="120" y1="126" x2="120" y2="194" stroke="#7AB383" stroke-width="8"/>
        <line x1="120" y1="126" x2="120" y2="194" stroke="#3D322C" stroke-width="3"/>
        <polygon points="120,174 72,146 92,190" fill="#9BC896" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="120,174 168,146 148,190" fill="#82B680" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="120,52 92,98 120,132 148,98" fill="#F49CAE" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="78,72 96,128 120,132 102,94" fill="#F8BAC7" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="162,72 144,128 120,132 138,94" fill="#EB879C" stroke="#3D322C" stroke-width="4.8"/>
        `,
        '#F4FAF4',
        '#D0E6D1'
      );
  }
}

function renderCraftToolSvg(id) {
  switch (id) {
    case 'safe_scissors':
      return WRAP_ICON(
        'p39_scissors',
        `
        <g transform="rotate(-18 120 120)">
          <path d="M116 122 L176 58 C184 52 192 60 186 70 L130 132 Z" fill="#D5DFE6" stroke="#3D322C" stroke-width="4.8"/>
          <path d="M116 122 L182 146 C192 150 188 162 176 160 L114 136 Z" fill="#C4D1DB" stroke="#3D322C" stroke-width="4.8"/>
          <circle cx="80" cy="96" r="24" fill="none" stroke="#F09AA8" stroke-width="14"/>
          <circle cx="80" cy="96" r="24" fill="none" stroke="#3D322C" stroke-width="4.2"/>
          <circle cx="80" cy="152" r="24" fill="none" stroke="#F09AA8" stroke-width="14"/>
          <circle cx="80" cy="152" r="24" fill="none" stroke="#3D322C" stroke-width="4.2"/>
          <circle cx="122" cy="126" r="6" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );

    case 'glue_stick':
      return WRAP_ICON(
        'p39_glue',
        `
        <g transform="rotate(-16 120 120)">
          <rect x="92" y="46" width="56" height="28" rx="10" fill="#F2F7FA" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="86" y="72" width="68" height="98" rx="14" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.2"/>
          <rect x="96" y="96" width="48" height="48" rx="10" fill="#FFF8EC" stroke="#3D322C" stroke-width="3.8"/>
          <polygon points="120,104 125,115 137,116 128,124 131,136 120,129 109,136 112,124 103,116 115,115" fill="#FCE08E" stroke="#3D322C" stroke-width="2.5"/>
          <rect x="84" y="166" width="72" height="26" rx="9" fill="#F4C266" stroke="#3D322C" stroke-width="4.8"/>
        </g>
        `,
        '#F3F9FD',
        '#CEE2F0'
      );

    case 'pompom_jar':
      return WRAP_ICON(
        'p39_pompom',
        `
        <ellipse cx="120" cy="194" rx="56" ry="10" fill="#E3D9F0"/>
        <rect x="78" y="48" width="84" height="22" rx="9" fill="#C4B1DF" stroke="#3D322C" stroke-width="4.8"/>
        <rect x="66" y="70" width="108" height="120" rx="26" fill="#FFFFFF" fill-opacity="0.78" stroke="#3D322C" stroke-width="5.2"/>
        <circle cx="96" cy="164" r="18" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="136" cy="166" r="18" fill="#FCE08E" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="116" cy="136" r="18" fill="#9BC9B8" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="92" cy="112" r="16" fill="#95C2DE" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="144" cy="118" r="17" fill="#C8B4E3" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="120" cy="96" r="14" fill="#F5B482" stroke="#3D322C" stroke-width="3.8"/>
        `,
        '#F9F5FD',
        '#E1D5F2'
      );

    case 'play_clay':
    default:
      return WRAP_ICON(
        'p39_clay',
        `
        <ellipse cx="120" cy="188" rx="74" ry="12" fill="#EEDCC2"/>
        <path d="M56 154 C54 114 82 94 114 102 C142 108 156 134 150 162 C144 180 62 182 56 154 Z" fill="#F4C266" stroke="#3D322C" stroke-width="5"/>
        <path d="M118 118 C126 88 158 76 178 96 C194 114 188 154 166 168 C144 180 112 152 118 118 Z" fill="#F19EAE" stroke="#3D322C" stroke-width="5"/>
        <circle cx="102" cy="84" r="24" fill="#9BC8B6" stroke="#3D322C" stroke-width="4.8"/>
        <circle cx="102" cy="84" r="7" fill="#DDF0E7"/>
        <circle cx="94" cy="144" r="4" fill="#3D322C"/>
        <circle cx="114" cy="144" r="4" fill="#3D322C"/>
        <path d="M98 154 C102 159 108 159 112 154" fill="none" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#FFF8EE',
        '#F0DCBE'
      );
  }
}

function renderCraftSceneSvg(id) {
  if (id === 'sunny_craft_table') {
    return WRAP_SCENE(
      'p39_scene_table',
      `
      <rect width="1280" height="720" fill="url(#p39_scene_table_bg)"/>
      <rect x="86" y="64" width="320" height="230" rx="28" fill="#DCF1FA" stroke="#3D322C" stroke-width="6"/>
      <circle cx="176" cy="136" r="40" fill="#FCE294"/>
      <line x1="246" y1="64" x2="246" y2="294" stroke="#3D322C" stroke-width="5"/>
      <line x1="86" y1="178" x2="406" y2="178" stroke="#3D322C" stroke-width="5"/>
      <!-- Duvar panosu ve kağıt bayraklar -->
      <rect x="490" y="76" width="696" height="234" rx="24" fill="#F2DEC6" stroke="#3D322C" stroke-width="5.5"/>
      <polygon points="560,114 640,114 640,210 560,210" fill="#F9C5D2" stroke="#3D322C" stroke-width="4"/>
      <polygon points="680,126 768,126 768,220 680,220" fill="#FCE39A" stroke="#3D322C" stroke-width="4"/>
      <polygon points="810,114 900,114 900,208 810,208" fill="#B6DDCF" stroke="#3D322C" stroke-width="4"/>
      <polygon points="944,126 1034,126 1034,224 944,224" fill="#CBE2F4" stroke="#3D322C" stroke-width="4"/>
      <polygon points="1070,118 1148,118 1148,204 1070,204" fill="#DACBF0" stroke="#3D322C" stroke-width="4"/>
      <!-- Geniş ahşap atölye masası -->
      <rect x="52" y="424" width="1176" height="248" rx="30" fill="#E8C297" stroke="#3D322C" stroke-width="6"/>
      <rect x="82" y="446" width="1116" height="200" rx="20" fill="#FFF8EE" stroke="#3D322C" stroke-width="4.5"/>
      <!-- Masadaki renkli kağıtlar ve origami -->
      <rect x="148" y="486" width="144" height="114" rx="10" transform="rotate(-7 220 543)" fill="#F9C2D0" stroke="#3D322C" stroke-width="4"/>
      <rect x="284" y="492" width="144" height="114" rx="10" transform="rotate(6 356 549)" fill="#FCE294" stroke="#3D322C" stroke-width="4"/>
      <rect x="860" y="484" width="146" height="112" rx="10" transform="rotate(-5 933 540)" fill="#B6DDCF" stroke="#3D322C" stroke-width="4"/>
      <polygon points="640,486 588,566 692,566" fill="#9BC8E4" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="1072" cy="542" r="22" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      <circle cx="1114" cy="554" r="18" fill="#C4B1DF" stroke="#3D322C" stroke-width="4"/>
      `
    );
  }

  return WRAP_SCENE(
    'p39_scene_stream',
    `
    <rect width="1280" height="720" fill="#DAF0FA"/>
    <circle cx="1060" cy="126" r="54" fill="#FCE292"/>
    <path d="M0 368 C290 318 620 338 940 326 C1100 320 1200 336 1280 350 L1280 720 L0 720 Z" fill="#BEDBA1"/>
    <path d="M-20 510 C220 450 430 578 700 500 C940 430 1120 526 1300 472 L1300 660 C1060 704 860 612 610 662 C340 714 160 622 -20 668 Z" fill="#9BD0EA" stroke="#3D322C" stroke-width="5"/>
    <path d="M90 564 Q190 544 290 564 M560 554 Q660 534 760 554 M960 540 Q1060 520 1160 540" fill="none" stroke="#E4F6FD" stroke-width="6"/>
    <!-- Dere üzerindeki kağıt tekneler -->
    <g transform="translate(360 492)">
      <polygon points="60,0 26,56 94,56" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="8,52 112,52 94,80 26,80" fill="#F4A3B3" stroke="#3D322C" stroke-width="4.5"/>
    </g>
    <g transform="translate(760 468)">
      <polygon points="56,0 24,52 88,52" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="8,48 104,48 88,74 24,74" fill="#FCE08E" stroke="#3D322C" stroke-width="4.5"/>
    </g>
    <!-- Kıyı çiçekleri -->
    <circle cx="196" cy="436" r="18" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.5"/>
    <circle cx="196" cy="436" r="6" fill="#FCE08E"/>
    <circle cx="1086" cy="416" r="18" fill="#C4B1DF" stroke="#3D322C" stroke-width="3.5"/>
    <circle cx="1086" cy="416" r="6" fill="#FCE08E"/>
    `
  );
}

function renderMakerPlayCoverSvg(taleId) {
  switch (taleId) {
    case 'tale_warm_simit_morning':
      return WRAP_COVER(
        'p39_cov_simit',
        '#FFE9C8',
        '#F7D5AE',
        `
        <circle cx="180" cy="186" r="96" fill="#FFF7EB" opacity="0.72"/>
        <path d="M180 118 C222 118 252 148 252 190 C252 232 222 260 180 260 C138 260 108 232 108 190 C108 148 138 118 180 118 Z M180 152 C158 152 142 168 142 190 C142 212 158 226 180 226 C202 226 218 212 218 190 C218 168 202 152 180 152 Z" fill="#E3A154" stroke="#3D322C" stroke-width="6" fill-rule="evenodd"/>
        <circle cx="152" cy="138" r="4" fill="#FFF5DA"/>
        <circle cx="208" cy="142" r="4" fill="#FFF5DA"/>
        <circle cx="232" cy="196" r="4" fill="#FFF5DA"/>
        <circle cx="132" cy="204" r="4" fill="#FFF5DA"/>
        <path d="M156 102 C150 90 158 80 154 70 M182 96 C176 84 184 74 180 64 M208 102 C202 90 210 80 206 70" fill="none" stroke="#D9985A" stroke-width="4.5"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#D5A678" stroke-width="6"/>
        `
      );

    case 'tale_berry_cupcake_box':
      return WRAP_COVER(
        'p39_cov_cupcake',
        '#FFEBF0',
        '#F6CBD6',
        `
        <circle cx="180" cy="184" r="96" fill="#FFF9FA" opacity="0.78"/>
        <path d="M126 196 L234 196 L220 256 L140 256 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M114 196 C110 168 134 156 152 158 C148 136 168 122 188 124 C208 126 218 142 214 156 C234 158 248 172 242 196 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="5.5"/>
        <circle cx="180" cy="108" r="18" fill="#E86E78" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M168 92 C176 82 184 82 192 92" fill="#7DB584" stroke="#3D322C" stroke-width="3.8"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#E09EAE" stroke-width="6"/>
        `
      );

    case 'tale_friendship_cup':
      return WRAP_COVER(
        'p39_cov_cup',
        '#DFF4E2',
        '#BFE2C4',
        `
        <circle cx="180" cy="184" r="96" fill="#F6FCF6" opacity="0.78"/>
        <path d="M126 130 C98 130 98 178 130 182 M234 130 C262 130 262 178 230 182" fill="none" stroke="#3D322C" stroke-width="6"/>
        <path d="M126 116 L234 116 L222 186 C218 208 202 222 180 222 C158 222 142 208 138 186 Z" fill="#F6C96A" stroke="#3D322C" stroke-width="5.5"/>
        <rect x="168" y="222" width="24" height="24" fill="#E5B150" stroke="#3D322C" stroke-width="4.8"/>
        <rect x="138" y="244" width="84" height="22" rx="8" fill="#8C6B54" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M180 148 C188 138 202 144 198 156 C194 168 180 178 180 178 C180 178 166 168 162 156 C158 144 172 138 180 148 Z" fill="#F08D9C" stroke="#3D322C" stroke-width="3.8"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#8CC494" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#85B98E" stroke-width="6"/>
        `
      );

    case 'tale_rainbow_parkour':
      return WRAP_COVER(
        'p39_cov_parkour',
        '#DCF0FA',
        '#C3E2F4',
        `
        <path d="M74 236 A106 106 0 0 1 286 236" fill="none" stroke="#F4A3B3" stroke-width="18"/>
        <path d="M92 236 A88 88 0 0 1 268 236" fill="none" stroke="#FCE08E" stroke-width="18"/>
        <path d="M110 236 A70 70 0 0 1 250 236" fill="none" stroke="#A6D6A0" stroke-width="18"/>
        <circle cx="180" cy="212" r="34" fill="#FFFDF8" stroke="#3D322C" stroke-width="5"/>
        <polygon points="180,192 186,205 200,206 190,215 192,228 180,221 168,228 170,215 160,206 174,205" fill="#F6C96A" stroke="#3D322C" stroke-width="3"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#8BB9D9" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#8BB9D9" stroke-width="6"/>
        `
      );

    case 'tale_origami_paper_boat':
      return WRAP_COVER(
        'p39_cov_boat',
        '#E1F3FC',
        '#BFE1F2',
        `
        <circle cx="180" cy="178" r="94" fill="#FFFFFF" opacity="0.72"/>
        <polygon points="180,104 134,186 226,186" fill="#FFFDF8" stroke="#3D322C" stroke-width="5.5"/>
        <polygon points="94,180 266,180 236,226 124,226" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M74 246 Q128 232 180 246 T286 246" fill="none" stroke="#6FAAD0" stroke-width="7"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#9BC9E3" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#88B9D6" stroke-width="6"/>
        `
      );

    case 'tale_pompom_crane_workshop':
    default:
      return WRAP_COVER(
        'p39_cov_crane',
        '#F4ECFC',
        '#DFCFF3',
        `
        <circle cx="180" cy="182" r="96" fill="#FFFFFF" opacity="0.76"/>
        <polygon points="180,174 96,124 152,196" fill="#F7BAC7" stroke="#3D322C" stroke-width="5"/>
        <polygon points="180,174 264,120 210,196" fill="#F19EAE" stroke="#3D322C" stroke-width="5"/>
        <polygon points="146,196 180,168 214,196 180,234" fill="#FAD2DC" stroke="#3D322C" stroke-width="5"/>
        <circle cx="108" cy="236" r="16" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
        <circle cx="252" cy="236" r="16" fill="#9BC9B8" stroke="#3D322C" stroke-width="4"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#C4B1DF" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#B6A0D4" stroke-width="6"/>
        `
      );
  }
}

function getMakerPlayTaleById(id) {
  return MAKER_PLAY_TALES_6.find((t) => t.id === id) || MAKER_PLAY_TALES_6[0];
}

function playCraftSparkleCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = __bdsSes();
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [freq, freq * 1.33].forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_MAKER_PLAY_PACK39 = {
    ORIGAMI_CRAFTS_4,
    CRAFT_TOOLS_4,
    CRAFT_SCENES_2,
    MAKER_PLAY_TALES_6,
    renderOrigamiCraftSvg,
    renderCraftToolSvg,
    renderCraftSceneSvg,
    renderMakerPlayCoverSvg,
    getMakerPlayTaleById,
    playCraftSparkleCue,
  };
}

})();
