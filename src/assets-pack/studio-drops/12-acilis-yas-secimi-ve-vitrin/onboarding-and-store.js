/**
 * Boya · Duy · Söyle — Studio Drop Paket 12: İlk Açılış (Onboarding), Yaş Seçimi & Mağaza Vitrin Seti
 * Dosya: src/assets-pack/studio-drops/12-acilis-yas-secimi-ve-vitrin/onboarding-and-store.js
 *
 * Sanat İncili %100 uyumlu:
 * - Uygulama İkonu (1024×1024 SVG, Android Adaptive Icon güvenli bölge uyumlu)
 * - Açılış (Splash) Karşılama Sahnesi (1080×1920 dikey, üst logo ve alt CTA güvenli alanları boş)
 * - 2 Yaş Profili Seçim Kartı İllüstrasyonu (480×360: 3–4 Yaş Minik Kâşifler & 5–7 Yaş Masal Kâşifleri)
 * - 1 Ebeveyn Kapısı (Parent Gate) Sakin Kart Çerçevesi (640×420, orta güvenli alan `data-slot="parent-gate-safe"`)
 */

export const ONBOARDING_ASSETS_5 = Object.freeze([
  { id: 'app_icon_1024', fileName: 'svg/app-icon-1024.svg', trName: 'Uygulama İkonu (1024×1024)', enName: 'App Store & Android Icon', aspectRatio: '1:1', ageMode: 'all' },
  { id: 'splash_welcome', fileName: 'svg/splash-welcome-scene.svg', trName: 'Açılış (Splash) Sahnesi', enName: 'Welcome Splash Scene', aspectRatio: '9:16', ageMode: 'all' },
  { id: 'age_card_3_4', fileName: 'svg/age-card-3-4.svg', trName: '3–4 Yaş Profil İllüstrasyonu', enName: 'Age 3-4 Explorer Card', aspectRatio: '4:3', ageMode: '3-4' },
  { id: 'age_card_5_7', fileName: 'svg/age-card-5-7.svg', trName: '5–7 Yaş Profil İllüstrasyonu', enName: 'Age 5-7 Storyteller Card', aspectRatio: '4:3', ageMode: '5-7' },
  { id: 'parent_gate_frame', fileName: 'svg/parent-gate-frame.svg', trName: 'Ebeveyn Kapısı Çerçevesi', enName: 'Parent Gate Frame', aspectRatio: '32:21', ageMode: 'all' },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 1024×1024 Android Adaptive Icon / Google Play uyumlu Bobo Uygulama İkonu SVG.
 * @param {{ uid?: string }} [options]
 */
export function renderAppIcon1024Svg({ uid = 'icon1024' } = {}) {
  const u = `${uid}_app`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="Boya Duy Söyle Uygulama İkonu">
    <defs>
      ${paperFilter(u)}
      <radialGradient id="${u}_bg" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stop-color="#FFFDF7"/>
        <stop offset="68%" stop-color="#F8E7CA"/>
        <stop offset="100%" stop-color="#F2CC8F"/>
      </radialGradient>
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E8A464"/>
        <stop offset="100%" stop-color="#CC7D40"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">
      <!-- Full bleed warm storybook background (safe for squircle & circle masking) -->
      <rect width="1024" height="1024" rx="220" fill="url(#${u}_bg)" stroke="none"/>
      <!-- Soft pastel rainbow arc behind Bobo -->
      <path d="M220 690 C250 320 774 320 804 690" fill="none" stroke="#E07A5F" stroke-width="46" opacity="0.82"/>
      <path d="M276 690 C306 392 718 392 748 690" fill="none" stroke="#81B29A" stroke-width="42" opacity="0.82"/>
      <path d="M330 690 C358 462 666 462 694 690" fill="none" stroke="#6BA3BE" stroke-width="38" opacity="0.82"/>
      <!-- Bobo ears -->
      <path d="M396 364 C338 206 410 156 468 296 Z" fill="url(#${u}_fur)"/>
      <path d="M408 344 C374 244 414 214 448 300 Z" fill="#FFF4E0" stroke-width="10"/>
      <path d="M628 364 C686 206 614 156 556 296 Z" fill="url(#${u}_fur)"/>
      <path d="M616 344 C650 244 610 214 576 300 Z" fill="#FFF4E0" stroke-width="10"/>
      <!-- Bobo cheerful painter beret -->
      <path d="M398 308 C422 216 612 212 634 306 C570 330 456 330 398 308 Z" fill="#E07A5F"/>
      <path d="M512 238 C516 206 534 198 542 218" fill="none"/>
      <!-- Bobo warm face & shoulders -->
      <path d="M352 742 C356 618 416 556 512 556 C608 556 668 618 672 742 C586 780 438 780 352 742 Z" fill="url(#${u}_fur)"/>
      <path d="M424 748 C430 648 468 610 512 610 C556 610 594 648 600 748 C546 768 478 768 424 748 Z" fill="#FFF4E0" stroke-width="12"/>
      <path d="M356 466 C356 332 668 332 668 466 C668 584 596 626 512 626 C428 626 356 584 356 466 Z" fill="url(#${u}_fur)"/>
      <!-- Muzzle -->
      <path d="M438 518 C456 474 568 474 586 518 C590 572 550 598 512 598 C474 598 434 572 438 518 Z" fill="#FFF4E0" stroke-width="10"/>
      <!-- Expressive chestnut eyes with dual highlights -->
      <circle cx="446" cy="456" r="26" fill="#4A3528" stroke="none"/>
      <circle cx="437" cy="446" r="9" fill="#FFFDF7" stroke="none"/>
      <circle cx="454" cy="466" r="4.5" fill="#FFFDF7" stroke="none"/>
      <circle cx="578" cy="456" r="26" fill="#4A3528" stroke="none"/>
      <circle cx="569" cy="446" r="9" fill="#FFFDF7" stroke="none"/>
      <circle cx="586" cy="466" r="4.5" fill="#FFFDF7" stroke="none"/>
      <!-- Blush, nose & warm smile -->
      <ellipse cx="408" cy="508" rx="28" ry="16" fill="#EE9A82" opacity="0.45" stroke="none"/>
      <ellipse cx="616" cy="508" rx="28" ry="16" fill="#EE9A82" opacity="0.45" stroke="none"/>
      <path d="M492 508 C502 496 522 496 532 508 C524 524 500 524 492 508 Z" fill="#3D322C" stroke="none"/>
      <path d="M472 544 Q512 580 552 544" fill="none" stroke-width="14"/>
      <!-- Coral paintbrush held happily -->
      <path d="M686 688 L774 554 L806 576 L718 710 Z" fill="#F2CC8F" stroke-width="14"/>
      <path d="M774 554 C794 506 846 498 852 536 C842 562 820 576 806 576 Z" fill="#E07A5F" stroke-width="14"/>
      <!-- Sparkle stars -->
      <path d="M238 290 Q250 246 262 290 Q306 302 262 314 Q250 358 238 314 Q194 302 238 290 Z" fill="#FFFDF7" stroke-width="12"/>
      <path d="M776 266 Q784 236 792 266 Q822 274 792 282 Q784 312 776 282 Q746 274 776 266 Z" fill="#B8A1D9" stroke-width="12"/>
    </g>
  </svg>`;
}

/**
 * 1080×1920 (9:16) Açılış / Splash Karşılama Sahnesi SVG.
 * Üst alan (`logo-safe-top`) ve alt alan (`cta-safe-bottom`) metin/buton için ferah bırakılmıştır.
 * @param {{ uid?: string }} [options]
 */
export function renderSplashSceneSvg({ uid = 'splash' } = {}) {
  const u = `${uid}_wel`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" role="img" aria-label="Boya Duy Söyle Açılış Sahnesi">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#84BCD4"/>
        <stop offset="48%" stop-color="#CDE8F0"/>
        <stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
      <radialGradient id="${u}_sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF6CE"/>
        <stop offset="100%" stop-color="#F2CC8F" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
      <rect width="1080" height="1920" fill="url(#${u}_sky)" stroke="none"/>
      <!-- Warm sun glow -->
      <circle cx="848" cy="312" r="220" fill="url(#${u}_sun)" stroke="none"/>
      <circle cx="848" cy="312" r="78" fill="#F2CC8F"/>
      <!-- Soft drifting clouds -->
      <path d="M120 356 C108 308 156 280 206 292 C236 254 312 258 336 298 C384 294 412 336 392 372 C372 396 154 398 120 356 Z" fill="#FFFDF7"/>
      <path d="M620 500 C610 462 652 440 694 450 C718 420 778 424 798 456 C836 452 858 486 842 514 C826 534 648 536 620 500 Z" fill="#FFFDF7"/>
      <!-- Safe top logo zone marker (invisible) -->
      <g data-slot="logo-safe-top" data-bounds="140,180,800,360"></g>
      <!-- Rainbow bridge arc across midground -->
      <path d="M60 1120 C200 760 880 760 1020 1120" fill="none" stroke="#E07A5F" stroke-width="28" opacity="0.72"/>
      <path d="M98 1134 C228 812 852 812 982 1134" fill="none" stroke="#F2CC8F" stroke-width="24" opacity="0.78"/>
      <path d="M134 1148 C254 862 826 862 946 1148" fill="none" stroke="#81B29A" stroke-width="22" opacity="0.78"/>
      <!-- Distant storybook town cottages on the rolling hills -->
      <path d="M-20 1240 C260 1060 580 1090 1100 1210 L1100 1920 L-20 1920 Z" fill="#A5CEB0"/>
      <g>
        <path d="M170 1140 L238 1076 L306 1140 Z" fill="#E07A5F"/>
        <rect x="188" y="1140" width="100" height="86" rx="10" fill="#FFFDF7"/>
        <rect x="224" y="1174" width="28" height="52" rx="12" fill="#81B29A"/>
        <path d="M770 1126 L844 1058 L918 1126 Z" fill="#B8A1D9"/>
        <rect x="788" y="1126" width="112" height="92" rx="10" fill="#FFFDF7"/>
        <circle cx="844" cy="1166" r="18" fill="#F2CC8F"/>
      </g>
      <!-- Foreground lush hill & cream path -->
      <path d="M-20 1380 C300 1250 740 1270 1100 1390 L1100 1920 L-20 1920 Z" fill="#81B29A"/>
      <path d="M340 1920 C400 1660 460 1520 540 1340 C580 1340 620 1346 650 1360 C620 1540 680 1720 760 1920 Z" fill="#F7E8D0"/>
      <!-- Safe bottom CTA zone marker -->
      <g data-slot="cta-safe-bottom" data-bounds="140,1520,800,280"></g>
      <!-- Center mascot anchor for animated Bobo (Paket 01) -->
      <g data-slot="bobo-welcome-slot" data-anchor="540,1290">
        <ellipse cx="540" cy="1340" rx="110" ry="22" fill="#3D322C" opacity="0.14" stroke="none"/>
      </g>
    </g>
  </svg>`;
}

/**
 * 2 Yaş Profili Seçim Kartı İllüstrasyonu (480×360 SVG): '3-4' veya '5-7'.
 * @param {'3-4' | '5-7'} ageMode
 * @param {{ uid?: string }} [options]
 */
export function renderAgeProfileCardSvg(ageMode = '3-4', { uid = 'agec' } = {}) {
  const isMini = ageMode === '3-4';
  const u = `${uid}_${isMini ? '34' : '57'}`;

  const content = isMini
    ? `
      <!-- Soft pastel meadow backdrop -->
      <rect x="12" y="12" width="456" height="336" rx="30" fill="#FFF8E8"/>
      <path d="M12 264 C140 228 340 232 468 264 L468 318 C468 336 452 348 436 348 L44 348 C26 348 12 336 12 318 Z" fill="#B5D8BE" stroke="none"/>
      <!-- 3 big friendly tactile paint blobs (3-4 age metaphor) -->
      <path d="M88 188 C66 154 114 134 134 166 C148 192 110 218 88 188 Z" fill="#E07A5F"/>
      <path d="M356 172 C338 140 384 124 402 154 C414 180 376 202 356 172 Z" fill="#6BA3BE"/>
      <path d="M342 264 C324 236 368 222 384 248 C394 270 360 288 342 264 Z" fill="#F2CC8F"/>
      <!-- Cozy smiling Bobo portrait -->
      <path d="M206 124 C188 74 212 62 228 104 M274 124 C292 74 268 62 252 104" fill="#E39B5A"/>
      <path d="M188 184 C188 118 292 118 292 184 C292 238 264 256 240 256 C216 256 188 238 188 184 Z" fill="#E39B5A"/>
      <path d="M214 198 C222 180 258 180 266 198 C266 222 214 222 214 198 Z" fill="#FFF4E0"/>
      <circle cx="220" cy="176" r="6" fill="#3D322C"/><circle cx="260" cy="176" r="6" fill="#3D322C"/>
      <path d="M230 206 Q240 216 250 206" fill="none"/>
      <!-- Giant happy daisy flower -->
      <path d="M126 284 L126 242" fill="none" stroke="#81B29A" stroke-width="6"/>
      <path d="M126 232 C108 202 144 202 126 232 C156 214 156 250 126 232 C144 262 108 262 126 232 C96 250 96 214 126 232 Z" fill="#FFFDF7"/>
      <circle cx="126" cy="232" r="10" fill="#F2CC8F"/>`
    : `
      <!-- Soft twilight-sky & storybook adventure backdrop -->
      <rect x="12" y="12" width="456" height="336" rx="30" fill="#EFF6FA"/>
      <path d="M12 264 C140 232 340 226 468 264 L468 318 C468 336 452 348 436 348 L44 348 C26 348 12 336 12 318 Z" fill="#9CC4D8" stroke="none"/>
      <!-- Open storybook & shooting star -->
      <path d="M62 246 C86 238 112 242 120 252 C128 242 154 238 178 246 L178 296 C154 288 128 292 120 302 C112 292 86 288 62 296 Z" fill="#FFFDF7"/>
      <path d="M120 252 L120 302" fill="none"/>
      <!-- Mini star rocket -->
      <path d="M364 114 C374 88 386 78 394 72 C402 78 414 88 424 114 C428 134 426 154 420 164 L368 164 C362 154 360 134 364 114 Z" fill="#E07A5F"/>
      <circle cx="394" cy="128" r="10" fill="#FFFDF7"/>
      <path d="M380 164 C378 180 388 188 394 194 C400 188 410 180 408 164 Z" fill="#F2CC8F"/>
      <!-- Explorer Bobo with scarf & magnifying glass -->
      <path d="M206 120 C188 70 212 58 228 100 M274 120 C292 70 268 58 252 100" fill="#E39B5A"/>
      <path d="M188 180 C188 114 292 114 292 180 C292 234 264 252 240 252 C216 252 188 234 188 180 Z" fill="#E39B5A"/>
      <path d="M214 194 C222 176 258 176 266 194 C266 218 214 218 214 194 Z" fill="#FFF4E0"/>
      <circle cx="220" cy="172" r="6" fill="#3D322C"/><circle cx="260" cy="172" r="6" fill="#3D322C"/>
      <path d="M230 202 Q240 212 250 202" fill="none"/>
      <path d="M202 244 C228 258 252 258 278 244 C278 262 262 272 240 272 C218 272 202 262 202 244 Z" fill="#81B29A"/>
      <!-- Magnifying glass & sparkle -->
      <circle cx="332" cy="242" r="24" fill="#FFFDF7" fill-opacity="0.8"/>
      <path d="M350 260 L374 284" fill="none" stroke-width="7"/>
      <path d="M98 118 Q104 96 110 118 Q132 124 110 130 Q104 152 98 130 Q76 124 98 118 Z" fill="#F2CC8F"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" role="img" aria-label="${isMini ? '3-4 Yaş Profil Kartı' : '5-7 Yaş Profil Kartı'}" data-age-mode="${ageMode}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      ${content}
    </g>
  </svg>`;
}

/**
 * 640×420 Ebeveyn Kapısı (Parent Gate) sakin kart çerçevesi SVG.
 * @param {{ uid?: string }} [options]
 */
export function renderParentGateFrameSvg({ uid = 'pgate' } = {}) {
  const u = `${uid}_frame`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" role="img" aria-label="Ebeveyn Kapısı Çerçevesi">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="14" y="14" width="612" height="392" rx="32" fill="#FFFDF7"/>
      <rect x="28" y="28" width="584" height="364" rx="24" fill="#81B29A" fill-opacity="0.14" stroke="#81B29A" stroke-width="2.6" stroke-dasharray="9 7"/>
      <!-- Clean central confirmation safe zone -->
      <rect data-slot="parent-gate-safe" x="116" y="72" width="408" height="276" rx="22" fill="#FFFDF7" stroke="#EADBC7" stroke-width="2.4"/>
      <!-- Friendly storybook brass key motif (top-left) -->
      <circle cx="68" cy="76" r="18" fill="#F2CC8F"/>
      <circle cx="68" cy="76" r="7" fill="#FFFDF7"/>
      <path d="M84 82 L106 104 M98 96 L108 88 M92 102 L100 94" fill="none" stroke-width="4"/>
      <!-- Sage olive leaves motif (bottom-right) -->
      <path d="M542 356 C540 326 572 314 594 330 C586 356 562 368 542 356 Z" fill="#81B29A"/>
      <path d="M554 352 C566 342 578 336 588 332" fill="none" stroke-width="2.4"/>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_ONBOARDING_PACK12 = {
    ONBOARDING_ASSETS_5,
    renderAppIcon1024Svg,
    renderSplashSceneSvg,
    renderAgeProfileCardSvg,
    renderParentGateFrameSvg,
  };
}
