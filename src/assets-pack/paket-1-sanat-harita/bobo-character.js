/**
 * Boya Duy Söyle — Paket 1: Yaşayan Bobo SVG Karakter Kütüphanesi
 * Dosya: src/assets-pack/paket-1-sanat-harita/bobo-character.js
 *
 * Standart oran: viewBox="0 0 320 320"
 * Stil: Yumuşak organik cubic-bezier eğriler, sıcak bal/krem suluboya gradyanları,
 *       ifadeli çift parıltılı gözler, resimli kitap mürekkebi (#24305E).
 *
 * - 10 duygu/hareket pozu:
 *   idle_wave, happy_jump, curious_peek, proud_clap, thinking,
 *   surprised, gentle_help, celebrate_dance, sleepy_yawn, sleeping_blanket
 * - 8 koordinat uyumlu giydirilebilir aksesuar (<g id="bobo-accessory-slot">):
 *   artist_beret, astronaut_helmet, sunglasses, yellow_scarf,
 *   flower_crown, wizard_hat, hero_cape, sleep_cap
 */

const INK = '#24305E';

export const BOBO_POSES = Object.freeze([
  {
    id: 'idle_wave',
    labelTr: 'El Sallıyor',
    labelEn: 'Waving Hello',
    hook: 'zaman.js · Ana karşılama ve günlük selam',
    sampleTr: 'Merhaba arkadaşım! Bugün hangi rengi keşfedelim?',
    sampleEn: 'Hello, my friend! Let us explore colors today!',
  },
  {
    id: 'happy_jump',
    labelTr: 'Neşeyle Zıplıyor',
    labelEn: 'Happy Jump',
    hook: 'canlan.js · Doğru cevap ve yeni keşif sevinci',
    sampleTr: 'Yaşasın! Harika bir seçim yaptın!',
    sampleEn: 'Hooray! You jumped right into it!',
  },
  {
    id: 'curious_peek',
    labelTr: 'Merakla Bakıyor',
    labelEn: 'Curious Peek',
    hook: 'sir.js · Gizli sürpriz arama ve yeni sahne açılışı',
    sampleTr: 'Hmm… Şu çalının arkasında ne saklanıyor dersin?',
    sampleEn: 'Hmm… What is hiding over there?',
  },
  {
    id: 'proud_clap',
    labelTr: 'Gururla Alkışlıyor',
    labelEn: 'Proud Clap',
    hook: 'bobo-bak.js · Boyama veya çizim tamamlanınca',
    sampleTr: 'Aferin sana! Harika renkler seçmişsin!',
    sampleEn: 'Bravo! I am so proud of your painting!',
  },
  {
    id: 'thinking',
    labelTr: 'Düşünüyor',
    labelEn: 'Thinking',
    hook: 'Oyun sorusu ve masal seçim ekranı',
    sampleTr: 'Acaba hangisini seçsek? Düşünelim bakalım…',
    sampleEn: 'Let me think… Which one shall we choose?',
  },
  {
    id: 'surprised',
    labelTr: 'Şaşkınlık',
    labelEn: 'Surprised',
    hook: 'Renk karıştırma mucizesi ve gizli sürpriz çıkışı',
    sampleTr: 'Vay canına! İki renk birleşip yepyeni bir renk oldu!',
    sampleEn: 'Whoa! Look at that colorful surprise!',
  },
  {
    id: 'gentle_help',
    labelTr: 'Nazik İpucu',
    labelEn: 'Gentle Help',
    hook: 'nazik.js · 2 yanlış deneme sonrası şefkatli yönlendirme',
    sampleTr: 'Hiç sorun değil, şu parlayan yere birlikte bakalım mı?',
    sampleEn: 'No worries! Let us look right here together.',
  },
  {
    id: 'celebrate_dance',
    labelTr: 'Kutlama Dansı',
    labelEn: 'Celebrate Dance',
    hook: 'agac.js & gorev.js · İyilik çiçeği ve görev tamamlanınca',
    sampleTr: 'Tebrikler! İyilik ağacımız çiçek açtı, dans vakti!',
    sampleEn: 'Yay! Let us do a happy little dance!',
  },
  {
    id: 'sleepy_yawn',
    labelTr: 'Uykulu Esneme',
    labelEn: 'Sleepy Yawn',
    hook: 'sure.js · Oyun güneşi batarken (phase: set)',
    sampleTr: 'Haaah… Güneş alçaldı, yavaşlama vakti geldi.',
    sampleEn: 'Yawn… The sun is getting low, time to wind down.',
  },
  {
    id: 'sleeping_blanket',
    labelTr: 'Battaniyede Uyuyor',
    labelEn: 'Sleeping Under Blanket',
    hook: 'sure.js · Ekran kapanışı (phase: done) & Uyku Masalları',
    sampleTr: 'İyi geceler arkadaşım… Yarın yine oynayacağız.',
    sampleEn: 'Good night, friend… Sweet dreams!',
  },
]);

