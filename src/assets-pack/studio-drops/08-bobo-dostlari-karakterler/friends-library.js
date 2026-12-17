/**
 * Boya · Duy · Söyle — Paket 08: Bobo'nun Dostları (3 Yan Karakter × 3 Poz = 9 SVG)
 * Klasör: src/assets-pack/studio-drops/08-bobo-dostlari-karakterler/
 *
 * - viewBox="0 0 400 400", baselineY = 352 (Paket 01 Bobo ile %100 aynı oran ve Sanat İncili!)
 * - 3 Dost: Meraklı Kirpi Pipo (pip_hedgehog), Ressam Baykuş Lulu (lulu_owl), Neşeli Kaplumbağa Toto (toto_turtle)
 * - 3 İfade/Poz: idle (gülümseyen), happy (neşeli kutlama), sleepy (uykulu akşam modu)
 * - Ortak ankraj katmanları (<g data-slot="head|neck|outfit|hand">) + Living micro-animations
 */

export const FRIEND_INK = '#3D322C';

export const FRIEND_ANCHORS = Object.freeze({
  head: { x: 200, y: 126 },
  neck: { x: 200, y: 218 },
  outfit: { x: 200, y: 260 },
  hand: { x: 138, y: 252 },
});

export const FRIENDS_3 = Object.freeze([
  {
    id: 'pip_hedgehog',
    trName: 'Meraklı Kirpi Pipo',
    enName: 'Curious Hedgehog Pip',
    homeStop: 'story_treehouse',
    roleTr: 'Masal ve Keşif Dostu',
    accent: '#E07A5F',
  },
  {
    id: 'lulu_owl',
    trName: 'Ressam Baykuş Lulu',
    enName: 'Painter Owl Lulu',
    homeStop: 'paint_studio',
    roleTr: 'Boya Atölyesi & Müze Dostu',
    accent: '#B8A1D9',
  },
  {
    id: 'toto_turtle',
    trName: 'Neşeli Kaplumbağa Toto',
    enName: 'Cheerful Turtle Toto',
    homeStop: 'kindness_terrarium',
    roleTr: 'İyilik Bahçesi & Garaj Dostu',
    accent: '#81B29A',
  },
]);

export const FRIEND_POSES_3 = Object.freeze([
  { id: 'idle', trName: 'Sıcak Karşılama', enName: 'Warm Greeting' },
  { id: 'happy', trName: 'Neşeli Kutlama', enName: 'Happy Celebration' },
  { id: 'sleepy', trName: 'Uykulu İyi Geceler', enName: 'Sleepy Goodnight' },
]);

function renderEyesAndMouth(cxL, cxR, cy, poseId) {
  if (poseId === 'sleepy') {
    return `
      <path d="M${cxL - 10} ${cy} Q${cxL} ${cy + 9} ${cxL + 10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M${cxR - 10} ${cy} Q${cxR} ${cy + 9} ${cxR + 10} ${cy}" fill="none" stroke="${FRIEND_INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M192 ${cy + 26} Q200 ${cy + 32} 208 ${cy + 26}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.6" stroke-linecap="round"/>
    `;
  }
  const mouth = poseId === 'happy'
    ? `<path d="M186 ${cy + 22} Q200 ${cy + 40} 214 ${cy + 22} Z" fill="#E07A5F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>`
    : `<path d="M188 ${cy + 24} Q200 ${cy + 34} 212 ${cy + 24}" fill="none" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linecap="round"/>`;
  return `
    <g>
      <circle cx="${cxL}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxL - 3.5}" cy="${cy - 3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxL + 3.5}" cy="${cy + 3}" r="1.8" fill="#FFFDF7"/>
      <circle cx="${cxR}" cy="${cy}" r="11" fill="#4A3528"/>
      <circle cx="${cxR - 3.5}" cy="${cy - 3.5}" r="3.8" fill="#FFFDF7"/>
      <circle cx="${cxR + 3.5}" cy="${cy + 3}" r="1.8" fill="#FFFDF7"/>
    </g>
    ${mouth}
  `;
}

