// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (16, 17, 18, 19, 20, 21)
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