export const BOBO_ACCESSORIES = Object.freeze([
  {
    id: 'none',
    labelTr: 'Aksesuar Yok',
    labelEn: 'None',
    slot: 'head',
    unlockHintTr: 'Sade Bobo görünümü',
  },
  {
    id: 'artist_beret',
    labelTr: 'Ressam Beresi',
    labelEn: 'Artist Beret',
    slot: 'head',
    unlockHintTr: 'İlk 3 boyama tamamlanınca açılır',
  },
  {
    id: 'astronaut_helmet',
    labelTr: 'Astronot Kaskı',
    labelEn: 'Astronaut Helmet',
    slot: 'head',
    unlockHintTr: 'Uzay / gökyüzü kategorisinde 3 resim boyayınca',
  },
  {
    id: 'sunglasses',
    labelTr: 'Güneş Gözlüğü',
    labelEn: 'Sunglasses',
    slot: 'eyes',
    unlockHintTr: 'Oyun Meydanında 5 kelime oyunu kazanınca',
  },
  {
    id: 'yellow_scarf',
    labelTr: 'Sarı Fular',
    labelEn: 'Yellow Scarf',
    slot: 'neck',
    unlockHintTr: 'Başlangıç hediyesi',
  },
  {
    id: 'flower_crown',
    labelTr: 'Çiçekli Taç',
    labelEn: 'Flower Crown',
    slot: 'head',
    unlockHintTr: 'İyilik Ağacında 3 çiçek açınca',
  },
  {
    id: 'wizard_hat',
    labelTr: 'Sihirbaz Şapkası',
    labelEn: 'Wizard Hat',
    slot: 'head',
    unlockHintTr: 'Renk Karıştır atölyesinde 5 yeni renk keşfedince',
  },
  {
    id: 'hero_cape',
    labelTr: 'Kahraman Pelerini',
    labelEn: 'Hero Cape',
    slot: 'back',
    unlockHintTr: 'Evde 3 iyilik görevi (gorev.js) tamamlayınca',
  },
  {
    id: 'sleep_cap',
    labelTr: 'Uyku Başlığı',
    labelEn: 'Sleep Cap',
    slot: 'head',
    unlockHintTr: 'İlk Uyku Masalı dinlendiğinde açılır',
  },
]);

function buildBoboDefs(uid) {
  return `
    <defs>
      <radialGradient id="${uid}_fur" cx="42%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#F2BE7E"/>
        <stop offset="56%" stop-color="#DC964F"/>
        <stop offset="100%" stop-color="#B97334"/>
      </radialGradient>
      <radialGradient id="${uid}_furDark" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stop-color="#D78E48"/>
        <stop offset="100%" stop-color="#A8642B"/>
      </radialGradient>
      <radialGradient id="${uid}_cream" cx="50%" cy="38%" r="64%">
        <stop offset="0%" stop-color="#FFFBF2"/>
        <stop offset="72%" stop-color="#F8E7C8"/>
        <stop offset="100%" stop-color="#EAD0A8"/>
      </radialGradient>
      <radialGradient id="${uid}_earIn" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#F6B9A6"/>
        <stop offset="100%" stop-color="#DF937E"/>
      </radialGradient>
      <radialGradient id="${uid}_cheek" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F27E72" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#F27E72" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}_coral" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F78F82"/>
        <stop offset="100%" stop-color="#D9574B"/>
      </linearGradient>
      <linearGradient id="${uid}_honey" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFE07D"/>
        <stop offset="100%" stop-color="#E5A229"/>
      </linearGradient>
      <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#90CEF7"/>
        <stop offset="100%" stop-color="#4A9BD4"/>
      </linearGradient>
      <linearGradient id="${uid}_sage" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A3D4A8"/>
        <stop offset="100%" stop-color="#5F9968"/>
      </linearGradient>
      <linearGradient id="${uid}_wizard" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#6B5BB5"/>
        <stop offset="100%" stop-color="#362D6E"/>
      </linearGradient>
      <linearGradient id="${uid}_quilt" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#68B5E8"/>
        <stop offset="50%" stop-color="#7D73BA"/>
        <stop offset="100%" stop-color="#43508A"/>
      </linearGradient>
      <radialGradient id="${uid}_glass" cx="35%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.52"/>
        <stop offset="60%" stop-color="#B9E3FC" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#68B5E8" stop-opacity="0.34"/>
      </radialGradient>
      <radialGradient id="${uid}_shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#24305E" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#24305E" stop-opacity="0"/>
      </radialGradient>
    </defs>
  `;
}

