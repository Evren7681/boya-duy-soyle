/**
 * Boya · Duy · Söyle — Studio Drop Paket 11: Bobo'nun Çıkartma Albümü (24 Çıkartma + Pano)
 * Dosya: src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/sticker-album-24.js
 *
 * Sanat İncili %100 uyumlu:
 * - 24 adet die-cut krem kenarlı koleksiyon çıkartması (200×200 SVG)
 * - 4 kategori (dostlar | doga | macera | iyilik) — rekabetsiz, merak ve koleksiyon odaklı
 * - 1 adet açık masal albümü çıkartma panosu (1200×800 SVG)
 */

export const STICKER_CATEGORIES = Object.freeze([
  { id: 'dostlar', trName: 'Bobo ve Dostları', enName: 'Bobo & Friends', accent: '#E07A5F' },
  { id: 'doga', trName: 'Doğa ve Gökyüzü', enName: 'Nature & Sky', accent: '#81B29A' },
  { id: 'macera', trName: 'Macera Araçları', enName: 'Adventures', accent: '#6BA3BE' },
  { id: 'iyilik', trName: 'İyilik ve Sihir', enName: 'Kindness & Magic', accent: '#B8A1D9' },
]);

export const STICKER_ALBUM_24 = Object.freeze([
  // Dostlar (6)
  { id: 'bobo_wave', category: 'dostlar', trName: 'El Sallayan Bobo', enName: 'Waving Bobo', unlockHintTr: 'İlk boyamanı tamamladığında açılır' },
  { id: 'pipo_berry', category: 'dostlar', trName: 'Kirpi Pipo', enName: 'Pipo the Hedgehog', unlockHintTr: 'Kasabada Pipo ile tanışınca açılır' },
  { id: 'lulu_brush', category: 'dostlar', trName: 'Ressam Baykuş Lulu', enName: 'Lulu the Owl', unlockHintTr: '3 farklı renk kullandığında açılır' },
  { id: 'toto_shell', category: 'dostlar', trName: 'Kaplumbağa Toto', enName: 'Toto the Turtle', unlockHintTr: 'Sihirli Gölet’i ziyaret edince açılır' },
  { id: 'bobo_sleep', category: 'dostlar', trName: 'Uykulu Bobo', enName: 'Sleepy Bobo', unlockHintTr: 'Bir uyku masalı dinleyince açılır' },
  { id: 'friend_hug', category: 'dostlar', trName: 'Dostluk Sarılması', enName: 'Warm Hug', unlockHintTr: 'Duygu pusulasında nefes alınca açılır' },
  // Doğa (6)
  { id: 'rainbow_arc', category: 'doga', trName: 'Gökkuşağı Kemeri', enName: 'Rainbow Arc', unlockHintTr: 'Öfke fırtınasını gökkuşağına çevirince açılır' },
  { id: 'smiling_sun', category: 'doga', trName: 'Gülümseyen Güneş', enName: 'Smiling Sun', unlockHintTr: 'Sabah atmosferinde kasabayı açınca açılır' },
  { id: 'crescent_moon', category: 'doga', trName: 'Ay Dede', enName: 'Crescent Moon', unlockHintTr: 'Akşam sakin modunu açınca açılır' },
  { id: 'blue_butterfly', category: 'doga', trName: 'Mavi Kelebek', enName: 'Blue Butterfly', unlockHintTr: 'Teraryumda bir canlı uçurunca açılır' },
  { id: 'clover_leaf', category: 'doga', trName: 'Şans Yoncası', enName: 'Clover Leaf', unlockHintTr: 'Teraryumu suladığında açılır' },
  { id: 'acorn_sprout', category: 'doga', trName: 'Meşe Filizi', enName: 'Acorn Sprout', unlockHintTr: 'İyilik ağacına ilk yaprağı ekleyince açılır' },
  // Macera (6)
  { id: 'red_firetruck', category: 'macera', trName: 'İtfaiye Kahramanı', enName: 'Hero Firetruck', unlockHintTr: 'Sihirli Garaj’da itfaiye yıkayınca açılır' },
  { id: 'star_rocket', category: 'macera', trName: 'Yıldız Roketi', enName: 'Star Rocket', unlockHintTr: 'Roketi boyayıp gökyüzüne yollayınca açılır' },
  { id: 'paper_boat', category: 'macera', trName: 'Kâğıt Gemi', enName: 'Paper Boat', unlockHintTr: 'Deniz Feneri masalını oynayınca açılır' },
  { id: 'hot_balloon', category: 'macera', trName: 'Masal Balonu', enName: 'Story Balloon', unlockHintTr: 'Gökkuşağı Köprüsü masalını açınca açılır' },
  { id: 'lighthouse_glow', category: 'macera', trName: 'Deniz Feneri', enName: 'Lighthouse', unlockHintTr: 'Koyda bir gizli sürpriz bulunca açılır' },
  { id: 'camping_tent', category: 'macera', trName: 'Fenerli Çadır', enName: 'Lantern Tent', unlockHintTr: 'Çadır uyku sahnesini açınca açılır' },
  // İyilik (6)
  { id: 'warm_heart', category: 'iyilik', trName: 'Sıcak Kalp', enName: 'Warm Heart', unlockHintTr: 'Bir akşam sofrası kartı konuşunca açılır' },
  { id: 'golden_star', category: 'iyilik', trName: 'Altın Yıldız', enName: 'Golden Star', unlockHintTr: 'Bir masalı sonuna kadar dinleyince açılır' },
  { id: 'kindness_apple', category: 'iyilik', trName: 'Paylaşılan Elma', enName: 'Shared Apple', unlockHintTr: 'Paylaşma pikniğine katılınca açılır' },
  { id: 'magic_lantern', category: 'iyilik', trName: 'Sihirli Fener', enName: 'Magic Lantern', unlockHintTr: 'Gece modunda fener yakınca açılır' },
  { id: 'music_note', category: 'iyilik', trName: 'Neşeli Nota', enName: 'Happy Note', unlockHintTr: 'Rüzgâr çanını çaldığında açılır' },
  { id: 'story_crown', category: 'iyilik', trName: 'Masal Tacı', enName: 'Story Crown', unlockHintTr: 'Masal Terzisi’nde kıyafet seçince açılır' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 24 die-cut koleksiyon çıkartmasından birini 200×200 SVG olarak üretir.
 * @param {string} stickerId
 * @param {{ uid?: string }} [options]
 */
export function renderStickerSvg(stickerId, { uid = 'stk' } = {}) {
  const meta = STICKER_ALBUM_24.find((s) => s.id === stickerId) || STICKER_ALBUM_24[0];
  const cat = STICKER_CATEGORIES.find((c) => c.id === meta.category) || STICKER_CATEGORIES[0];
  const u = `${uid}_${meta.id}`;

  let art = '';
  switch (meta.id) {
    case 'bobo_wave':
      art = `
        <path d="M72 78 C60 44 76 34 88 64 M128 78 C140 44 124 34 112 64" fill="#E39B5A"/>
        <path d="M62 114 C60 76 140 76 138 114 C138 148 62 148 62 114 Z" fill="#E39B5A"/>
        <path d="M82 118 C88 104 112 104 118 118 C116 138 84 138 82 118 Z" fill="#FFF4E0"/>
        <circle cx="86" cy="106" r="4.5" fill="#3D322C"/><circle cx="114" cy="106" r="4.5" fill="#3D322C"/>
        <path d="M94 122 Q100 130 106 122" fill="none"/>
        <path d="M138 102 C154 88 164 98 152 114" fill="#E39B5A"/>`;
      break;
    case 'pipo_berry':
      art = `
        <path d="M52 126 C48 80 86 58 124 72 C148 82 154 116 144 136 C116 146 72 146 52 126 Z" fill="#8C6B54"/>
        <path d="M116 90 C138 88 156 106 148 132 C132 142 114 138 110 120 Z" fill="#F4DFC1"/>
        <circle cx="132" cy="112" r="4" fill="#3D322C"/>
        <circle cx="150" cy="118" r="4.5" fill="#3D322C"/>
        <circle cx="78" cy="76" r="10" fill="#E07A5F"/>
        <path d="M78 66 C82 58 90 60 86 68" fill="#81B29A"/>`;
      break;
    case 'lulu_brush':
      art = `
        <path d="M68 78 C64 56 84 56 92 70 C98 66 102 66 108 70 C116 56 136 56 132 78 C144 106 140 142 100 148 C60 142 56 106 68 78 Z" fill="#B8A1D9"/>
        <circle cx="86" cy="96" r="12" fill="#FFFDF7"/><circle cx="114" cy="96" r="12" fill="#FFFDF7"/>
        <circle cx="88" cy="96" r="4" fill="#3D322C"/><circle cx="112" cy="96" r="4" fill="#3D322C"/>
        <path d="M96 104 L104 104 L100 114 Z" fill="#F2CC8F"/>
        <path d="M132 124 L156 94" fill="none" stroke-width="5"/><circle cx="158" cy="90" r="7" fill="#E07A5F"/>`;
      break;
    case 'toto_shell':
      art = `
        <path d="M56 124 C56 76 92 60 116 66 C140 72 150 96 146 124 C122 134 78 134 56 124 Z" fill="#81B29A"/>
        <path d="M84 108 C82 86 102 78 116 84 C128 90 128 110 112 116 Z" fill="#F2CC8F"/>
        <path d="M142 106 C158 96 168 112 158 126 C150 132 138 126 142 106 Z" fill="#A9CFAF"/>
        <circle cx="154" cy="112" r="3.5" fill="#3D322C"/>`;
      break;
    case 'bobo_sleep':
      art = `
        <path d="M62 126 C56 108 74 96 92 102 C104 88 130 92 136 108 C154 110 156 132 138 140 C112 146 72 146 62 126 Z" fill="#FFFDF7"/>
        <path d="M80 100 C80 72 122 72 122 100 C122 118 80 118 80 100 Z" fill="#E39B5A"/>
        <path d="M88 94 Q92 98 96 94 M106 94 Q110 98 114 94" fill="none"/>
        <path d="M80 78 C92 56 116 56 128 74 Z" fill="#B8A1D9"/>
        <circle cx="132" cy="74" r="6" fill="#F2CC8F"/>`;
      break;
    case 'friend_hug':
      art = `
        <path d="M100 76 C84 52 50 64 58 92 C66 118 100 144 100 144 C100 144 134 118 142 92 C150 64 116 52 100 76 Z" fill="#E89A84"/>
        <circle cx="84" cy="98" r="14" fill="#E39B5A"/>
        <circle cx="116" cy="98" r="14" fill="#81B29A"/>
        <path d="M80 100 Q84 104 88 100 M112 100 Q116 104 120 100" fill="none"/>`;
      break;
    case 'rainbow_arc':
      art = `
        <path d="M50 132 C56 72 144 72 150 132" fill="none" stroke="#E07A5F" stroke-width="11"/>
        <path d="M60 132 C66 84 134 84 140 132" fill="none" stroke="#F2CC8F" stroke-width="10"/>
        <path d="M70 132 C76 96 124 96 130 132" fill="none" stroke="#81B29A" stroke-width="9"/>
        <path d="M80 132 C84 108 116 108 120 132" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M44 134 C44 120 64 118 72 128 C78 138 48 144 44 134 Z M128 128 C136 118 156 120 156 134 C152 144 122 138 128 128 Z" fill="#FFFDF7"/>`;
      break;
    case 'smiling_sun':
      art = `
        <g stroke="#E07A5F" stroke-width="5"><path d="M100 44 L100 58 M100 142 L100 156 M44 100 L58 100 M142 100 L156 100 M62 62 L72 72 M128 128 L138 138 M138 62 L128 72 M72 128 L62 138"/></g>
        <circle cx="100" cy="100" r="36" fill="#F2CC8F"/>
        <circle cx="88" cy="96" r="3.8" fill="#3D322C"/><circle cx="112" cy="96" r="3.8" fill="#3D322C"/>
        <path d="M88 110 Q100 120 112 110" fill="none"/>`;
      break;
    case 'crescent_moon':
      art = `
        <path d="M114 54 C74 58 54 96 68 128 C82 152 122 156 144 136 C114 140 94 120 96 92 C98 74 104 62 114 54 Z" fill="#F2CC8F"/>
        <path d="M128 74 Q132 62 136 74 Q148 78 136 82 Q132 94 128 82 Q116 78 128 74 Z" fill="#B8A1D9"/>`;
      break;
    case 'blue_butterfly':
      art = `
        <path d="M96 94 C70 54 44 64 52 98 C56 114 82 116 96 108 Z M104 94 C130 54 156 64 148 98 C144 114 118 116 104 108 Z" fill="#6BA3BE"/>
        <path d="M96 110 C70 112 58 132 70 144 C82 152 96 138 98 118 Z M104 110 C130 112 142 132 130 144 C118 152 104 138 102 118 Z" fill="#F2CC8F"/>
        <path d="M96 78 C100 76 104 78 104 128 C102 138 98 138 96 128 Z" fill="#3D322C"/>`;
      break;
    case 'clover_leaf':
      art = `
        <path d="M100 100 C82 70 118 70 100 100 C130 82 130 118 100 100 C118 130 82 130 100 100 C70 118 70 82 100 100 Z" fill="#81B29A"/>
        <path d="M100 102 C100 124 94 142 84 152" fill="none" stroke-width="5"/>`;
      break;
    case 'acorn_sprout':
      art = `
        <path d="M70 96 C74 134 90 150 100 154 C110 150 126 134 130 96 Z" fill="#E39B5A"/>
        <path d="M62 98 C66 72 134 72 138 98 C118 106 82 106 62 98 Z" fill="#8C6B54"/>
        <path d="M100 76 C98 62 112 50 126 56 C122 70 110 78 100 76 Z" fill="#81B29A"/>`;
      break;
    case 'red_firetruck':
      art = `
        <path d="M48 124 L48 92 C48 80 62 76 80 76 L128 76 C142 76 150 86 152 104 L152 124 Z" fill="#E07A5F"/>
        <rect x="114" y="86" width="26" height="18" rx="4" fill="#FFFDF7"/>
        <path d="M56 76 L112 64 L114 72 L58 84 Z" fill="#F2CC8F"/>
        <circle cx="72" cy="128" r="14" fill="#3D322C"/><circle cx="72" cy="128" r="6" fill="#F2CC8F"/>
        <circle cx="132" cy="128" r="14" fill="#3D322C"/><circle cx="132" cy="128" r="6" fill="#F2CC8F"/>`;
      break;
    case 'star_rocket':
      art = `
        <path d="M84 128 C82 144 92 154 100 160 C108 154 118 144 116 128 Z" fill="#F2CC8F"/>
        <path d="M80 108 L62 128 L78 130 Z M120 108 L138 128 L122 130 Z" fill="#E07A5F"/>
        <path d="M80 82 C86 58 94 48 100 42 C106 48 114 58 120 82 C126 102 124 122 118 132 L82 132 C76 122 74 102 80 82 Z" fill="#6BA3BE"/>
        <circle cx="100" cy="96" r="12" fill="#FFFDF7"/>`;
      break;
    case 'paper_boat':
      art = `
        <path d="M52 114 L148 114 L132 142 L68 142 Z" fill="#FFFDF7"/>
        <path d="M100 58 L72 114 L128 114 Z" fill="#6BA3BE"/>
        <path d="M50 144 C76 138 124 150 150 144" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'hot_balloon':
      art = `
        <path d="M68 92 C68 54 132 54 132 92 C132 114 118 124 112 130 L88 130 C82 124 68 114 68 92 Z" fill="#E07A5F"/>
        <path d="M86 58 C92 84 92 110 92 130 M114 58 C108 84 108 110 108 130" fill="none" stroke="#F2CC8F" stroke-width="5"/>
        <rect x="88" y="138" width="24" height="16" rx="4" fill="#F2CC8F"/>`;
      break;
    case 'lighthouse_glow':
      art = `
        <path d="M80 148 L88 76 L112 76 L120 148 Z" fill="#FFFDF7"/>
        <path d="M84 118 L116 118 L114 98 L86 98 Z" fill="#E07A5F"/>
        <path d="M84 76 L100 52 L116 76 Z" fill="#E07A5F"/>
        <circle cx="100" cy="70" r="8" fill="#F2CC8F"/>`;
      break;
    case 'camping_tent':
      art = `
        <path d="M50 142 L100 62 L150 142 Z" fill="#81B29A"/>
        <path d="M86 142 L100 100 L114 142 Z" fill="#F2CC8F"/>
        <path d="M132 62 Q135 52 138 62 Q148 65 138 68 Q135 78 132 68 Q122 65 132 62 Z" fill="#F2CC8F"/>`;
      break;
    case 'warm_heart':
      art = `
        <path d="M100 76 C84 52 50 64 58 94 C66 122 100 148 100 148 C100 148 134 122 142 94 C150 64 116 52 100 76 Z" fill="#E07A5F"/>
        <path d="M76 86 C72 94 74 102 80 108" fill="none" stroke="#FFFDF7" stroke-width="5"/>`;
      break;
    case 'golden_star':
      art = `
        <path d="M100 46 L115 82 L154 86 L124 112 L133 150 L100 130 L67 150 L76 112 L46 86 L85 82 Z" fill="#F2CC8F"/>
        <circle cx="92" cy="98" r="3.5" fill="#3D322C"/><circle cx="108" cy="98" r="3.5" fill="#3D322C"/>
        <path d="M94 108 Q100 114 106 108" fill="none"/>`;
      break;
    case 'kindness_apple':
      art = `
        <path d="M100 78 C72 68 56 96 66 126 C74 146 92 148 100 142 C108 148 126 146 134 126 C144 96 128 68 100 78 Z" fill="#E07A5F"/>
        <path d="M100 76 C100 62 104 54 110 50" fill="none" stroke-width="4.5"/>
        <path d="M104 66 C116 52 132 58 126 70 C118 74 108 72 104 66 Z" fill="#81B29A"/>`;
      break;
    case 'magic_lantern':
      art = `
        <path d="M88 64 C94 52 106 52 112 64" fill="none" stroke-width="4"/>
        <path d="M74 72 C88 64 112 64 126 72 L132 134 C114 146 86 146 68 134 Z" fill="#F2CC8F"/>
        <path d="M100 88 C110 100 110 116 100 124 C90 116 90 100 100 88 Z" fill="#FFFDF7"/>`;
      break;
    case 'music_note':
      art = `
        <path d="M84 126 L84 68 L134 58 L134 114" fill="none" stroke-width="6"/>
        <path d="M84 78 L134 68" fill="none" stroke-width="6"/>
        <circle cx="72" cy="130" r="14" fill="#B8A1D9"/>
        <circle cx="122" cy="118" r="14" fill="#6BA3BE"/>`;
      break;
    case 'story_crown':
    default:
      art = `
        <path d="M56 134 L50 78 L78 102 L100 66 L122 102 L150 78 L144 134 C116 142 84 142 56 134 Z" fill="#F2CC8F"/>
        <circle cx="100" cy="112" r="7" fill="#E07A5F"/>
        <circle cx="74" cy="116" r="5" fill="#6BA3BE"/>
        <circle cx="126" cy="116" r="5" fill="#81B29A"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Çıkartma: ${meta.trName}" data-sticker-id="${meta.id}" data-category="${meta.category}">
    <defs>${paperFilter(u)}</defs>
    <!-- Die-cut cream sticker backing -->
    <g filter="url(#${u}_paper)">
      <path d="M100 14 C152 14 186 48 186 100 C186 152 152 186 100 186 C48 186 14 152 14 100 C14 48 48 14 100 14 Z" fill="#FFFDF7" stroke="#EADBC7" stroke-width="4"/>
      <path d="M100 24 C146 24 176 54 176 100 C176 146 146 176 100 176 C54 176 24 146 24 100 C24 54 54 24 100 24 Z" fill="${cat.accent}" fill-opacity="0.14" stroke="${cat.accent}" stroke-width="2" stroke-dasharray="6 5"/>
      <g stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
        ${art}
      </g>
    </g>
  </svg>`;
}

/**
 * Bobo'nun Çıkartma Albümü açık sayfa panosu (1200×800 SVG).
 * @param {{ uid?: string }} [options]
 */
export function renderStickerBoardSvg({ uid = 'sboard' } = {}) {
  const u = `${uid}_album`;
  const slots = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col;
      const isRight = col >= 3;
      const x = isRight ? 660 + (col - 3) * 165 : 135 + col * 165;
      const y = 165 + row * 160;
      const st = STICKER_ALBUM_24[idx];
      slots.push(
        `<g data-sticker-slot="${st.id}" transform="translate(${x}, ${y})">
          <circle cx="0" cy="0" r="56" fill="#FFFDF7" fill-opacity="0.7" stroke="#D8C5AE" stroke-width="2.6" stroke-dasharray="7 6"/>
        </g>`,
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="Bobo Çıkartma Albümü Panosu" data-sticker-board="true">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Warm wooden table mat -->
      <rect width="1200" height="800" rx="34" fill="#F3E6D3" stroke="none"/>
      <!-- Open storybook hardcover -->
      <rect x="28" y="34" width="1144" height="732" rx="28" fill="#E07A5F"/>
      <!-- Left & right cream pages -->
      <path d="M48 54 C240 44 450 48 600 68 L600 744 C450 726 240 724 48 736 Z" fill="#FFFDF7"/>
      <path d="M1152 54 C960 44 750 48 600 68 L600 744 C750 726 960 724 1152 736 Z" fill="#FFFDF7"/>
      <!-- Soft center spine shadow -->
      <path d="M600 68 L600 744" fill="none" stroke="#CBB59B" stroke-width="4"/>
      <!-- Corner decorative motifs -->
      <path d="M88 94 Q92 80 96 94 Q110 98 96 102 Q92 116 88 102 Q74 98 88 94 Z" fill="#F2CC8F" stroke-width="2.4"/>
      <path d="M1112 94 Q1116 80 1120 94 Q1134 98 1120 102 Q1116 116 1112 102 Q1098 98 1112 94 Z" fill="#81B29A" stroke-width="2.4"/>
      ${slots.join('\n      ')}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_STICKERS_PACK11 = {
    STICKER_CATEGORIES,
    STICKER_ALBUM_24,
    renderStickerSvg,
    renderStickerBoardSvg,
  };
}
