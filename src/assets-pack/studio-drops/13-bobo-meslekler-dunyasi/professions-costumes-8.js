/**
 * Boya · Duy · Söyle — Studio Drop Paket 13: Bobo'nun Meslekler Dünyası (8 Meslek + 8 Alet)
 * Dosya: src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/professions-costumes-8.js
 *
 * Sanat İncili %100 uyumlu:
 * - Cinsiyet kalıplarından uzak, sıcak ve eğlenceli 8 tam meslek Bobo SVG'si (400×400)
 * - Her SVG'de Paket 14 Canlı Hareket Motoruyla uyumlu `data-rig` grupları (`head`, `ear-l`, `ear-r`, `eyes`, `tail`, `arm-l`, `arm-r`, `tool`, `body`)
 * - 8 bağımsız meslek aleti / rozeti (200×200 SVG)
 */

export const PROFESSIONS_8 = Object.freeze([
  {
    id: 'vet_doctor',
    trName: 'Veteriner Bobo',
    enName: 'Doctor Bobo',
    toolTr: 'Sihirli Stetoskop',
    toolEn: 'Magic Stethoscope',
    workshopId: 'cozy_clinic',
    phraseTr: 'Tık tık! Kalbin çok güzel atıyor!',
    phraseEn: 'Lub-dub! Your heart is happy!',
    accent: '#6BA3BE',
  },
  {
    id: 'chef_baker',
    trName: 'Pastacı Bobo',
    enName: 'Chef Bobo',
    toolTr: 'Çırpıcı ve Çilekli Kek',
    toolEn: 'Whisk & Berry Cake',
    workshopId: 'warm_bakery',
    phraseTr: 'Karıştır, karıştır! Kekimiz kabarıyor!',
    phraseEn: 'Mix, mix! The cake is rising!',
    accent: '#E07A5F',
  },
  {
    id: 'firefighter',
    trName: 'İtfaiyeci Bobo',
    enName: 'Firefighter Bobo',
    toolTr: 'Gökkuşağı Su Hortumu',
    toolEn: 'Rainbow Water Hose',
    workshopId: 'captain_deck',
    phraseTr: 'Fışşş! Gökkuşağı köpükleriyle yardıma geldim!',
    phraseEn: 'Whoosh! Rainbow bubbles to the rescue!',
    accent: '#E07A5F',
  },
  {
    id: 'astronaut',
    trName: 'Astronot Bobo',
    enName: 'Astronaut Bobo',
    toolTr: 'Yıldız Roket Çantası',
    toolEn: 'Star Rocket Pack',
    workshopId: 'star_station',
    phraseTr: '3, 2, 1… Yıldızların arasında süzülüyoruz!',
    phraseEn: '3, 2, 1… Floating among the stars!',
    accent: '#B8A1D9',
  },
  {
    id: 'gardener',
    trName: 'Bahçıvan Bobo',
    enName: 'Gardener Bobo',
    toolTr: 'Filizli Bahçe Küreği',
    toolEn: 'Sprout Trowel',
    workshopId: 'warm_bakery',
    phraseTr: 'Minik tohum, şarkı söyleyince kocaman açar!',
    phraseEn: 'Little seed, grow tall and bright!',
    accent: '#81B29A',
  },
  {
    id: 'captain',
    trName: 'Kaptan Bobo',
    enName: 'Captain Bobo',
    toolTr: 'Kâşif Dürbünü',
    toolEn: 'Explorer Spyglass',
    workshopId: 'captain_deck',
    phraseTr: 'Dürbünden bak! İleride neşeli yunuslar var!',
    phraseEn: 'Look ahead! Friendly dolphins are jumping!',
    accent: '#6BA3BE',
  },
  {
    id: 'musician',
    trName: 'Orkestra Şefi Bobo',
    enName: 'Conductor Bobo',
    toolTr: 'Sihirli Müzik Bageti',
    toolEn: 'Magic Baton',
    workshopId: 'cozy_clinic',
    phraseTr: 'Bir, iki, üç! Orman orkestrası başlasın!',
    phraseEn: 'One, two, three! Let the music play!',
    accent: '#F2CC8F',
  },
  {
    id: 'architect',
    trName: 'Mimar & Mucit Bobo',
    enName: 'Inventor Bobo',
    toolTr: 'Plan Rulosu & Bloklar',
    toolEn: 'Blueprints & Blocks',
    workshopId: 'star_station',
    phraseTr: 'Ölçelim, çizelim, en sağlam kuleyi kuralım!',
    phraseEn: 'Measure and build a tall, happy tower!',
    accent: '#F2CC8F',
  },
]);

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * Seçili mesleğe göre giyinmiş, tam rig'li (harekete hazır) Bobo SVG üretir (400×400).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string, animated?: boolean }} [options]
 */