function renderEyesAndBrows(pose) {
  if (pose === 'sleeping_blanket' || pose === 'sleepy_yawn') {
    const y = pose === 'sleeping_blanket' ? 128 : 124;
    return `
      <path d="M126 ${y} C131 ${y + 8} 141 ${y + 8} 146 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M174 ${y} C179 ${y + 8} 189 ${y + 8} 194 ${y}" fill="none" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M124 ${y - 14} Q136 ${y - 19} 147 ${y - 13}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
      <path d="M173 ${y - 13} Q184 ${y - 19} 196 ${y - 14}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
    `;
  }
  if (pose === 'happy_jump' || pose === 'proud_clap' || pose === 'celebrate_dance') {
    return `
      <path d="M125 126 C130 116 142 116 147 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M173 126 C178 116 190 116 195 126" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M124 108 Q136 102 147 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
      <path d="M173 108 Q184 102 196 108" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
    `;
  }

  const pupilDx = pose === 'thinking' ? 2.5 : pose === 'curious_peek' ? 2 : pose === 'gentle_help' ? 2.5 : 0;
  const pupilDy = pose === 'thinking' ? -2.5 : 0;
  const rY = pose === 'surprised' ? 11.2 : 9.4;
  const rX = pose === 'surprised' ? 9.4 : 8.2;
  const browLeft =
    pose === 'thinking'
      ? 'M124 109 Q136 102 148 106'
      : pose === 'surprised'
        ? 'M124 103 Q136 95 148 103'
        : pose === 'gentle_help'
          ? 'M124 107 Q136 103 148 109'
          : 'M125 108 Q136 103 147 108';
  const browRight =
    pose === 'thinking'
      ? 'M172 103 Q184 97 196 105'
      : pose === 'surprised'
        ? 'M172 103 Q184 95 196 103'
        : pose === 'gentle_help'
          ? 'M172 109 Q184 103 196 107'
          : 'M173 108 Q184 103 195 108';

  return `
    <ellipse cx="136" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <ellipse cx="184" cy="124" rx="${rX}" ry="${rY}" fill="${INK}"/>
    <circle cx="${139 + pupilDx}" cy="${120 + pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${187 + pupilDx}" cy="${120 + pupilDy}" r="3.4" fill="#FFFFFF"/>
    <circle cx="${133 + pupilDx}" cy="${128 + pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <circle cx="${181 + pupilDx}" cy="${128 + pupilDy}" r="1.6" fill="#FFFFFF" opacity="0.85"/>
    <path d="${browLeft}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
    <path d="${browRight}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity="0.82"/>
  `;
}

