/**
 * Boya · Duy · Söyle — Studio Drop Paket 14: Canlı Karakter Hareket & Duygu Animasyon Motoru
 * Dosya: src/assets-pack/studio-drops/14-canli-karakter-hareket-motoru/character-motion-kit.js
 *
 * Tüm karakterleri (Bobo + Kirpi Pipo + Baykuş Lulu + Kaplumbağa Toto) sabit resim olmaktan çıkarıp
 * çizgi film tadında canlandıran rig + CSS keyframes + gıdıklama/dokunma tepki motoru:
 * - 8 Hareket Preset'i: idle_alive, joy_bounce, clap_dance, giggle_wiggle, curious_lean, tool_action, warm_hug, sleepy_yawn
 * - 4 Gıdıklama & Sürpriz Bölgesi: belly, ears, head, tool
 * - Kendi içinde çalışan (<style> gömülü) 8 Bobo + 3 Dost = 11 canlı SVG üreticisi
 */

export const MOTION_PRESETS_8 = Object.freeze([
  { id: 'idle_alive', trName: 'Canlı Bekleme', enName: 'Alive Idle', descTr: 'Göz kırpma + kulak oynatma + kuyruk sallama' },
  { id: 'joy_bounce', trName: 'Neşeli Zıplama', enName: 'Joy Bounce', descTr: 'Esneyip zıplayan çizgi film sevinci (squash & stretch)' },
  { id: 'clap_dance', trName: 'Ritimli Dans', enName: 'Clap Dance', descTr: 'Sağa sola sallanarak el çırpma ve müzik notaları' },
  { id: 'giggle_wiggle', trName: 'Kıkırdama', enName: 'Giggle Wiggle', descTr: 'Karın gıdıklanınca neşeli titreme ve kalp parıltısı' },
  { id: 'curious_lean', trName: 'Meraklı Bakış', enName: 'Curious Lean', descTr: 'Kafasını yana eğip kulak kabartarak keşfetme' },
  { id: 'tool_action', trName: 'Meslek Aksiyonu', enName: 'Tool Action', descTr: 'Çırpıcı, stetoskop, hortum veya bageti sallama' },
  { id: 'warm_hug', trName: 'Sıcak Sarılma', enName: 'Warm Hug', descTr: 'Kolları açıp yumuşakça kucaklama' },
  { id: 'sleepy_yawn', trName: 'Uykulu Esneme', enName: 'Sleepy Yawn', descTr: '5.2sn nefes ritminde yavaş esneme ve yıldızlar' },
]);

export const TICKLE_REACTIONS_4 = Object.freeze([
  { zone: 'belly', motion: 'giggle_wiggle', reactionTr: 'Hihihi! Karnım gıdıklandı!', reactionEn: 'Hehehe! That tickles!', particle: 'heart' },
  { zone: 'ears', motion: 'curious_lean', reactionTr: 'Kulaklarım kıpır kıpır oynadı!', reactionEn: 'My ears are wiggling!', particle: 'star' },
  { zone: 'head', motion: 'joy_bounce', reactionTr: 'Yaşasın! Hadi birlikte zıplayalım!', reactionEn: 'Yay! Let us jump together!', particle: 'sparkle' },
  { zone: 'tool', motion: 'tool_action', reactionTr: 'Sihirli aletimiz göreve hazır!', reactionEn: 'Magic tool ready to play!', particle: 'note' },
]);

/**
 * Herhangi bir `data-rigged="true"` karakter SVG'sine uygulanabilecek ortak CSS animasyon kiti.
 */
