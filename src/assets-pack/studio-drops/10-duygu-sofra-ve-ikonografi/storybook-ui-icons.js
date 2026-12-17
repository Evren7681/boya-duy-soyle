/**
 * Boya · Duy · Söyle — Studio Drop Paket 10: 16 Resimli Kitap UI İkonu
 * Dosya: src/assets-pack/studio-drops/10-duygu-sofra-ve-ikonografi/storybook-ui-icons.js
 *
 * Sanat İncili %100 uyumlu:
 * - viewBox="0 0 96 96", 48–56dp dokunmatik hedeflere uygun okunaklı siluetler
 * - Yumuşak koyu kahve (#3D322C) round-cap/join organik bezier çizgiler + Calm Tech pastel dolgular
 * - Uygulamadaki tüm emoji ve düz sistem ikonlarının yerini alacak 16 tek elden çıkmış ikon
 */

export const STORYBOOK_ICONS_16 = Object.freeze([
  { id: 'paint', trName: 'Boya Fırçası', enName: 'Paint Brush', accent: '#E07A5F' },
  { id: 'terrarium', trName: 'Canlı Teraryum', enName: 'Terrarium', accent: '#81B29A' },
  { id: 'story', trName: 'Masal Kitabı', enName: 'Storybook', accent: '#6BA3BE' },
  { id: 'garage', trName: 'Sihirli Garaj', enName: 'Magic Garage', accent: '#E07A5F' },
  { id: 'tailor', trName: 'Masal Terzisi', enName: 'Fairy Tailor', accent: '#B8A1D9' },
  { id: 'town', trName: 'Kasaba Haritası', enName: 'Town Map', accent: '#81B29A' },
  { id: 'emotion', trName: 'Duygu Pusulası', enName: 'Emotion Compass', accent: '#F2CC8F' },
  { id: 'tree', trName: 'İyilik Ağacı', enName: 'Kindness Tree', accent: '#81B29A' },
  { id: 'dice', trName: 'Bobo Renk Zarı', enName: 'Color Dice', accent: '#F2CC8F' },
  { id: 'sticker', trName: 'Çıkartma Yıldızı', enName: 'Sticker Star', accent: '#F2CC8F' },
  { id: 'night', trName: 'Akşam Sakin Modu', enName: 'Bedtime Mode', accent: '#B8A1D9' },
  { id: 'sound', trName: 'Dinle & Söyle', enName: 'Listen & Speak', accent: '#6BA3BE' },
  { id: 'back', trName: 'Güvenli Geri', enName: 'Safe Back', accent: '#E07A5F' },
  { id: 'parent', trName: 'Ebeveyn Kapısı', enName: 'Parent Gate', accent: '#81B29A' },
  { id: 'camera', trName: 'Hatıra Kartı', enName: 'Keepsake Card', accent: '#6BA3BE' },
  { id: 'sparkle', trName: 'Sihirli Dokunuş', enName: 'Magic Sparkle', accent: '#B8A1D9' },
]);

/**
 * 16 Resimli Kitap UI İkonundan birini 96×96 SVG olarak üretir.
 * @param {'paint'|'terrarium'|'story'|'garage'|'tailor'|'town'|'emotion'|'tree'|'dice'|'sticker'|'night'|'sound'|'back'|'parent'|'camera'|'sparkle'} iconId
 * @param {{ uid?: string, withBadgeBg?: boolean }} [options]
 */