function renderMouth(pose) {
  if (pose === 'sleepy_yawn') {
    return `
      <ellipse cx="160" cy="153" rx="10" ry="12" fill="#8C383B" stroke="${INK}" stroke-width="3"/>
      <path d="M153 159 Q160 155 167 159 Q160 165 153 159 Z" fill="#F28A8A"/>
    `;
  }
  if (pose === 'surprised') {
    return `<ellipse cx="160" cy="152" rx="7.5" ry="9" fill="#8C383B" stroke="${INK}" stroke-width="3"/>`;
  }
  if (pose === 'thinking') {
    return `<path d="M152 151 Q161 148 169 152" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  if (pose === 'curious_peek') {
    return `<path d="M151 149 Q160 155 168 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  if (pose === 'sleeping_blanket') {
    return `<path d="M152 151 Q160 156 168 151" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  }
  if (pose === 'happy_jump' || pose === 'celebrate_dance') {
    return `
      <path d="M146 146 Q160 164 174 146 Z" fill="#8C383B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M152 154 Q160 150 168 154 Q160 161 152 154 Z" fill="#F28A8A"/>
    `;
  }
  return `
    <path d="M160 142 L160 149" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M147 148 C152 156 168 156 173 148" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

function renderAccessoryBack(accessory, uid) {
  if (accessory !== 'hero_cape') return '';
  return `
    <g id="bobo-back-accessory-slot">
      <path d="M126 176 C92 188 76 238 82 274 C118 264 146 270 160 272 C174 270 202 264 238 274 C244 238 228 188 194 176 Z"
            fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M132 184 C112 204 102 238 104 260" fill="none" stroke="#FFF9EE" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
    </g>
  `;
}

function renderAccessoryFront(accessory, uid) {
  switch (accessory) {
    case 'artist_beret':
      return `
        <path d="M108 82 C102 52 138 38 176 44 C208 49 224 68 212 86 C188 76 134 74 108 82 Z"
              fill="url(#${uid}_coral)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M166 44 C170 33 179 31 183 36" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M114 82 C142 75 182 76 207 85" fill="none" stroke="#9F352C" stroke-width="4" stroke-linecap="round"/>
      `;
    case 'astronaut_helmet':
      return `
        <circle cx="160" cy="126" r="76" fill="url(#${uid}_glass)" stroke="${INK}" stroke-width="3.8"/>
        <path d="M102 102 C112 76 138 64 162 66" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
        <path d="M98 172 C122 188 198 188 222 172 C226 182 216 192 160 192 C104 192 94 182 98 172 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.4"/>
        <circle cx="122" cy="182" r="3.5" fill="#F07468"/>
        <circle cx="198" cy="182" r="3.5" fill="#68B5E8"/>
      `;
    case 'sunglasses':
      return `
        <rect x="115" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <rect x="167" y="112" width="38" height="24" rx="11" fill="#24305E" stroke="#F8C957" stroke-width="3.8"/>
        <path d="M153 122 Q160 117 167 122" fill="none" stroke="#F8C957" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M123 118 L131 128 M175 118 L183 128" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>
      `;
    case 'yellow_scarf':
      return `
        <path d="M116 172 C138 186 182 186 204 172 C208 183 196 196 160 196 C124 196 112 183 116 172 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M156 193 L143 216 L158 212 L166 218 L171 193 Z"
              fill="url(#${uid}_honey)" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="160" cy="191" r="6.5" fill="#FFE07D" stroke="${INK}" stroke-width="3"/>
      `;
    case 'flower_crown':
      return `
        <path d="M110 80 C134 68 186 68 210 80" fill="none" stroke="#5F9968" stroke-width="5.5" stroke-linecap="round"/>
        <g transform="translate(126 73)">
          <circle cx="0" cy="-6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#F07468" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
        <g transform="translate(160 66)">
          <circle cx="0" cy="-7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="7" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="-7" cy="0" r="5.6" fill="#FFF9EE" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4.6" fill="#F8C957"/>
        </g>
        <g transform="translate(194 73)">
          <circle cx="0" cy="-6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="6" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="-6" cy="0" r="5" fill="#68B5E8" stroke="${INK}" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#F8C957"/>
        </g>
      `;
    case 'wizard_hat':
      return `
        <path d="M98 84 C132 70 188 70 222 84 C196 92 124 92 98 84 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M122 80 C132 42 152 14 176 16 C168 38 184 54 198 80 Z"
              fill="url(#${uid}_wizard)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M154 44 L157 52 L165 53 L159 58 L160 66 L154 62 L148 66 L149 58 L143 53 L151 52 Z"
              fill="#FFE07D"/>
        <circle cx="174" cy="40" r="3" fill="#FFF9EE"/>
      `;
    case 'hero_cape':
      return `
        <path d="M122 174 C142 184 178 184 198 174" fill="none" stroke="#F8C957" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="160" cy="183" r="7.5" fill="#F8C957" stroke="${INK}" stroke-width="3"/>
      `;
    case 'sleep_cap':
      return `
        <path d="M108 84 C116 42 176 32 214 58 C226 66 230 82 224 94 C214 82 198 74 176 74 C146 74 124 78 108 84 Z"
              fill="url(#${uid}_sky)" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M106 84 C138 74 186 74 214 84 C214 93 106 93 106 84 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <circle cx="228" cy="96" r="10" fill="#FFF9EE" stroke="${INK}" stroke-width="3.2"/>
        <path d="M150 56 L152 61 L157 62 L153 65 L154 70 L150 67 L146 70 L147 65 L143 62 L148 61 Z" fill="#FFE07D"/>
      `;
    default:
      return '';
  }
}

function renderPoseExtras(pose, uid) {
  switch (pose) {
    case 'happy_jump':
      return `
        <path d="M78 96 L82 104 L90 106 L83 111 L85 119 L78 114 L71 119 L73 111 L66 106 L74 104 Z" fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
        <path d="M242 86 L245 93 L252 94 L247 98 L248 105 L242 101 L236 105 L237 98 L232 94 L239 93 Z" fill="#F07468" stroke="${INK}" stroke-width="2"/>
      `;
    case 'proud_clap':
      return `
        <path d="M150 202 L142 192 M160 198 L160 186 M170 202 L178 192" stroke="#F8C957" stroke-width="3.5" stroke-linecap="round"/>
      `;
    case 'thinking':
      return `
        <circle cx="236" cy="96" r="6" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="250" cy="78" r="9.5" fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <path d="M254 44 C264 36 284 38 288 52 C298 56 296 74 282 76 C272 82 254 80 250 70 C240 64 244 48 254 44 Z"
              fill="#FFF9EE" stroke="${INK}" stroke-width="2.8"/>
        <text x="268" y="65" font-family="Outfit, sans-serif" font-size="20" font-weight="700" fill="#24305E">?</text>
      `;
    case 'surprised':
      return `
        <path d="M76 92 L92 102 M72 114 L90 116 M244 92 L228 102 M248 114 L230 116"
              stroke="#F07468" stroke-width="3.6" stroke-linecap="round"/>
      `;
    case 'gentle_help':
      return `
        <circle cx="254" cy="186" r="18" fill="#FFF4B8" opacity="0.85"/>
        <path d="M254 174 L257 183 L266 186 L257 189 L254 198 L251 189 L242 186 L251 183 Z"
              fill="#F8C957" stroke="${INK}" stroke-width="2.2"/>
      `;
    case 'celebrate_dance':
      return `
        <path d="M68 116 C68 102 82 102 82 110 C82 116 74 118 72 114" fill="none" stroke="#68B5E8" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M244 94 L244 74 L258 70 L258 88" fill="none" stroke="#F07468" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="241" cy="95" r="4.5" fill="#F07468"/>
        <circle cx="255" cy="90" r="4.5" fill="#F07468"/>
        <circle cx="88" cy="82" r="5" fill="#7FB685"/>
        <circle cx="232" cy="128" r="4.5" fill="#F8C957"/>
      `;
    case 'sleepy_yawn':
    case 'sleeping_blanket':
      return `
        <text x="224" y="88" font-family="Outfit, sans-serif" font-size="18" font-weight="700" fill="${INK}" opacity="0.65">z</text>
        <text x="242" y="70" font-family="Outfit, sans-serif" font-size="24" font-weight="700" fill="${INK}" opacity="0.52">Z</text>
        <path d="M72 70 C80 62 80 86 72 78 C64 84 62 66 72 70 Z" fill="url(#${uid}_honey)" opacity="0.85"/>
      `;
    default:
      return '';
  }
}

function renderArms(pose, uid) {
  const fur = `url(#${uid}_furDark)`;
  switch (pose) {
    case 'idle_wave':
      return `
        <path d="M110 184 C88 198 84 228 98 238 C108 244 120 232 122 214" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M206 184 C232 174 252 146 244 128 C236 116 218 122 214 138 C210 152 204 164 196 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="232" cy="136" r="6" fill="#F8E7C8"/>
      `;
    case 'happy_jump':
      return `
        <path d="M112 182 C84 166 68 140 78 124 C86 112 104 120 110 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M208 182 C236 166 252 140 242 124 C234 112 216 120 210 140" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case 'curious_peek':
      return `
        <path d="M110 186 C96 202 98 228 114 232 C126 234 132 220 128 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C222 202 220 228 204 232 C192 234 186 220 190 206" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'proud_clap':
      return `
        <path d="M112 186 C106 206 126 222 146 214 C154 210 154 198 144 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 186 C214 206 194 222 174 214 C166 210 166 198 176 194" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'thinking':
      return `
        <path d="M112 186 C94 204 94 230 108 238 C118 242 128 228 126 212" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C222 174 216 154 196 156 C182 158 178 168 188 176" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'surprised':
      return `
        <path d="M112 184 C90 172 90 148 106 144 C118 142 124 156 118 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C230 172 230 148 214 144 C202 142 196 156 202 168" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'gentle_help':
      return `
        <path d="M112 186 C96 204 98 228 112 234 C122 236 128 224 126 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M206 186 C226 190 242 188 244 176 C246 164 230 164 212 172" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'celebrate_dance':
      return `
        <path d="M110 184 C80 182 64 164 74 148 C82 138 100 146 110 162" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M208 184 C234 164 248 136 238 122 C228 112 214 124 208 144" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    case 'sleepy_yawn':
      return `
        <path d="M112 186 C94 204 96 228 110 234 C120 238 128 224 124 210" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M204 186 C214 166 196 146 178 150 C168 152 166 164 178 170" fill="${fur}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      `;
    default:
      return '';
  }
}

/**
 * Kendine özgü defs ID'leriyle tam Bobo SVG çıktısı üretir.
 * @param {{ pose?: string, accessory?: string, uid?: string, className?: string }} opts
 */
export function renderBoboSvg({
  pose = 'idle_wave',
  accessory = 'yellow_scarf',
  uid = `bobo_${Math.random().toString(36).slice(2, 8)}`,
  className = '',
} = {}) {
  const isSleeping = pose === 'sleeping_blanket';
  const bodyLift = pose === 'happy_jump' ? 'translate(0 -14)' : pose === 'celebrate_dance' ? 'rotate(-3 160 190)' : '';
  const headTilt =
    pose === 'curious_peek'
      ? 'rotate(7 160 128)'
      : pose === 'thinking'
        ? 'rotate(-5 160 128)'
        : pose === 'gentle_help'
          ? 'rotate(4 160 128)'
          : '';

  const legsMarkup = isSleeping
    ? ''
    : pose === 'celebrate_dance'
      ? `
        <ellipse cx="130" cy="264" rx="22" ry="18" transform="rotate(-14 130 264)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="196" cy="256" rx="22" ry="18" transform="rotate(18 196 256)" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="130" cy="265" rx="11" ry="8" transform="rotate(-14 130 265)" fill="url(#${uid}_cream)"/>
        <ellipse cx="196" cy="257" rx="11" ry="8" transform="rotate(18 196 257)" fill="url(#${uid}_cream)"/>
      `
      : `
        <ellipse cx="132" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="188" cy="264" rx="23" ry="17" fill="url(#${uid}_furDark)" stroke="${INK}" stroke-width="3.8"/>
        <ellipse cx="132" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
        <ellipse cx="188" cy="265" rx="11" ry="8" fill="url(#${uid}_cream)"/>
      `;

  const blanketMarkup = isSleeping
    ? `
      <!-- Yastık -->
      <rect x="64" y="102" width="192" height="82" rx="30" fill="#FFF9EE" stroke="${INK}" stroke-width="3.6"/>
      <path d="M84 118 Q160 110 236 118" fill="none" stroke="#E8DAC2" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Yıldızlı Yorgan -->
      <path d="M56 196 C106 174 214 174 264 196 C272 228 268 262 254 276 L66 276 C52 262 48 228 56 196 Z"
            fill="url(#${uid}_quilt)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M62 204 C112 184 208 184 258 204" fill="none" stroke="#FFF9EE" stroke-width="9" stroke-linecap="round" opacity="0.88"/>
      <path d="M112 226 L114 232 L120 233 L115 237 L117 243 L112 239 L107 243 L109 237 L104 233 L110 232 Z" fill="#FFE07D"/>
      <path d="M162 242 L164 248 L170 249 L165 253 L167 259 L162 255 L157 259 L159 253 L154 249 L160 248 Z" fill="#FFE07D"/>
      <path d="M212 224 L214 230 L220 231 L215 235 L217 241 L212 237 L207 241 L209 235 L204 231 L210 230 Z" fill="#FFE07D"/>
      <!-- Yorganın üstünde uyuyan pati -->
      <ellipse cx="122" cy="196" rx="18" ry="13" transform="rotate(-12 122 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
      <ellipse cx="198" cy="196" rx="18" ry="13" transform="rotate(12 198 196)" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.4"/>
    `
    : '';

  const bodyMarkup = isSleeping
    ? ''
    : `
      ${renderAccessoryBack(accessory, uid)}
      ${legsMarkup}
      <!-- Organik yumuşak gövde -->
      <path d="M114 176 C96 202 98 258 160 260 C222 258 224 202 206 176 C192 164 128 164 114 176 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Krem karın lekesi -->
      <path d="M128 198 C122 228 134 248 160 248 C186 248 198 228 192 198 C184 186 136 186 128 198 Z"
            fill="url(#${uid}_cream)"/>
      ${renderArms(pose, uid)}
    `;

  const headMarkup = `
    <g transform="${headTilt}">
      <!-- Kulaklar -->
      <circle cx="106" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="106" cy="84" r="13" fill="url(#${uid}_earIn)"/>
      <circle cx="214" cy="84" r="24" fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8"/>
      <circle cx="214" cy="84" r="13" fill="url(#${uid}_earIn)"/>

      <!-- Organik yuvarlak baş -->
      <path d="M160 66 C114 66 90 96 92 132 C94 166 120 184 160 184 C200 184 226 166 228 132 C230 96 206 66 160 66 Z"
            fill="url(#${uid}_fur)" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Baş üstü yumuşak tüy detayı -->
      <path d="M154 67 C157 59 164 59 166 67" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>

      <!-- Krem burun bölgesi -->
      <ellipse cx="160" cy="146" rx="28" ry="22" fill="url(#${uid}_cream)"/>

      <!-- Sıcak pembe yanaklar -->
      <circle cx="114" cy="142" r="14" fill="url(#${uid}_cheek)"/>
      <circle cx="206" cy="142" r="14" fill="url(#${uid}_cheek)"/>

      <!-- İfadeli gözler -->
      ${renderEyesAndBrows(pose)}

      <!-- Yumuşak yuvarlak burun -->
      <path d="M151 135 C151 129 169 129 169 135 C169 141 163 144 160 144 C157 144 151 141 151 135 Z"
            fill="${INK}"/>
      <ellipse cx="157" cy="134" rx="3" ry="1.6" fill="#FFFFFF" opacity="0.55"/>

      <!-- Ağız ifadesi -->
      ${renderMouth(pose)}

      <!-- Giydirilebilir Aksesuar Yuvası (baş/göz/boyun) -->
      <g id="bobo-accessory-slot">
        ${accessory !== 'yellow_scarf' && accessory !== 'hero_cape' ? renderAccessoryFront(accessory, uid) : ''}
      </g>
    </g>
  `;

  // Boyun aksesuarları (sarı fular / pelerin tokası) baş ve gövde birleşiminde durur
  const neckAccessory =
    !isSleeping && (accessory === 'yellow_scarf' || accessory === 'hero_cape')
      ? `<g id="bobo-neck-accessory-slot">${renderAccessoryFront(accessory, uid)}</g>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" class="${className}" role="img" aria-label="Bobo">${buildBoboDefs(uid)}
    <ellipse cx="160" cy="284" rx="${pose === 'happy_jump' ? 54 : 74}" ry="14" fill="url(#${uid}_shadow)"/>
    <g transform="${bodyLift}">
      ${isSleeping ? blanketMarkup.split('<!-- Yıldızlı Yorgan -->')[0] : ''}
      ${bodyMarkup}
      ${headMarkup}
      ${neckAccessory}
      ${isSleeping ? '<!-- Yıldızlı Yorgan -->' + blanketMarkup.split('<!-- Yıldızlı Yorgan -->')[1] : ''}
      ${renderPoseExtras(pose, uid)}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_BOBO_CHARACTER = {
    BOBO_POSES,
    BOBO_ACCESSORIES,
    renderBoboSvg,
  };
}
