/**
 * ============================================================================
 * BOYA · DUY · SÖYLE — PAKET 56: ÇİFT DİLLİ SESLİ RESİMLİ SÖZLÜK UI KİTİ v2
 * ============================================================================
 * 100% Art Bible uyumlu, 10 el yapımı hikâye kitabı SVG varlığı:
 *   - 2 Sözlük Sahnesi (1280×720):
 *       scene_dictionary_oak_desk, scene_dictionary_star_shelf
 *   - 8 Çift Dilli Resimli Kelime Kartı (240×240):
 *       word_sun, word_cloud, word_star, word_butterfly,
 *       word_tree, word_boat, word_book, word_rainbow
 * + WebAudio tınısı (playWordChimeCue) & gerçek SpeechSynthesis TR/EN telaffuz (speakBilingualText).
 */

const INK = '#3D322C';
const PAPER = '#FAF7F2';

export const DICTIONARY_SCENES_2 = [
  {
    id: 'scene_dictionary_oak_desk',
    title: 'Güneşli Kelime Masası',
    subtitle: 'Ahşap kitaplık, sıcak ışık ve çift dilli resimli kelime köşesi',
    width: 1280,
    height: 720,
    category: 'scene',
  },
  {
    id: 'scene_dictionary_star_shelf',
    title: 'Yıldızlı Gece Sözlük Rafı',
    subtitle: 'Akşam sakin modunda fener ışıklı masal sözlüğü',
    width: 1280,
    height: 720,
    category: 'scene',
  },
];

export const BILINGUAL_WORDS_8 = [
  {
    id: 'word_sun',
    tr: 'Güneş',
    en: 'Sun',
    exampleTr: 'Güneş sabahları masal kasabasını ısıtır.',
    exampleEn: 'The warm sun smiles over our storybook town.',
    bg: '#FFF4D4',
    accent: '#E2A343',
    noteFreq: 523.25,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_cloud',
    tr: 'Bulut',
    en: 'Cloud',
    exampleTr: 'Yumuşacık beyaz bulut gökyüzünde süzülür.',
    exampleEn: 'A fluffy white cloud drifts gently in the sky.',
    bg: '#EDF5FA',
    accent: '#6F9DBB',
    noteFreq: 587.33,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_star',
    tr: 'Yıldız',
    en: 'Star',
    exampleTr: 'Gece olunca altın yıldızlar göz kırpar.',
    exampleEn: 'Golden stars twinkle softly at bedtime.',
    bg: '#F4EEFA',
    accent: '#8E77B8',
    noteFreq: 659.25,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_butterfly',
    tr: 'Kelebek',
    en: 'Butterfly',
    exampleTr: 'Renkli kelebek papatyaların üstünde uçar.',
    exampleEn: 'A bright butterfly flutters over the daisies.',
    bg: '#FCEEF1',
    accent: '#D87D8F',
    noteFreq: 698.46,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_tree',
    tr: 'Ağaç',
    en: 'Tree',
    exampleTr: 'Büyük meşe ağacı kuşlara yuva olur.',
    exampleEn: 'The friendly oak tree shelters little birds.',
    bg: '#EAF5EC',
    accent: '#6F9F7D',
    noteFreq: 783.99,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_boat',
    tr: 'Tekne',
    en: 'Boat',
    exampleTr: 'Kâğıt tekne berrak derede yolculuk yapar.',
    exampleEn: 'The paper boat sails along the calm stream.',
    bg: '#E8F4F7',
    accent: '#5B98AD',
    noteFreq: 880.0,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_book',
    tr: 'Kitap',
    en: 'Book',
    exampleTr: 'Her masal kitabı yeni bir macera açar.',
    exampleEn: 'Every storybook opens a brand new adventure.',
    bg: '#FCEEE6',
    accent: '#C86D4A',
    noteFreq: 987.77,
    width: 240,
    height: 240,
    category: 'word',
  },
  {
    id: 'word_rainbow',
    tr: 'Gökkuşağı',
    en: 'Rainbow',
    exampleTr: 'Yağmurdan sonra yedi renkli gökkuşağı çıkar.',
    exampleEn: 'A seven-color rainbow arches after the rain.',
    bg: '#FFF6E8',
    accent: '#E07A5F',
    noteFreq: 1046.5,
    width: 240,
    height: 240,
    category: 'word',
  },
];

function paperFilter(uid) {
  return `
    <filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.036" numOctaves="3" seed="56" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
      <feComposite in="SourceGraphic" in2="softNoise" operator="over"/>
    </filter>`;
}