export const MOTION_KEYFRAMES_CSS = `
.bds-motion-root [data-rig="body"] { transform-origin: 200px 350px; }
.bds-motion-root [data-rig="head"] { transform-origin: 200px 206px; }
.bds-motion-root [data-rig="ear-l"] { transform-origin: 168px 124px; }
.bds-motion-root [data-rig="ear-r"] { transform-origin: 232px 124px; }
.bds-motion-root [data-rig="tail"] { transform-origin: 256px 294px; }
.bds-motion-root [data-rig="arm-l"] { transform-origin: 146px 236px; }
.bds-motion-root [data-rig="arm-r"] { transform-origin: 254px 236px; }
.bds-motion-root [data-rig="eyes"] { transform-origin: 200px 156px; }

.bds-m-idle_alive [data-rig="body"] { animation: bdsBreath 3.4s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="eyes"] { animation: bdsBlink 4.2s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="ear-l"] { animation: bdsEarL 3.8s ease-in-out infinite; }
.bds-m-idle_alive [data-rig="ear-r"] { animation: bdsEarR 3.8s ease-in-out infinite .25s; }
.bds-m-idle_alive [data-rig="tail"] { animation: bdsTail 2.1s ease-in-out infinite; }

.bds-m-joy_bounce [data-rig="body"] { animation: bdsBounce 0.92s cubic-bezier(.34,1.56,.64,1) infinite; }
.bds-m-joy_bounce [data-rig="arm-l"] { animation: bdsArmUpL 0.92s ease-in-out infinite; }
.bds-m-joy_bounce [data-rig="arm-r"] { animation: bdsArmUpR 0.92s ease-in-out infinite; }

.bds-m-clap_dance [data-rig="body"] { animation: bdsDance 1.1s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="head"] { animation: bdsHeadBob 0.55s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="arm-l"] { animation: bdsClapL 0.55s ease-in-out infinite; }
.bds-m-clap_dance [data-rig="arm-r"] { animation: bdsClapR 0.55s ease-in-out infinite; }

.bds-m-giggle_wiggle [data-rig="body"] { animation: bdsGiggle 0.45s ease-in-out infinite; }
.bds-m-giggle_wiggle [data-rig="ear-l"] { animation: bdsEarL 0.45s ease-in-out infinite; }
.bds-m-giggle_wiggle [data-rig="ear-r"] { animation: bdsEarR 0.45s ease-in-out infinite; }

.bds-m-curious_lean [data-rig="head"] { animation: bdsCurious 2.4s ease-in-out infinite; }
.bds-m-curious_lean [data-rig="ear-l"] { animation: bdsEarL 1.2s ease-in-out infinite; }

.bds-m-tool_action [data-rig="body"] { animation: bdsBreath 1.4s ease-in-out infinite; }
.bds-m-tool_action [data-rig="arm-l"] { animation: bdsToolWave 0.72s ease-in-out infinite; }

.bds-m-warm_hug [data-rig="body"] { animation: bdsHugSway 2.4s ease-in-out infinite; }
.bds-m-warm_hug [data-rig="arm-l"] { animation: bdsArmUpL 2.4s ease-in-out infinite; }
.bds-m-warm_hug [data-rig="arm-r"] { animation: bdsArmUpR 2.4s ease-in-out infinite; }

.bds-m-sleepy_yawn [data-rig="body"] { animation: bdsSleepBreath 5.2s ease-in-out infinite; }
.bds-m-sleepy_yawn [data-rig="head"] { animation: bdsSleepNod 5.2s ease-in-out infinite; }

@keyframes bdsBreath { 0%,100% { transform: scale(1,1) translateY(0); } 50% { transform: scale(1.015,0.988) translateY(2px); } }
@keyframes bdsBlink { 0%,44%,48%,100% { transform: scaleY(1); } 46% { transform: scaleY(0.1); } }
@keyframes bdsEarL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } }
@keyframes bdsEarR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(10deg); } }
@keyframes bdsTail { 0%,100% { transform: rotate(-7deg); } 50% { transform: rotate(11deg); } }
@keyframes bdsBounce { 0%,100% { transform: translateY(0) scale(1.05,0.93); } 35% { transform: translateY(-28px) scale(0.95,1.06); } 70% { transform: translateY(-4px) scale(1.02,0.98); } }
@keyframes bdsDance { 0%,100% { transform: rotate(-6deg) translateY(0); } 50% { transform: rotate(6deg) translateY(-10px); } }
@keyframes bdsHeadBob { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
@keyframes bdsArmUpL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(28deg); } }
@keyframes bdsArmUpR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-28deg); } }
@keyframes bdsClapL { 0%,100% { transform: rotate(8deg); } 50% { transform: rotate(-22deg); } }
@keyframes bdsClapR { 0%,100% { transform: rotate(-8deg); } 50% { transform: rotate(22deg); } }
@keyframes bdsGiggle { 0%,100% { transform: rotate(-3.5deg) scale(1.03,0.97); } 50% { transform: rotate(3.5deg) scale(0.97,1.03); } }
@keyframes bdsCurious { 0%,100% { transform: rotate(0deg); } 45% { transform: rotate(14deg) translateX(6px); } }
@keyframes bdsToolWave { 0%,100% { transform: rotate(-16deg); } 50% { transform: rotate(24deg); } }
@keyframes bdsHugSway { 0%,100% { transform: rotate(-4deg) scale(1.02); } 50% { transform: rotate(4deg) scale(1.05); } }
@keyframes bdsSleepBreath { 0%,100% { transform: scale(1,1); } 50% { transform: scale(1.02,0.97); } }
@keyframes bdsSleepNod { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(8deg) translateY(5px); } }
@media (prefers-reduced-motion: reduce) { .bds-motion-root * { animation: none !important; } }
`;

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * Bağımsız, kendi içinde hareketli (animasyonlu) Rig'li Bobo veya Dost SVG üretir (400×400).
 * @param {'bobo'|'pipo'|'lulu'|'toto'} characterId
 * @param {'idle_alive'|'joy_bounce'|'clap_dance'|'giggle_wiggle'|'curious_lean'|'tool_action'|'warm_hug'|'sleepy_yawn'} [motionId]
 * @param {{ uid?: string }} [options]
 */