function renderFriendArtwork(friendId, poseId, u) {
  const jumpShift = poseId === 'happy' ? 'translate(0, -14)' : '';
  const armWave = poseId === 'happy' ? 'rotate(-26 146 246)' : '';

  switch (friendId) {
    case 'pip_hedgehog':
      return `<g transform="${jumpShift}">
        <!-- Soft rounded gouache quill crown (cozy, never spiky) -->
        <path d="M98 258 C78 214 96 156 134 126 C158 92 242 92 266 126 C304 156 322 214 302 258 C288 308 112 308 98 258 Z"
          fill="url(#${u}_quill)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Soft cream hedgehog face & round belly -->
        <path d="M126 254 C122 182 154 146 200 146 C246 146 278 182 274 254 C272 316 244 338 200 338 C156 338 128 316 126 254 Z"
          fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- Round ears -->
        <circle cx="140" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <circle cx="260" cy="154" r="16" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <!-- Cheeks & little dark button nose -->
        <ellipse cx="152" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="248" cy="212" rx="14" ry="8" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(172, 198 + 30, 196, poseId)}
        <circle cx="200" cy="210" r="7" fill="${FRIEND_INK}"/>
        <!-- Cozy sage explorer neckerchief -->
        <path d="M150 250 Q200 272 250 250 L236 276 Q200 288 164 276 Z" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Paws -->
        <ellipse cx="148" cy="264" rx="18" ry="12" transform="${armWave}" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="252" cy="264" rx="18" ry="12" fill="#E6B88A" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="168" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="232" cy="342" rx="22" ry="12" fill="#C98A54" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`;

    case 'lulu_owl':
      return `<g transform="${jumpShift}">
        <!-- Pastel lavender-sage storybook owl body -->
        <path d="M118 242 C116 144 152 106 200 106 C248 106 284 144 282 242 C280 310 246 338 200 338 C154 338 120 310 118 242 Z"
          fill="url(#${u}_owl)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <!-- Little feathery ear tufts -->
        <path d="M142 126 L128 94 L166 112 M258 126 L272 94 L234 112" fill="#B8A1D9" stroke="${FRIEND_INK}" stroke-width="4.4" stroke-linejoin="round"/>
        <!-- Cream belly feathers -->
        <ellipse cx="200" cy="266" rx="58" ry="56" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <path d="M174 252 Q184 260 194 252 M206 252 Q216 260 226 252 M186 278 Q200 288 214 278"
          fill="none" stroke="#B8A1D9" stroke-width="3.4" stroke-linecap="round"/>
        <!-- Soft wings -->
        <path d="M122 204 C90 226 88 276 118 292 C132 272 132 232 122 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4" transform="${armWave}"/>
        <path d="M278 204 C310 226 312 276 282 292 C268 272 268 232 278 204 Z" fill="#9E86C4" stroke="${FRIEND_INK}" stroke-width="4.4"/>
        <!-- Friendly owl eye discs -->
        <circle cx="170" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        <circle cx="230" cy="182" r="26" fill="#FFFDF7" stroke="${FRIEND_INK}" stroke-width="3.6"/>
        ${renderEyesAndMouth(170, 230, 182, poseId)}
        <!-- Warm honey beak -->
        <path d="M190 194 L210 194 L200 212 Z" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Little feet -->
        <ellipse cx="174" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
        <ellipse cx="226" cy="342" rx="18" ry="10" fill="#F2CC8F" stroke="${FRIEND_INK}" stroke-width="3.8"/>
      </g>`;

    case 'toto_turtle':
    default:
      return `<g transform="${jumpShift}">
        <!-- Cozy storybook patterned shell behind body -->
        <path d="M110 264 C104 166 296 166 290 264 C284 316 116 316 110 264 Z"
          fill="url(#${u}_shell)" stroke="${FRIEND_INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M150 228 Q200 202 250 228 M136 270 Q200 250 264 270" fill="none" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
        <!-- Friendly round sage head & warm cream tummy -->
        <ellipse cx="200" cy="274" rx="64" ry="52" fill="#FFF4E0" stroke="${FRIEND_INK}" stroke-width="4.2"/>
        <circle cx="200" cy="168" r="54" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4.8"/>
        <ellipse cx="164" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        <ellipse cx="236" cy="182" rx="12" ry="7" fill="#EE9A82" opacity="0.45"/>
        ${renderEyesAndMouth(178, 222, 166, poseId)}
        <!-- Arms & Sturdy Feet -->
        <ellipse cx="136" cy="264" rx="22" ry="14" transform="${armWave}" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="264" cy="264" rx="22" ry="14" fill="#96C5AE" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="166" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
        <ellipse cx="234" cy="340" rx="24" ry="13" fill="#81B29A" stroke="${FRIEND_INK}" stroke-width="4"/>
      </g>`;
  }
}