export function renderProfessionBoboSvg(professionId = 'vet_doctor', { uid = 'pbobo', animated = true } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;

  let hat = '';
  let outfit = '';
  let handTool = '';

  switch (prof.id) {
    case 'vet_doctor':
      hat = `
        <path d="M148 118 C178 106 222 106 252 118" fill="none" stroke="#6BA3BE" stroke-width="7"/>
        <circle cx="200" cy="106" r="16" fill="#FFFDF7"/><circle cx="200" cy="106" r="7" fill="#6BA3BE"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L268 318 C226 330 174 330 132 318 Z" fill="#FFFDF7"/>
        <path d="M200 214 L200 322" fill="none" stroke-width="2.6"/>
        <path d="M170 212 C164 252 182 268 200 268 C218 268 236 252 230 212" fill="none" stroke="#6BA3BE" stroke-width="5"/>
        <circle cx="200" cy="276" r="10" fill="#F2CC8F"/>
        <path d="M226 266 C220 256 208 262 212 272 C216 280 226 286 226 286 C226 286 236 280 240 272 C244 262 232 256 226 266 Z" fill="#E07A5F" stroke-width="2.4"/>`;
      handTool = `
        <rect x="86" y="242" width="52" height="40" rx="10" fill="#FFFDF7"/>
        <path d="M102 242 C102 230 122 230 122 242" fill="none"/>
        <path d="M112 254 L112 272 M103 263 L121 263" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      break;

    case 'chef_baker':
      hat = `
        <path d="M152 114 C132 82 156 54 182 64 C192 44 214 44 222 64 C248 54 270 82 248 114 Z" fill="#FFFDF7"/>
        <rect x="156" y="106" width="88" height="18" rx="6" fill="#FFFDF7"/>
        <path d="M158 116 L242 116" fill="none" stroke="#E07A5F" stroke-width="3.5"/>`;
      outfit = `
        <path d="M156 222 C180 216 220 216 244 222 L256 318 C220 328 180 328 144 318 Z" fill="#FFFDF7"/>
        <path d="M156 250 L244 250" fill="none" stroke="#E07A5F" stroke-width="4"/>
        <path d="M180 268 L220 268 L216 296 L184 296 Z" fill="#F2CC8F" stroke-width="2.6"/>`;
      handTool = `
        <path d="M116 256 L92 204" fill="none" stroke="#8C5B3C" stroke-width="6"/>
        <path d="M84 184 C74 196 86 212 96 204 C106 196 98 176 84 184 Z" fill="none" stroke="#6BA3BE" stroke-width="3"/>
        <path d="M276 244 C276 226 308 226 308 244 L302 268 L282 268 Z" fill="#E89A84"/>
        <circle cx="292" cy="226" r="6" fill="#E07A5F"/>`;
      break;

    case 'firefighter':
      hat = `
        <path d="M138 122 C148 72 252 72 262 122 C226 130 174 130 138 122 Z" fill="#F2CC8F"/>
        <path d="M188 94 L212 94 L208 114 L192 114 Z" fill="#E07A5F"/>`;
      outfit = `
        <path d="M142 214 C174 206 226 206 258 214 L270 318 C226 330 174 330 130 318 Z" fill="#E07A5F"/>
        <rect x="138" y="256" width="124" height="14" rx="4" fill="#F2CC8F"/>
        <rect x="134" y="294" width="132" height="12" rx="4" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M124 252 C104 252 94 236 84 226" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <path d="M86 224 L68 212 L76 202 L94 214 Z" fill="#F2CC8F"/>
        <path d="M62 204 C44 192 42 176 58 176 M56 214 C36 210 34 198 48 192" fill="none" stroke="#6BA3BE" stroke-width="4"/>`;
      break;

    case 'astronaut':
      hat = `
        <circle cx="200" cy="154" r="68" fill="#6BA3BE" fill-opacity="0.22" stroke="#6BA3BE" stroke-width="4.5"/>
        <path d="M158 120 C168 104 186 98 202 98" fill="none" stroke="#FFFDF7" stroke-width="6" opacity="0.8"/>`;
      outfit = `
        <path d="M140 214 C174 206 226 206 260 214 L272 318 C226 330 174 330 128 318 Z" fill="#FFFDF7"/>
        <rect x="174" y="242" width="52" height="36" rx="8" fill="#B8A1D9"/>
        <circle cx="188" cy="260" r="5" fill="#F2CC8F"/><circle cx="212" cy="260" r="5" fill="#E07A5F"/>`;
      handTool = `
        <path d="M96 226 Q104 206 112 226 Q132 234 112 242 Q104 262 96 242 Q76 234 96 226 Z" fill="#F2CC8F"/>`;
      break;

    case 'gardener':
      hat = `
        <path d="M126 122 C164 110 236 110 274 122 C244 134 156 134 126 122 Z" fill="#F2CC8F"/>
        <path d="M156 118 C164 82 236 82 244 118 Z" fill="#F2CC8F"/>
        <path d="M158 112 L242 112" fill="none" stroke="#81B29A" stroke-width="6"/>
        <circle cx="232" cy="104" r="8" fill="#FFFDF7"/><circle cx="232" cy="104" r="3.5" fill="#E07A5F"/>`;
      outfit = `
        <path d="M150 220 L250 220 L262 320 C222 330 178 330 138 320 Z" fill="#81B29A"/>
        <path d="M164 208 L168 232 M236 208 L232 232" fill="none" stroke="#81B29A" stroke-width="8"/>
        <path d="M180 264 L220 264 L216 294 L184 294 Z" fill="#F2CC8F"/>
        <path d="M200 264 C194 248 206 244 200 264 C214 252 216 264 200 264 Z" fill="#6FA489"/>`;
      handTool = `
        <path d="M114 252 L92 226" fill="none" stroke="#B07A56" stroke-width="6"/>
        <path d="M92 226 L70 202 C62 214 68 230 82 234 Z" fill="#6BA3BE"/>`;
      break;

    case 'captain':
      hat = `
        <path d="M154 116 C160 80 240 80 246 116 Z" fill="#FFFDF7"/>
        <path d="M148 116 L252 116 L246 126 L154 126 Z" fill="#3D322C"/>
        <circle cx="200" cy="98" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M144 214 C174 206 226 206 256 214 L266 318 C224 330 176 330 134 318 Z" fill="#6BA3BE"/>
        <path d="M168 214 L200 250 L232 214 Z" fill="#FFFDF7"/>
        <path d="M186 236 L200 254 L214 236" fill="none" stroke="#E07A5F" stroke-width="5"/>`;
      handTool = `
        <path d="M126 246 L76 216 L84 202 L134 232 Z" fill="#F2CC8F"/>
        <circle cx="78" cy="208" r="8" fill="#6BA3BE"/>`;
      break;

    case 'musician':
      hat = `
        <path d="M174 96 L174 68 L224 60 L224 88" fill="none" stroke="#B8A1D9" stroke-width="4.5"/>
        <circle cx="168" cy="98" r="7" fill="#B8A1D9"/><circle cx="218" cy="90" r="7" fill="#F2CC8F"/>`;
      outfit = `
        <path d="M146 214 C174 206 226 206 254 214 L264 318 C222 330 178 330 136 318 Z" fill="#B8A1D9"/>
        <path d="M180 218 L200 230 L220 218 L220 238 L200 228 L180 238 Z" fill="#E07A5F"/>
        <circle cx="200" cy="228" r="5" fill="#F2CC8F"/>`;
      handTool = `
        <path d="M126 248 L72 192" fill="none" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M68 184 Q72 170 76 184 Q90 188 76 192 Q72 206 68 192 Q54 188 68 184 Z" fill="#F2CC8F"/>`;
      break;

    case 'architect':
    default:
      hat = `
        <rect x="160" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <rect x="208" y="96" width="32" height="22" rx="10" fill="#A9D3E6"/>
        <path d="M192 106 L208 106 M148 112 L160 108 M240 108 L252 112" fill="none" stroke="#3D322C" stroke-width="4"/>`;
      outfit = `
        <path d="M148 214 C174 206 226 206 252 214 L264 318 C222 330 178 330 136 318 Z" fill="#F2CC8F"/>
        <rect x="162" y="266" width="76" height="32" rx="8" fill="#E07A5F"/>
        <path d="M180 266 L180 298 M220 266 L220 298" fill="none" stroke-width="2.6"/>`;
      handTool = `
        <path d="M84 224 L128 210 L134 234 L90 248 Z" fill="#6BA3BE"/>
        <ellipse cx="87" cy="236" rx="6" ry="12" fill="#FFFDF7"/>`;
      break;
  }

  const animCss = animated
    ? `<style>
      .${u}_bob { animation: ${u}_idle 3.4s ease-in-out infinite; transform-origin: 200px 350px; }
      .${u}_tail { animation: ${u}_wag 2.2s ease-in-out infinite; transform-origin: 256px 294px; }
      .${u}_tool { animation: ${u}_wave 2.6s ease-in-out infinite; transform-origin: 136px 248px; }
      @keyframes ${u}_idle { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-4px) scaleY(1.015); } }
      @keyframes ${u}_wag { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(9deg); } }
      @keyframes ${u}_wave { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(8deg); } }
      @media (prefers-reduced-motion: reduce) { .${u}_bob, .${u}_tail, .${u}_tool { animation: none; } }
    </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${prof.trName}" data-profession-id="${prof.id}" data-rigged="true">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E7A262"/>
        <stop offset="100%" stop-color="#C97A3D"/>
      </linearGradient>
    </defs>
    ${animCss}
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
      <!-- Ground shadow -->
      <ellipse cx="200" cy="354" rx="76" ry="14" fill="#3D322C" opacity="0.12" stroke="none"/>
      <g data-rig="body" class="${u}_bob">
        <!-- Wagging kangaroo tail -->
        <g data-rig="tail" class="${u}_tail">
          <path d="M254 292 C298 294 334 274 342 246 C348 278 318 320 256 318 Z" fill="url(#${u}_fur)"/>
        </g>
        <!-- Feet -->
        <path d="M150 326 C142 348 164 358 184 352 C192 346 188 330 182 324 Z" fill="url(#${u}_fur)"/>
        <path d="M250 326 C258 348 236 358 216 352 C208 346 212 330 218 324 Z" fill="url(#${u}_fur)"/>
        <!-- Body + profession outfit -->
        <path d="M142 216 C132 254 134 304 150 328 C180 338 220 338 250 328 C266 304 268 254 258 216 Z" fill="url(#${u}_fur)"/>
        <g data-slot="outfit" data-anchor="200,255">${outfit}</g>
        <!-- Arms & profession tool -->
        <g data-rig="arm-l" class="${u}_tool">
          <path d="M146 232 C122 238 112 256 126 268 C138 272 152 260 156 246" fill="url(#${u}_fur)"/>
          <g data-rig="tool" data-slot="hand" data-anchor="136,246">${handTool}</g>
        </g>
        <g data-rig="arm-r">
          <path d="M254 232 C278 238 286 258 272 268 C260 272 248 260 244 246" fill="url(#${u}_fur)"/>
        </g>
        <!-- Head, ears & eyes -->
        <g data-rig="head" style="transform-origin: 200px 206px;">
          <g data-rig="ear-l" style="transform-origin: 168px 124px;">
            <path d="M162 128 C142 74 166 56 186 106 Z" fill="url(#${u}_fur)"/>
            <path d="M166 122 C154 88 168 78 180 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <g data-rig="ear-r" style="transform-origin: 232px 124px;">
            <path d="M238 128 C258 74 234 56 214 106 Z" fill="url(#${u}_fur)"/>
            <path d="M234 122 C246 88 232 78 220 108 Z" fill="#FFF4E0" stroke-width="2.4"/>
          </g>
          <path d="M144 160 C144 108 256 108 256 160 C256 202 230 218 200 218 C170 218 144 202 144 160 Z" fill="url(#${u}_fur)"/>
          <path d="M172 176 C180 158 220 158 228 176 C230 198 214 208 200 208 C186 208 170 198 172 176 Z" fill="#FFF4E0" stroke-width="2.6"/>
          <g data-rig="eyes">
            <circle cx="176" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="173" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
            <circle cx="224" cy="156" r="9" fill="#4A3528" stroke="none"/>
            <circle cx="221" cy="152" r="3" fill="#FFFDF7" stroke="none"/>
          </g>
          <ellipse cx="160" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <ellipse cx="240" cy="176" rx="10" ry="6" fill="#EE9A82" opacity="0.45" stroke="none"/>
          <path d="M194 172 C198 168 202 168 206 172 C204 178 196 178 194 172 Z" fill="#3D322C" stroke="none"/>
          <path d="M188 188 Q200 200 212 188" fill="none" stroke-width="3.2"/>
          <g data-slot="head" data-anchor="200,118">${hat}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * 8 Meslek Aleti / Etkileşim Rozeti SVG (200×200).
 * @param {'vet_doctor'|'chef_baker'|'firefighter'|'astronaut'|'gardener'|'captain'|'musician'|'architect'} professionId
 * @param {{ uid?: string }} [options]
 */
export function renderProfessionToolSvg(professionId = 'vet_doctor', { uid = 'ptool' } = {}) {
  const prof = PROFESSIONS_8.find((p) => p.id === professionId) || PROFESSIONS_8[0];
  const u = `${uid}_${prof.id}`;
  let art = '';

  switch (prof.id) {
    case 'vet_doctor':
      art = `
        <path d="M68 62 C64 114 92 132 114 128 C134 124 142 98 136 62" fill="none" stroke="#6BA3BE" stroke-width="8"/>
        <circle cx="68" cy="58" r="8" fill="#3D322C"/><circle cx="136" cy="58" r="8" fill="#3D322C"/>
        <path d="M104 128 C104 150 124 154 134 144" fill="none" stroke="#6BA3BE" stroke-width="6"/>
        <circle cx="140" cy="138" r="16" fill="#F2CC8F"/>`;
      break;
    case 'chef_baker':
      art = `
        <path d="M56 126 C56 96 144 96 144 126 L136 154 L64 154 Z" fill="#E89A84"/>
        <path d="M52 122 C64 102 82 114 100 102 C118 114 136 102 148 122 C136 134 64 134 52 122 Z" fill="#FFFDF7"/>
        <circle cx="100" cy="86" r="14" fill="#E07A5F"/>
        <path d="M100 72 C104 62 114 64 110 74" fill="#81B29A"/>`;
      break;
    case 'firefighter':
      art = `
        <path d="M52 144 C78 138 96 116 108 98" fill="none" stroke="#E07A5F" stroke-width="12"/>
        <path d="M98 92 L124 72 L134 86 L108 106 Z" fill="#F2CC8F"/>
        <path d="M132 68 C148 56 164 60 156 76 M140 82 C158 78 168 88 154 96" fill="none" stroke="#6BA3BE" stroke-width="5"/>`;
      break;
    case 'astronaut':
      art = `
        <path d="M78 130 C76 148 88 158 100 164 C112 158 124 148 122 130 Z" fill="#F2CC8F"/>
        <path d="M74 88 C82 58 92 48 100 42 C108 48 118 58 126 88 C132 108 130 124 122 134 L78 134 C70 124 68 108 74 88 Z" fill="#B8A1D9"/>
        <circle cx="100" cy="96" r="14" fill="#FFFDF7"/>`;
      break;
    case 'gardener':
      art = `
        <path d="M68 148 L104 112" fill="none" stroke="#B07A56" stroke-width="10"/>
        <path d="M104 112 L144 62 C154 84 142 114 116 122 Z" fill="#81B29A"/>
        <path d="M126 134 C122 114 142 106 152 120 C144 134 134 138 126 134 Z" fill="#81B29A"/>`;
      break;
    case 'captain':
      art = `
        <path d="M56 124 L132 76 L146 98 L70 146 Z" fill="#F2CC8F"/>
        <circle cx="140" cy="86" r="14" fill="#6BA3BE"/>
        <path d="M88 104 L102 126 M112 88 L126 110" fill="none" stroke-width="3.6"/>`;
      break;
    case 'musician':
      art = `
        <path d="M56 146 L138 64" fill="none" stroke="#3D322C" stroke-width="6"/>
        <path d="M140 52 Q146 36 152 52 Q168 58 152 64 Q146 80 140 64 Q124 58 140 52 Z" fill="#F2CC8F"/>
        <circle cx="82" cy="82" r="10" fill="#B8A1D9"/>
        <path d="M90 80 L90 50 L114 44" fill="none" stroke="#B8A1D9" stroke-width="5"/>`;
      break;
    case 'architect':
    default:
      art = `
        <rect x="52" y="106" width="44" height="44" rx="8" fill="#E07A5F"/>
        <rect x="104" y="106" width="44" height="44" rx="8" fill="#6BA3BE"/>
        <path d="M76 106 L100 62 L124 106 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${prof.toolTr}" data-tool-id="${prof.id}">
    <defs>${paperFilter(u)}</defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="100" cy="100" r="84" fill="#FFFDF7"/>
      <circle cx="100" cy="100" r="74" fill="${prof.accent}" fill-opacity="0.16" stroke="${prof.accent}" stroke-width="2.4" stroke-dasharray="7 6"/>
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSIONS_PACK13 = {
    PROFESSIONS_8,
    renderProfessionBoboSvg,
    renderProfessionToolSvg,
  };
}