export function renderAnimatedRiggedCharacterSvg(characterId = 'bobo', motionId = 'idle_alive', { uid = 'anim' } = {}) {
  const u = `${uid}_${characterId}_${motionId}`;
  const isSleepy = motionId === 'sleepy_yawn';
  const isGiggle = motionId === 'giggle_wiggle' || motionId === 'joy_bounce' || motionId === 'clap_dance';

  const floatingDecor =
    motionId === 'clap_dance'
      ? `<g fill="#F2CC8F" stroke="#3D322C" stroke-width="2.4"><circle cx="88" cy="112" r="8"/><path d="M96 110 L96 76 L120 70" fill="none" stroke-width="3.6"/><circle cx="312" cy="100" r="7" fill="#B8A1D9"/></g>`
      : motionId === 'giggle_wiggle' || motionId === 'warm_hug'
        ? `<path d="M94 98 C84 82 64 90 70 106 C76 120 94 132 94 132 C94 132 112 120 118 106 C124 90 104 82 94 98 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/><path d="M312 112 Q316 98 320 112 Q334 116 320 120 Q316 134 312 120 Q298 116 312 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/>`
        : motionId === 'sleepy_yawn'
          ? `<path d="M294 86 Q298 72 302 86 Q316 90 302 94 Q298 108 294 94 Q280 90 294 86 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/><path d="M96 96 C82 98 78 114 86 124 C94 132 108 130 112 120 C100 122 92 114 94 104 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.4"/>`
          : `<path d="M312 94 Q316 82 320 94 Q332 98 320 102 Q316 114 312 102 Q300 98 312 94 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.2"/>`;

  let charMarkup = '';
  if (characterId === 'pipo') {
    charMarkup = `
      <g data-rig="body">
        <path d="M104 282 C92 182 158 124 236 144 C296 160 314 232 292 294 C236 318 144 318 104 282 Z" fill="#8C6B54"/>
        <g data-rig="head">
          <path d="M222 186 C268 176 314 212 298 272 C266 296 226 290 214 252 Z" fill="#F4DFC1"/>
          <g data-rig="eyes"><circle cx="256" cy="226" r="7.5" fill="#3D322C" stroke="none"/><circle cx="253" cy="223" r="2.5" fill="#FFFDF7" stroke="none"/></g>
          <circle cx="302" cy="242" r="8" fill="#3D322C" stroke="none"/>
          <path d="M266 258 Q280 268 290 256" fill="none"/>
        </g>
        <g data-rig="arm-l"><circle cx="152" cy="146" r="18" fill="#E07A5F"/></g>
      </g>`;
  } else if (characterId === 'lulu') {
    charMarkup = `
      <g data-rig="body">
        <g data-rig="arm-l"><path d="M134 210 C86 224 82 280 118 308 C138 294 148 258 142 222 Z" fill="#9C87C2"/></g>
        <g data-rig="arm-r"><path d="M266 210 C314 224 318 280 282 308 C262 294 252 258 258 222 Z" fill="#9C87C2"/></g>
        <path d="M132 146 C126 106 160 100 176 124 C192 116 208 116 224 124 C240 100 274 106 268 146 C284 198 284 276 254 316 C222 332 178 332 146 316 C116 276 116 198 132 146 Z" fill="#B8A1D9"/>
        <path d="M160 226 C182 218 218 218 240 226 C248 268 234 306 200 312 C166 306 152 268 160 226 Z" fill="#FFF4E0"/>
        <g data-rig="head">
          <circle cx="172" cy="174" r="22" fill="#FFFDF7"/><circle cx="228" cy="174" r="22" fill="#FFFDF7"/>
          <g data-rig="eyes"><circle cx="174" cy="174" r="7.5" fill="#3D322C" stroke="none"/><circle cx="226" cy="174" r="7.5" fill="#3D322C" stroke="none"/></g>
          <path d="M192 190 L208 190 L200 206 Z" fill="#F2CC8F"/>
        </g>
      </g>`;
  } else if (characterId === 'toto') {
    charMarkup = `
      <g data-rig="body">
        <path d="M96 286 C94 188 156 146 214 154 C272 162 302 212 294 286 C244 302 144 302 96 286 Z" fill="#81B29A"/>
        <path d="M150 248 C144 206 178 182 210 186 C240 190 252 222 238 252 C214 264 170 262 150 248 Z" fill="#F2CC8F"/>
        <g data-rig="head">
          <path d="M278 232 C296 202 336 202 346 234 C354 262 324 284 284 280 Z" fill="#A9CFAF"/>
          <g data-rig="eyes"><circle cx="320" cy="236" r="6" fill="#3D322C" stroke="none"/></g>
          <path d="M306 256 Q320 268 332 254" fill="none"/>
        </g>
        <g data-rig="arm-l"><path d="M124 290 C104 310 108 336 136 334 C154 332 160 310 156 292 Z" fill="#A9CFAF"/></g>
        <g data-rig="arm-r"><path d="M244 290 C242 314 256 336 280 334 C300 332 296 302 274 288 Z" fill="#A9CFAF"/></g>
      </g>`;
  } else {
    const eyeMarkup = isSleepy
      ? `<path d="M166 158 Q176 166 186 158 M214 158 Q224 166 234 158" fill="none" stroke="#3D322C" stroke-width="3.6"/>`
      : isGiggle
        ? `<path d="M166 160 Q176 148 186 160 M214 160 Q224 148 234 160" fill="none" stroke="#3D322C" stroke-width="3.8"/>`
        : `<circle cx="176" cy="156" r="9.5" fill="#4A3528" stroke="none"/><circle cx="173" cy="152" r="3.2" fill="#FFFDF7" stroke="none"/><circle cx="224" cy="156" r="9.5" fill="#4A3528" stroke="none"/><circle cx="221" cy="152" r="3.2" fill="#FFFDF7" stroke="none"/>`;

    charMarkup = `
      <g data-rig="body">
        <g data-rig="tail">
          <path d="M254 292 C298 294 334 274 342 246 C348 278 318 320 256 318 Z" fill="url(#${u}_fur)"/>
        </g>
        <path d="M150 326 C142 348 164 358 184 352 C192 346 188 330 182 324 Z" fill="url(#${u}_fur)"/>
        <path d="M250 326 C258 348 236 358 216 352 C208 346 212 330 218 324 Z" fill="url(#${u}_fur)"/>
        <path d="M142 216 C132 254 134 304 150 328 C180 338 220 338 250 328 C266 304 268 254 258 216 Z" fill="url(#${u}_fur)"/>
        <path data-tap-zone="belly" d="M168 236 C188 226 212 226 232 236 C242 272 238 308 200 314 C162 308 158 272 168 236 Z" fill="#FFF4E0"/>
        <path d="M174 274 C190 284 210 284 226 274" fill="none" stroke-width="2.6"/>
        <g data-rig="arm-l" data-tap-zone="tool">
          <path d="M146 232 C116 236 106 256 122 268 C136 274 152 260 156 246" fill="url(#${u}_fur)"/>
        </g>
        <g data-rig="arm-r">
          <path d="M254 232 C284 236 294 256 278 268 C264 274 248 260 244 246" fill="url(#${u}_fur)"/>
        </g>
        <g data-rig="head" data-tap-zone="head">
          <g data-rig="ear-l" data-tap-zone="ears">
            <path d="M162 128 C142 74 166 56 186 106 Z" fill="url(#${u}_fur)"/>
            <path d="M166 122 C154 88 168 78 180 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <g data-rig="ear-r" data-tap-zone="ears">
            <path d="M238 128 C258 74 234 56 214 106 Z" fill="url(#${u}_fur)"/>
            <path d="M234 122 C246 88 232 78 220 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <path d="M144 160 C144 108 256 108 256 160 C256 202 230 218 200 218 C170 218 144 202 144 160 Z" fill="url(#${u}_fur)"/>
          <path d="M172 176 C180 158 220 158 228 176 C230 198 214 208 200 208 C186 208 170 198 172 176 Z" fill="#FFF4E0" stroke-width="2.6"/>
          <g data-rig="eyes">${eyeMarkup}</g>
          <ellipse cx="160" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <ellipse cx="240" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <path d="M194 172 C198 168 202 168 206 172 C204 178 196 178 194 172 Z" fill="#3D322C" stroke="none"/>
          <path d="${isSleepy ? 'M192 192 C196 184 204 184 208 192 C204 200 196 200 192 192 Z' : 'M186 188 Q200 202 214 188'}" fill="${isSleepy ? '#E07A5F' : 'none'}" stroke-width="3.2"/>
        </g>
      </g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="bds-motion-root bds-m-${motionId}" role="img" aria-label="${characterId} — ${motionId}" data-rigged="true" data-motion="${motionId}">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7A262"/><stop offset="100%" stop-color="#C97A3D"/>
      </linearGradient>
    </defs>
    <style>${MOTION_KEYFRAMES_CSS}</style>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="200" cy="354" rx="76" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/>
      ${floatingDecor}
      ${charMarkup}
    </g>
  </svg>`;
}

/**
 * DOM'daki herhangi bir rig'li karakter kapsayıcısına anında hareket sınıfı uygular.
 * @param {HTMLElement | null} el
 * @param {string} motionId
 */
export function applyMotionPreset(el, motionId = 'idle_alive') {
  if (!el) return;
  el.classList.add('bds-motion-root');
  MOTION_PRESETS_8.forEach((m) => el.classList.remove(`bds-m-${m.id}`));
  el.classList.add(`bds-m-${motionId}`);
}

if (typeof window !== 'undefined') {
  window.BDS_MOTION_PACK14 = {
    MOTION_PRESETS_8,
    TICKLE_REACTIONS_4,
    MOTION_KEYFRAMES_CSS,
    renderAnimatedRiggedCharacterSvg,
    applyMotionPreset,
  };
}