/**
 * 3 yan karakterden birini seçili pozda 400×400 SVG olarak üretir.
 * @param {'pip_hedgehog'|'lulu_owl'|'toto_turtle'} [friendId]
 * @param {'idle'|'happy'|'sleepy'} [poseId]
 * @param {{ animated?: boolean, nightMode?: boolean, uid?: string }} [options]
 */
export function renderFriendPose(
  friendId = 'pip_hedgehog',
  poseId = 'idle',
  { animated = true, nightMode = false, uid = 'fr08' } = {},
) {
  const friend = FRIENDS_3.find((f) => f.id === friendId) || FRIENDS_3[0];
  const u = `${uid}_${friend.id}_${poseId}`;
  const css = animated
    ? `<style>
        .${u}_breath{transform-origin:200px 344px;animation:${u}_kb 4.4s ease-in-out infinite}
        @keyframes ${u}_kb{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.022)}}
        @media(prefers-reduced-motion:reduce){.${u}_breath{animation:none!important}}
      </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" data-friend-id="${friend.id}" data-friend-pose="${poseId}" role="img" aria-label="${friend.trName} — ${poseId}">
    <defs>
      <linearGradient id="${u}_quill" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#C98A54"/><stop offset="100%" stop-color="#9A623C"/></linearGradient>
      <linearGradient id="${u}_owl" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#C8B6E6"/><stop offset="100%" stop-color="#9E86C4"/></linearGradient>
      <linearGradient id="${u}_shell" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#81B29A"/><stop offset="100%" stop-color="#5E8E78"/></linearGradient>
      <filter id="${u}_paper" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="n"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24 0 0 0 0 0.19 0 0 0 0 0.17 0 0 0 0.035 0" in="n" result="sn"/>
        <feComposite in="sn" in2="SourceGraphic" operator="atop" result="t"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="t"/></feMerge>
      </filter>
    </defs>
    ${css}
    <g filter="url(#${u}_paper)">
      <ellipse cx="200" cy="352" rx="92" ry="16" fill="${nightMode ? '#9C87C2' : '#3D322C'}" opacity="0.14"/>
      <g class="${animated ? `${u}_breath` : ''}">
        ${renderFriendArtwork(friend.id, poseId, u)}
        <!-- Compatible Anchor Slots for Paket 01/04 Accessories -->
        <g data-slot="outfit" data-anchor="200,260"/>
        <g data-slot="neck" data-anchor="200,218"/>
        <g data-slot="head" data-anchor="200,126"/>
        <g data-slot="hand" data-anchor="138,252"/>
      </g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_FRIENDS_PACK08 = {
    FRIEND_ANCHORS,
    FRIENDS_3,
    FRIEND_POSES_3,
    renderFriendPose,
  };
}