export function renderDictionarySceneSvg(sceneId, uid = 'p56_sc') {
  if (sceneId === 'scene_dictionary_star_shelf') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Yıldızlı Gece Sözlük Rafı">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#222641"/>
      <stop offset="100%" stop-color="#353B5E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_bg)"/>
    <circle cx="190" cy="134" r="56" fill="#FCE5A2" opacity="0.22"/>
    <circle cx="190" cy="134" r="34" fill="#FCE5A2" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="1060" cy="128" r="10" fill="#FCE5A2"/>
    <circle cx="964" cy="184" r="7" fill="#FCE5A2"/>
    <circle cx="380" cy="112" r="8" fill="#FCE5A2"/>
    <rect x="0" y="510" width="1280" height="210" fill="#6F5647" stroke="${INK}" stroke-width="5"/>
    <rect x="92" y="346" width="84" height="164" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="186" y="370" width="76" height="140" rx="14" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1028" y="354" width="86" height="156" rx="14" fill="#9A84C2" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1124" y="378" width="72" height="132" rx="14" fill="#E8B356" stroke="${INK}" stroke-width="4.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="Güneşli Kelime Masası">
  <defs>
    ${paperFilter(uid)}
    <linearGradient id="${uid}_wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDF8EE"/>
      <stop offset="100%" stop-color="#F2E6D4"/>
    </linearGradient>
    <linearGradient id="${uid}_desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7C8A4"/>
      <stop offset="100%" stop-color="#CFA57B"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_wall)"/>
    <rect x="90" y="76" width="230" height="240" rx="28" fill="#E6F4FA" stroke="${INK}" stroke-width="5"/>
    <line x1="205" y1="76" x2="205" y2="316" stroke="${INK}" stroke-width="4.5"/>
    <line x1="90" y1="196" x2="320" y2="196" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="154" cy="134" r="24" fill="#FCE08B" stroke="${INK}" stroke-width="3.8"/>
    <rect x="0" y="486" width="1280" height="234" fill="url(#${uid}_desk)" stroke="${INK}" stroke-width="5"/>
    <rect x="980" y="328" width="74" height="158" rx="14" fill="#C86D4A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1062" y="346" width="74" height="140" rx="14" fill="#81B29A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="1144" y="366" width="68" height="120" rx="14" fill="#F2CC6B" stroke="${INK}" stroke-width="4.5"/>
  </g>
