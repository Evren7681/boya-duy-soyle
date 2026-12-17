/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: 12 Çift Dilli Resimli Kelime Kartı (TR/EN Sözlük)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/bilingual-word-cards-12.js
 *
 * Sanat İncili %100 uyumlu:
 * - 12 adet 320×320 SVG illüstrasyon (görsel içinde metin YOK — TR/EN etiketleri arayüzde net tipografiyle gösterilir)
 * - 20 masal hotspot'ları ve 30 akşam sofrası kartlarıyla birebir uyumlu temel kelime hazinesi
 */

export const WORD_CARDS_12 = Object.freeze([
  { id: 'apple', wordTr: 'Elma', wordEn: 'Apple', phraseEn: 'Let us share an apple!', accent: '#E07A5F' },
  { id: 'sun', wordTr: 'Güneş', wordEn: 'Sun', phraseEn: 'Good morning, warm sun!', accent: '#F2CC8F' },
  { id: 'moon', wordTr: 'Ay', wordEn: 'Moon', phraseEn: 'Good night, gentle moon!', accent: '#B8A1D9' },
  { id: 'star', wordTr: 'Yıldız', wordEn: 'Star', phraseEn: 'Look at the bright star!', accent: '#F2CC8F' },
  { id: 'tree', wordTr: 'Ağaç', wordEn: 'Tree', phraseEn: 'Love our kindness tree!', accent: '#81B29A' },
  { id: 'flower', wordTr: 'Çiçek', wordEn: 'Flower', phraseEn: 'The flower is blooming!', accent: '#E89A84' },
  { id: 'cloud', wordTr: 'Bulut', wordEn: 'Cloud', phraseEn: 'A soft fluffy cloud!', accent: '#6BA3BE' },
  { id: 'rainbow', wordTr: 'Gökkuşağı', wordEn: 'Rainbow', phraseEn: 'See the rainbow colors!', accent: '#E07A5F' },
  { id: 'butterfly', wordTr: 'Kelebek', wordEn: 'Butterfly', phraseEn: 'Fly, little butterfly!', accent: '#6BA3BE' },
  { id: 'bird', wordTr: 'Kuş', wordEn: 'Bird', phraseEn: 'Sing a happy song, bird!', accent: '#81B29A' },
  { id: 'rocket', wordTr: 'Roket', wordEn: 'Rocket', phraseEn: 'Up, up goes the rocket!', accent: '#6BA3BE' },
  { id: 'heart', wordTr: 'Kalp', wordEn: 'Heart', phraseEn: 'A gift from my heart!', accent: '#E07A5F' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 12 çift dilli resimli kelime kartı illüstrasyonundan birini 320×320 SVG olarak üretir.
 * @param {'apple'|'sun'|'moon'|'star'|'tree'|'flower'|'cloud'|'rainbow'|'butterfly'|'bird'|'rocket'|'heart'} wordId
 * @param {{ uid?: string }} [options]
 */
export function renderWordCardIllustrationSvg(wordId, { uid = 'wcd' } = {}) {
  const meta = WORD_CARDS_12.find((w) => w.id === wordId) || WORD_CARDS_12[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'apple':
      art = `
        <path d="M160 110 C112 94 82 142 98 196 C112 232 146 236 160 224 C174 236 208 232 222 196 C238 142 208 94 160 110 Z" fill="#E07A5F"/>
        <path d="M160 108 C160 84 168 72 178 66" fill="none" stroke-width="5.5"/>
        <path d="M166 90 C186 68 214 78 202 98 C190 106 174 102 166 90 Z" fill="#81B29A"/>
        <path d="M122 138 C114 152 114 168 122 180" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.7"/>`;
      break;
    case 'sun':
      art = `
        <g stroke="#E07A5F" stroke-width="6"><path d="M160 56 L160 80 M160 240 L160 264 M56 160 L80 160 M240 160 L264 160 M86 86 L104 104 M216 216 L234 234 M234 86 L216 104 M104 216 L86 234"/></g>
        <circle cx="160" cy="160" r="62" fill="#F2CC8F"/>
        <circle cx="140" cy="152" r="5" fill="#3D322C"/><circle cx="180" cy="152" r="5" fill="#3D322C"/>
        <path d="M142 174 Q160 190 178 174" fill="none"/>`;
      break;
    case 'moon':
      art = `
        <path d="M184 78 C120 84 88 144 108 198 C130 238 194 244 228 212 C180 218 148 186 152 140 C154 112 166 92 184 78 Z" fill="#F2CC8F"/>
        <path d="M204 108 Q210 90 216 108 Q234 114 216 120 Q210 138 204 120 Q186 114 204 108 Z" fill="#B8A1D9"/>`;
      break;
    case 'star':
      art = `
        <path d="M160 66 L186 126 L252 134 L202 178 L216 242 L160 208 L104 242 L118 178 L68 134 L134 126 Z" fill="#F2CC8F"/>
        <circle cx="144" cy="156" r="5" fill="#3D322C"/><circle cx="176" cy="156" r="5" fill="#3D322C"/>
        <path d="M148 174 Q160 184 172 174" fill="none"/>`;
      break;
    case 'tree':
      art = `
        <path d="M142 252 L146 174 L174 174 L178 252 Z" fill="#B07A56"/>
        <path d="M88 174 C76 118 118 76 160 82 C202 76 244 118 232 174 C216 202 104 202 88 174 Z" fill="#81B29A"/>
        <circle cx="132" cy="134" r="10" fill="#E07A5F"/>
        <circle cx="188" cy="144" r="10" fill="#F2CC8F"/>
        <circle cx="160" cy="112" r="9" fill="#E07A5F"/>`;
      break;
    case 'flower':
      art = `
        <path d="M160 166 C158 206 162 232 160 256" fill="none" stroke="#81B29A" stroke-width="7"/>
        <path d="M160 218 C132 204 124 228 156 234 M160 212 C188 198 196 222 164 228" fill="#81B29A"/>
        <path d="M160 132 C132 84 188 84 160 132 C208 104 208 160 160 132 C188 180 132 180 160 132 C112 160 112 104 160 132 Z" fill="#E89A84"/>
        <circle cx="160" cy="132" r="22" fill="#F2CC8F"/>`;
      break;
    case 'cloud':
      art = `
        <path d="M74 196 C58 162 88 128 124 134 C144 96 202 96 222 132 C260 130 278 168 258 200 C238 218 96 220 74 196 Z" fill="#FFFDF7"/>
        <circle cx="142" cy="166" r="4.8" fill="#3D322C"/><circle cx="182" cy="166" r="4.8" fill="#3D322C"/>
        <path d="M150 184 Q162 194 174 184" fill="none"/>`;
      break;
    case 'rainbow':
      art = `
        <path d="M68 212 C78 112 242 112 252 212" fill="none" stroke="#E07A5F" stroke-width="18"/>
        <path d="M84 212 C94 132 226 132 236 212" fill="none" stroke="#F2CC8F" stroke-width="16"/>
        <path d="M100 212 C110 152 210 152 220 212" fill="none" stroke="#81B29A" stroke-width="15"/>
        <path d="M116 212 C124 172 196 172 204 212" fill="none" stroke="#6BA3BE" stroke-width="14"/>
        <path d="M58 214 C56 192 88 188 100 204 C112 218 64 228 58 214 Z M220 204 C232 188 264 192 262 214 C256 228 208 218 220 204 Z" fill="#FFFDF7"/>`;
      break;
    case 'butterfly':
      art = `
        <path d="M152 148 C110 82 64 98 76 154 C84 182 128 184 152 170 Z M168 148 C210 82 256 98 244 154 C236 182 192 184 168 170 Z" fill="#6BA3BE"/>
        <path d="M152 174 C110 176 90 210 110 232 C130 246 154 222 156 188 Z M168 174 C210 176 230 210 210 232 C190 246 166 222 164 188 Z" fill="#F2CC8F"/>
        <path d="M152 122 C160 118 168 122 168 208 C164 224 156 224 152 208 Z" fill="#3D322C"/>`;
      break;
    case 'bird':
      art = `
        <path d="M84 176 C88 122 142 98 196 112 C222 120 236 144 234 174 C228 206 188 222 142 220 C106 218 82 202 84 176 Z" fill="#6BA3BE"/>
        <path d="M126 166 C146 146 184 148 192 172 C176 190 144 188 126 166 Z" fill="#81B29A"/>
        <path d="M230 148 L254 156 L230 168 Z" fill="#F2CC8F"/>
        <circle cx="204" cy="144" r="5" fill="#3D322C"/>
        <path d="M148 220 L146 244 M174 220 L178 244" fill="none" stroke-width="4.5"/>`;
      break;
    case 'rocket':
      art = `
        <path d="M134 210 C130 236 146 254 160 264 C174 254 190 236 186 210 Z" fill="#F2CC8F"/>
        <path d="M126 176 L96 212 L124 214 Z M194 176 L224 212 L196 214 Z" fill="#E07A5F"/>
        <path d="M126 132 C136 92 150 74 160 64 C170 74 184 92 194 132 C204 166 200 198 190 214 L130 214 C120 198 116 166 126 132 Z" fill="#6BA3BE"/>
        <circle cx="160" cy="154" r="22" fill="#FFFDF7"/>`;
      break;
    case 'heart':
    default:
      art = `
        <path d="M160 116 C132 76 74 96 88 148 C102 196 160 242 160 242 C160 242 218 196 232 148 C246 96 188 76 160 116 Z" fill="#E07A5F"/>
        <path d="M118 134 C110 148 114 162 124 174" fill="none" stroke="#FFFDF7" stroke-width="7" opacity="0.72"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="Kelime Kartı: ${meta.wordTr} / ${meta.wordEn}" data-word-id="${meta.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="16" y="16" width="288" height="288" rx="34" fill="#FFFDF7"/>
      <rect x="28" y="28" width="264" height="264" rx="26" fill="${meta.accent}" fill-opacity="0.14" stroke="${meta.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORD_CARDS_PACK11 = {
    WORD_CARDS_12,
    renderWordCardIllustrationSvg,
  };
}