export function renderStorybookIconSvg(iconId, { uid = 'sbic', withBadgeBg = true } = {}) {
  const meta = STORYBOOK_ICONS_16.find((i) => i.id === iconId) || STORYBOOK_ICONS_16[0];
  const u = `${uid}_${meta.id}`;

  const badge = withBadgeBg
    ? `<path d="M48 6 C76 6 90 20 90 48 C90 76 76 90 48 90 C20 90 6 76 6 48 C6 20 20 6 48 6 Z" fill="${meta.accent}" fill-opacity="0.22" stroke="#3D322C" stroke-width="2.6"/>`
    : '';

  let glyph = '';
  switch (meta.id) {
    case 'paint':
      glyph = `
        <path d="M68 22 C74 28 74 34 66 42 L44 64 L34 54 L56 32 C62 24 66 20 68 22 Z" fill="#F2CC8F"/>
        <path d="M34 54 L44 64 C38 74 26 76 22 72 C24 64 26 58 34 54 Z" fill="#E07A5F"/>
        <path d="M48 40 L58 50" fill="none"/>`;
      break;
    case 'terrarium':
      glyph = `
        <path d="M22 68 C22 44 34 26 48 26 C62 26 74 44 74 68 C58 74 38 74 22 68 Z" fill="#FFFDF7"/>
        <path d="M24 64 C38 56 58 56 72 64 C60 72 36 72 24 64 Z" fill="#81B29A"/>
        <path d="M48 60 L48 42 M48 48 C38 44 38 34 48 38 C58 34 58 44 48 48 Z" fill="#81B29A"/>`;
      break;
    case 'story':
      glyph = `
        <path d="M20 30 C32 26 44 28 48 34 C52 28 64 26 76 30 L76 68 C64 64 52 66 48 72 C44 66 32 64 20 68 Z" fill="#FFFDF7"/>
        <path d="M48 34 L48 72" fill="none"/>
        <path d="M28 42 L40 42 M28 52 L40 52 M56 42 L68 42 M56 52 L68 52" fill="none" stroke-width="2.6"/>
        <path d="M48 16 Q50 22 56 24 Q50 26 48 32 Q46 26 40 24 Q46 22 48 16 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'garage':
      glyph = `
        <path d="M20 56 C22 44 32 36 44 36 L60 36 C70 36 76 44 78 56 L78 64 L18 64 Z" fill="#E07A5F"/>
        <path d="M36 42 L58 42 L62 50 L32 50 Z" fill="#FFFDF7"/>
        <circle cx="32" cy="64" r="8" fill="#F2CC8F"/>
        <circle cx="64" cy="64" r="8" fill="#F2CC8F"/>`;
      break;
    case 'tailor':
      glyph = `
        <path d="M36 24 C42 28 54 28 60 24 L66 38 L58 44 L70 72 C56 76 40 76 26 72 L38 44 L30 38 Z" fill="#B8A1D9"/>
        <path d="M38 44 C44 48 52 48 58 44" fill="none"/>
        <path d="M48 54 Q50 58 54 60 Q50 62 48 66 Q46 62 42 60 Q46 58 48 54 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'town':
      glyph = `
        <path d="M22 48 L48 24 L74 48 Z" fill="#E07A5F"/>
        <path d="M28 48 L68 48 L68 72 L28 72 Z" fill="#FFFDF7"/>
        <path d="M42 72 L42 56 C42 52 54 52 54 56 L54 72 Z" fill="#81B29A"/>`;
      break;
    case 'emotion':
      glyph = `
        <circle cx="48" cy="48" r="24" fill="#F2CC8F"/>
        <path d="M38 44 Q41 40 44 44 M52 44 Q55 40 58 44" fill="none"/>
        <path d="M38 54 Q48 64 58 54" fill="none"/>`;
      break;
    case 'tree':
      glyph = `
        <path d="M44 74 L44 52 L52 52 L52 74 Z" fill="#B07A56"/>
        <path d="M26 48 C24 30 38 22 48 24 C60 20 74 30 70 48 C66 58 30 58 26 48 Z" fill="#81B29A"/>
        <circle cx="40" cy="38" r="4" fill="#E07A5F"/>
        <circle cx="56" cy="42" r="4" fill="#F2CC8F"/>`;
      break;
    case 'dice':
      glyph = `
        <rect x="24" y="24" width="48" height="48" rx="12" fill="#FFFDF7"/>
        <circle cx="38" cy="38" r="4.5" fill="#E07A5F"/>
        <circle cx="58" cy="38" r="4.5" fill="#6BA3BE"/>
        <circle cx="48" cy="48" r="4.5" fill="#F2CC8F"/>
        <circle cx="38" cy="58" r="4.5" fill="#81B29A"/>
        <circle cx="58" cy="58" r="4.5" fill="#B8A1D9"/>`;
      break;
    case 'sticker':
      glyph = `
        <path d="M48 18 L56 36 L76 38 L61 52 L65 72 L48 62 L31 72 L35 52 L20 38 L40 36 Z" fill="#F2CC8F"/>`;
      break;
    case 'night':
      glyph = `
        <path d="M56 22 C36 24 24 42 28 60 C34 74 52 78 68 68 C52 70 42 58 44 42 C44 32 48 26 56 22 Z" fill="#B8A1D9"/>
        <path d="M64 28 Q66 34 72 36 Q66 38 64 44 Q62 38 56 36 Q62 34 64 28 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
    case 'sound':
      glyph = `
        <path d="M24 40 L36 40 L52 26 L52 70 L36 56 L24 56 Z" fill="#6BA3BE"/>
        <path d="M62 38 C68 44 68 52 62 58 M70 30 C80 40 80 56 70 66" fill="none"/>`;
      break;
    case 'back':
      glyph = `
        <path d="M44 26 L22 48 L44 70" fill="none" stroke-width="5.2"/>
        <path d="M24 48 C42 46 58 48 74 54" fill="none" stroke-width="5.2"/>`;
      break;
    case 'parent':
      glyph = `
        <circle cx="40" cy="36" r="10" fill="#81B29A"/>
        <path d="M24 68 C26 54 34 48 40 48 C48 48 54 54 56 68 Z" fill="#81B29A"/>
        <circle cx="62" cy="44" r="7" fill="#F2CC8F"/>
        <path d="M52 68 C54 58 58 54 62 54 C68 54 72 58 74 68 Z" fill="#F2CC8F"/>`;
      break;
    case 'camera':
      glyph = `
        <rect x="20" y="32" width="56" height="40" rx="10" fill="#6BA3BE"/>
        <path d="M36 32 L42 24 L54 24 L60 32 Z" fill="#F2CC8F"/>
        <circle cx="48" cy="52" r="11" fill="#FFFDF7"/>
        <circle cx="48" cy="52" r="5" fill="#F2CC8F"/>`;
      break;
    case 'sparkle':
    default:
      glyph = `
        <path d="M48 16 Q54 40 78 48 Q54 56 48 80 Q42 56 18 48 Q42 40 48 16 Z" fill="#B8A1D9"/>
        <path d="M70 22 Q72 28 78 30 Q72 32 70 38 Q68 32 62 30 Q68 28 70 22 Z" fill="#F2CC8F" stroke-width="2.2"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" role="img" aria-label="${meta.trName}" data-icon-id="${meta.id}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.038 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      ${badge}
      ${glyph}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_UI_ICONS_PACK10 = {
    STORYBOOK_ICONS_16,
    renderStorybookIconSvg,
  };
}