</svg>`;
}

export function renderWordCardSvg(wordId, uid = 'p56_wd') {
  const item = BILINGUAL_WORDS_8.find((w) => w.id === wordId) || BILINGUAL_WORDS_8[0];
  let glyph = '';

  if (wordId === 'word_cloud') {
    glyph = `<path d="M 64 150 Q 48 150 48 132 Q 48 114 68 112 Q 76 86 106 86 Q 134 86 144 106 Q 168 106 174 126 Q 186 150 162 150 Z" fill="#FFFDF9" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="102" cy="126" r="4.5" fill="${INK}"/><circle cx="132" cy="126" r="4.5" fill="${INK}"/>
      <path d="M 110 136 Q 117 143 124 136" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  } else if (wordId === 'word_star') {
    glyph = `<path d="M 120 52 L 138 96 L 186 100 L 149 131 L 160 178 L 120 153 L 80 178 L 91 131 L 54 100 L 102 96 Z" fill="#FCE08B" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="108" cy="116" r="4.5" fill="${INK}"/><circle cx="132" cy="116" r="4.5" fill="${INK}"/>`;
  } else if (wordId === 'word_butterfly') {
    glyph = `<ellipse cx="86" cy="102" rx="34" ry="26" fill="#F2A4B4" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="154" cy="102" rx="34" ry="26" fill="#F2A4B4" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="94" cy="144" rx="24" ry="20" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <ellipse cx="146" cy="144" rx="24" ry="20" fill="#FCE08B" stroke="${INK}" stroke-width="5"/>
      <rect x="112" y="84" width="16" height="84" rx="8" fill="#6F5647" stroke="${INK}" stroke-width="4.5"/>`;
  } else if (wordId === 'word_tree') {
    glyph = `<rect x="106" y="136" width="28" height="52" rx="10" fill="#9E6A4F" stroke="${INK}" stroke-width="5"/>
      <circle cx="120" cy="96" r="44" fill="#81B29A" stroke="${INK}" stroke-width="5"/>
      <circle cx="88" cy="116" r="28" fill="#97C3A9" stroke="${INK}" stroke-width="5"/>
      <circle cx="152" cy="116" r="28" fill="#97C3A9" stroke="${INK}" stroke-width="5"/>`;
  } else if (wordId === 'word_boat') {
    glyph = `<polygon points="120,58 84,128 156,128" fill="#FFFDF8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="52,132 188,132 164,172 76,172" fill="#E07A5F" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M 48 184 Q 84 174 120 184 Q 156 194 192 184" fill="none" stroke="#6F9DBB" stroke-width="5" stroke-linecap="round"/>`;
  } else if (wordId === 'word_book') {
    glyph = `<path d="M 48 82 Q 86 68 120 88 Q 154 68 192 82 V 168 Q 154 154 120 174 Q 86 154 48 168 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>
      <line x1="120" y1="88" x2="120" y2="174" stroke="${INK}" stroke-width="4.5"/>
      <line x1="66" y1="108" x2="104" y2="108" stroke="#C86D4A" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="136" y1="108" x2="174" y2="108" stroke="#81B29A" stroke-width="4.5" stroke-linecap="round"/>`;
  } else if (wordId === 'word_rainbow') {
    glyph = `<path d="M 52 162 A 68 68 0 0 1 188 162" fill="none" stroke="#E07A5F" stroke-width="14" stroke-linecap="round"/>
      <path d="M 68 162 A 52 52 0 0 1 172 162" fill="none" stroke="#F2CC6B" stroke-width="14" stroke-linecap="round"/>
      <path d="M 84 162 A 36 36 0 0 1 156 162" fill="none" stroke="#81B29A" stroke-width="14" stroke-linecap="round"/>
      <path d="M 100 162 A 20 20 0 0 1 140 162" fill="none" stroke="#73AECF" stroke-width="12" stroke-linecap="round"/>`;
  } else {
    glyph = `<circle cx="120" cy="120" r="42" fill="#FCE08B" stroke="${INK}" stroke-width="5.5"/>
      <path d="M 120 56 V 42 M 120 198 V 184 M 56 120 H 42 M 198 120 H 184 M 75 75 L 65 65 M 165 75 L 175 65 M 75 165 L 65 175 M 165 165 L 175 175" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="106" cy="116" r="4.8" fill="${INK}"/><circle cx="134" cy="116" r="4.8" fill="${INK}"/>
      <path d="M 108 132 Q 120 142 132 132" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${item.tr} / ${item.en}">
  <defs>${paperFilter(uid)}</defs>
  <g filter="url(#${uid}_paper)">
    <rect x="18" y="18" width="204" height="204" rx="34" fill="#FFFDF8" stroke="${INK}" stroke-width="5.5"/>
    <rect x="30" y="30" width="180" height="180" rx="24" fill="${item.bg}" stroke="${item.accent}" stroke-width="3.5"/>
    ${glyph}
  </g>
</svg>`;
}

export function playWordChimeCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch {
    // Graceful no-op
  }
}

export function stopStorySpeech() {
  if (typeof window === 'undefined') return;
  try {
    if ('speechSynthesis' in window && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Graceful no-op
  }
}

export function speakBilingualText(text, lang = 'tr', onEnd) {
  if (typeof window === 'undefined') return false;
  try {
    if (!('speechSynthesis' in window) || !window.speechSynthesis) {
      if (typeof onEnd === 'function') onEnd();
      return false;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(String(text || ''));
    const targetPrefix = lang === 'en' ? 'en' : 'tr';
    utter.lang = lang === 'en' ? 'en-US' : 'tr-TR';
    utter.rate = 0.88;
    utter.pitch = 1.08;
    const voices = synth.getVoices ? synth.getVoices() : [];
    const matched = voices.find((v) => (v.lang || '').toLowerCase().startsWith(targetPrefix));
    if (matched) utter.voice = matched;
    utter.onend = () => {
      if (typeof onEnd === 'function') onEnd();
    };
    utter.onerror = () => {
      if (typeof onEnd === 'function') onEnd();
    };
    synth.speak(utter);
    return true;
  } catch {
    if (typeof onEnd === 'function') onEnd();
    return false;
  }
}

export const PACK56_BILINGUAL_DICTIONARY = {
  id: '56-cift-dilli-sesli-sozluk-v2',
  title: 'Çift Dilli Sesli Resimli Sözlük UI Kiti v2',
  count: 10,
  scenes: DICTIONARY_SCENES_2,
  words: BILINGUAL_WORDS_8,
  renderDictionarySceneSvg,
  renderWordCardSvg,
  playWordChimeCue,
  speakBilingualText,
  stopStorySpeech,
  palette: { ink: INK, paper: PAPER },
};

if (typeof window !== 'undefined') {
  window.BDS_BILINGUAL_DICTIONARY_PACK56 = PACK56_BILINGUAL_DICTIONARY;
}
