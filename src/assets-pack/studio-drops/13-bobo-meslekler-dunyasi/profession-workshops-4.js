/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: 4 Etkileşimli Meslek Atölyesi Sahnesi (16:9)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/profession-workshops-4.js
 *
 * 1280×720 resimli kitap atölye sahneleri (`bobo-slot`, `friend-slot` ve dokunulabilir neşeli hotspot'lar).
 */

export const WORKSHOPS_4 = Object.freeze([
  {
    id: 'cozy_clinic',
    trName: 'Sevimli Hayvan Kliniği',
    enName: 'Cozy Animal Clinic',
    hotspots: [
      { id: 'bandage_jar', xPct: 22, yPct: 48, wordEn: 'bandage', wordTr: 'yara bandı', funTr: 'Yıldızlı yara bandı pırıldadı!' },
      { id: 'happy_scale', xPct: 78, yPct: 74, wordEn: 'heart', wordTr: 'kalp', funTr: 'Klinik terazisi neşeyle zıpladı!' },
    ],
  },
  {
    id: 'warm_bakery',
    trName: 'Sıcak Masal Fırını',
    enName: 'Warm Storybook Bakery',
    hotspots: [
      { id: 'magic_oven', xPct: 24, yPct: 58, wordEn: 'cake', wordTr: 'pasta', funTr: 'Fırından mis gibi çilek kokusu çıktı!' },
      { id: 'berry_jars', xPct: 80, yPct: 38, wordEn: 'berry', wordTr: 'çilek', funTr: 'Kavanozdaki çilekler kıkırdadı!' },
    ],
  },
  {
    id: 'star_station',
    trName: 'Yıldızlı Uzay İstasyonu',
    enName: 'Starlight Space Station',
    hotspots: [
      { id: 'cheese_moon', xPct: 50, yPct: 32, wordEn: 'moon', wordTr: 'ay', funTr: 'Peynir Ay göz kırptı!' },
      { id: 'control_buttons', xPct: 20, yPct: 72, wordEn: 'rocket', wordTr: 'roket', funTr: 'Bip bop! Yıldız ışıkları dans etti!' },
    ],
  },
  {
    id: 'captain_deck',
    trName: 'Kaptan Köprüsü & Gökkuşağı Denizi',
    enName: 'Captain Deck & Rainbow Sea',
    hotspots: [
      { id: 'ship_wheel', xPct: 26, yPct: 72, wordEn: 'ship', wordTr: 'gemi', funTr: 'Dümen döndü, dalgalar şarkı söyledi!' },
      { id: 'happy_dolphin', xPct: 76, yPct: 48, wordEn: 'dolphin', wordTr: 'yunus', funTr: 'Neşeli yunus gökkuşağına sıçradı!' },
    ],
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 4 adet 16:9 (1280×720) Meslek Atölyesi sahnesinden birini üretir.
 * @param {'cozy_clinic'|'warm_bakery'|'star_station'|'captain_deck'} workshopId
 * @param {{ uid?: string }} [options]
 */
export function renderWorkshopSceneSvg(workshopId = 'cozy_clinic', { uid = 'wrk' } = {}) {
  const ws = WORKSHOPS_4.find((w) => w.id === workshopId) || WORKSHOPS_4[0];
  const u = `${uid}_${ws.id}`;
  let scene = '';

  if (ws.id === 'cozy_clinic') {
    scene = `
      <rect width="1280" height="720" fill="#F4F8F6" stroke="none"/>
      <rect x="0" y="510" width="1280" height="210" fill="#E8DAC6" stroke="none"/>
      <path d="M0 510 L1280 510" fill="none"/>
      <!-- Sunny arched window -->
      <path d="M480 420 L480 180 C480 100 800 100 800 180 L800 420 Z" fill="#BFE2EE"/>
      <path d="M480 280 L800 280 M640 120 L640 420" fill="none" stroke-width="5"/>
      <!-- Rainbow shelves with bandage jars -->
      <rect x="110" y="210" width="260" height="24" rx="10" fill="#F2CC8F"/>
      <rect x="144" y="140" width="54" height="70" rx="14" fill="#FFFDF7"/>
      <path d="M171 162 L171 188 M158 175 L184 175" fill="none" stroke="#E07A5F" stroke-width="6"/>
      <rect x="236" y="150" width="58" height="60" rx="14" fill="#E89A84"/>
      <!-- Cozy pastel checkup table -->
      <rect x="850" y="420" width="320" height="44" rx="16" fill="#81B29A"/>
      <rect x="886" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <rect x="1110" y="464" width="24" height="146" rx="8" fill="#B07A56"/>
      <path d="M900 420 C900 390 1120 390 1120 420 Z" fill="#FFFDF7"/>`;
  } else if (ws.id === 'warm_bakery') {
    scene = `
      <rect width="1280" height="720" fill="#FFF6E6" stroke="none"/>
      <rect x="0" y="516" width="1280" height="204" fill="#E5CEAF" stroke="none"/>
      <path d="M0 516 L1280 516" fill="none"/>
      <!-- Warm arched storybook oven -->
      <path d="M110 546 L110 296 C110 190 410 190 410 296 L410 546 Z" fill="#E07A5F"/>
      <path d="M176 476 L176 346 C176 286 344 286 344 346 L344 476 Z" fill="#F2CC8F"/>
      <path d="M210 476 C210 426 310 426 310 476 Z" fill="#FFFDF7"/>
      <!-- Pastel bunting flags -->
      <path d="M440 120 C680 184 940 184 1180 110" fill="none" stroke-width="3.6"/>
      <path d="M510 140 L544 190 L578 148 Z" fill="#E07A5F"/>
      <path d="M640 158 L674 208 L708 160 Z" fill="#81B29A"/>
      <path d="M770 160 L804 210 L838 156 Z" fill="#F2CC8F"/>
      <path d="M900 150 L934 200 L968 144 Z" fill="#B8A1D9"/>
      <!-- Bakery wooden island & berry jars -->
      <rect x="860" y="260" width="300" height="22" rx="10" fill="#D4A362"/>
      <circle cx="930" cy="232" r="28" fill="#E07A5F"/>
      <circle cx="1010" cy="232" r="28" fill="#81B29A"/>
      <circle cx="1090" cy="232" r="28" fill="#F2CC8F"/>
      <rect x="840" y="454" width="340" height="166" rx="18" fill="#FFFDF7"/>`;
  } else if (ws.id === 'star_station') {
    scene = `
      <rect width="1280" height="720" fill="#5D517A" stroke="none"/>
      <rect x="0" y="530" width="1280" height="190" fill="#9C87C2" stroke="none"/>
      <path d="M0 530 L1280 530" fill="none"/>
      <!-- Giant panoramic space dome window -->
      <circle cx="640" cy="290" r="228" fill="#3D3659" stroke="#F2CC8F" stroke-width="14"/>
      <!-- Smiling cheese moon & ringed pastel planet -->
      <circle cx="590" cy="226" r="68" fill="#F2CC8F"/>
      <circle cx="566" cy="206" r="14" fill="#E3B46C" stroke="none"/>
      <circle cx="622" cy="242" r="10" fill="#E3B46C" stroke="none"/>
      <circle cx="754" cy="316" r="42" fill="#E07A5F"/>
      <ellipse cx="754" cy="316" rx="78" ry="18" fill="none" stroke="#81B29A" stroke-width="8"/>
      <!-- Control console with playful glowing buttons -->
      <path d="M80 620 L130 468 L370 468 L410 620 Z" fill="#EAE2F5"/>
      <circle cx="182" cy="524" r="20" fill="#E07A5F"/>
      <circle cx="248" cy="524" r="20" fill="#F2CC8F"/>
      <circle cx="314" cy="524" r="20" fill="#81B29A"/>
      <!-- Stars inside dome -->
      <path d="M476 234 Q482 218 488 234 Q504 240 488 246 Q482 262 476 246 Q460 240 476 234 Z" fill="#FFF4C8" stroke="none"/>`;
  } else {
    scene = `
      <linearGradient id="${u}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7EB8D4"/><stop offset="100%" stop-color="#FFF7E6"/>
      </linearGradient>
      <rect width="1280" height="720" fill="url(#${u}_sky)" stroke="none"/>
      <!-- Rainbow over calm ocean -->
      <path d="M420 420 C520 140 1040 140 1160 420" fill="none" stroke="#E07A5F" stroke-width="20" opacity="0.72"/>
      <path d="M452 420 C544 182 1016 182 1128 420" fill="none" stroke="#F2CC8F" stroke-width="18" opacity="0.78"/>
      <path d="M484 420 C568 222 992 222 1096 420" fill="none" stroke="#81B29A" stroke-width="16" opacity="0.78"/>
      <!-- Rolling sea waves -->
      <path d="M0 400 C180 374 360 428 560 400 C760 374 980 428 1280 392 L1280 720 L0 720 Z" fill="#6BA3BE"/>
      <!-- Friendly jumping dolphin -->
      <path d="M900 398 C918 320 1010 318 1036 392 C1000 380 946 382 900 398 Z" fill="#9BC9DE"/>
      <circle cx="998" cy="356" r="4.5" fill="#3D322C"/>
      <!-- Warm wooden ship deck & captain wheel -->
      <path d="M0 510 C320 472 960 472 1280 510 L1280 720 L0 720 Z" fill="#D9A874"/>
      <circle cx="320" cy="520" r="88" fill="none" stroke="#8C5B3C" stroke-width="14"/>
      <circle cx="320" cy="520" r="24" fill="#F2CC8F"/>
      <path d="M320 412 L320 628 M212 520 L428 520 M244 444 L396 596 M396 444 L244 596" fill="none" stroke="#8C5B3C" stroke-width="8"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Meslek Atölyesi: ${ws.trName}" data-workshop-id="${ws.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      ${scene}
      <!-- Bobo & Friend live stage slots -->
      <g data-slot="bobo-slot" data-anchor="480,580"><ellipse cx="480" cy="602" rx="92" ry="16" fill="#3D322C" opacity="0.12" stroke="none"/></g>
      <g data-slot="friend-slot" data-anchor="780,580"><ellipse cx="780" cy="602" rx="78" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/></g>
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WORKSHOPS_PACK13 = {
    WORKSHOPS_4,
    renderWorkshopSceneSvg,
  };
}
