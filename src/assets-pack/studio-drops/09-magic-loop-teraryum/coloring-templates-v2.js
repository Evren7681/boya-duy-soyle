/**
 * Boya · Duy · Söyle — Studio Drop Paket 09: 12 Organik Boyama Şablonu (Magic Loop 2.0)
 * Dosya: src/assets-pack/studio-drops/09-magic-loop-teraryum/coloring-templates-v2.js
 *
 * Sanat İncili %100 uyumlu:
 * - viewBox="0 0 400 400", kalın ve dostça #3D322C round-cap organik bezier konturlar
 * - 3–4 yaş (6 adet, 4–5 büyük kolay boyama bölgesi) + 5–7 yaş (6 adet, 6–7 detaylı bölge)
 * - Her şablon Teraryum'da canlanmak üzere `animType` (fly|float|hop|sway|swim) ve `data-pivot` grubu taşır
 * - `pickBoboColorDiceRoll()` ile tek dokunuşlu "Bobo Renk Önersin" zarı
 */

export const BOBO_DICE_PALETTE = Object.freeze([
  { hex: '#E07A5F', nameTr: 'Mercan', nameEn: 'coral', brush: 'crayon' },
  { hex: '#81B29A', nameTr: 'Adaçayı Yeşili', nameEn: 'sage green', brush: 'watercolor' },
  { hex: '#6BA3BE', nameTr: 'Gök Mavisi', nameEn: 'sky blue', brush: 'sparkle' },
  { hex: '#F2CC8F', nameTr: 'Bal Sarısı', nameEn: 'honey yellow', brush: 'polka' },
  { hex: '#B8A1D9', nameTr: 'Lavanta', nameEn: 'lavender', brush: 'rainbow' },
  { hex: '#E89A84', nameTr: 'Şeftali', nameEn: 'peach', brush: 'watercolor' },
]);

export const COLORING_TEMPLATES_V2_12 = Object.freeze([
  {
    id: 'elephant_balloon',
    trName: 'Balonlu Fil',
    enName: 'Balloon Elephant',
    ageMode: '3-4',
    animType: 'hop',
    pivotName: 'ear_flap',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'ear', labelTr: 'Kulak', labelEn: 'ear', defaultFill: '#FFFDF7' },
      { id: 'blanket', labelTr: 'Sırt Örtüsü', labelEn: 'blanket', defaultFill: '#FFFDF7' },
      { id: 'balloon', labelTr: 'Balon', labelEn: 'balloon', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'flying_whale',
    trName: 'Uçan Bulut Balinası',
    enName: 'Cloud Whale',
    ageMode: '3-4',
    animType: 'float',
    pivotName: 'tail_swish',
    regions: [
      { id: 'body', labelTr: 'Balina Sırtı', labelEn: 'whale back', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'tail', labelTr: 'Kuyruk', labelEn: 'tail', defaultFill: '#FFFDF7' },
      { id: 'cloud', labelTr: 'Bulut', labelEn: 'cloud', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'garden_butterfly',
    trName: 'Bahçe Kelebeği',
    enName: 'Garden Butterfly',
    ageMode: '3-4',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'wing_top', labelTr: 'Üst Kanatlar', labelEn: 'top wings', defaultFill: '#FFFDF7' },
      { id: 'wing_bot', labelTr: 'Alt Kanatlar', labelEn: 'bottom wings', defaultFill: '#FFFDF7' },
      { id: 'spots', labelTr: 'Benekler', labelEn: 'spots', defaultFill: '#FFFDF7' },
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'star_rocket',
    trName: 'Yıldız Roketi',
    enName: 'Star Rocket',
    ageMode: '3-4',
    animType: 'fly',
    pivotName: 'flame_glow',
    regions: [
      { id: 'hull', labelTr: 'Gövde', labelEn: 'hull', defaultFill: '#FFFDF7' },
      { id: 'nose', labelTr: 'Burun', labelEn: 'nose cone', defaultFill: '#FFFDF7' },
      { id: 'fins', labelTr: 'Kanatçıklar', labelEn: 'fins', defaultFill: '#FFFDF7' },
      { id: 'window', labelTr: 'Pencere', labelEn: 'window', defaultFill: '#FFFDF7' },
      { id: 'flame', labelTr: 'Yıldız Alevi', labelEn: 'star flame', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'happy_turtle',
    trName: 'Neşeli Kaplumbağa',
    enName: 'Happy Turtle',
    ageMode: '3-4',
    animType: 'swim',
    pivotName: 'flipper_paddle',
    regions: [
      { id: 'shell', labelTr: 'Kabuk', labelEn: 'shell', defaultFill: '#FFFDF7' },
      { id: 'patch', labelTr: 'Kabuk Deseni', labelEn: 'shell patch', defaultFill: '#FFFDF7' },
      { id: 'head', labelTr: 'Baş ve Ayaklar', labelEn: 'head and feet', defaultFill: '#FFFDF7' },
      { id: 'flower', labelTr: 'Çiçek', labelEn: 'flower', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'flower_house',
    trName: 'Çiçek Evi',
    enName: 'Flower House',
    ageMode: '3-4',
    animType: 'sway',
    pivotName: 'petal_sway',
    regions: [
      { id: 'roof', labelTr: 'Çiçek Çatı', labelEn: 'flower roof', defaultFill: '#FFFDF7' },
      { id: 'wall', labelTr: 'Duvar', labelEn: 'wall', defaultFill: '#FFFDF7' },
      { id: 'door', labelTr: 'Kapı', labelEn: 'door', defaultFill: '#FFFDF7' },
      { id: 'leaves', labelTr: 'Yapraklar', labelEn: 'leaves', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'rainbow_owl',
    trName: 'Gökkuşağı Baykuşu',
    enName: 'Rainbow Owl',
    ageMode: '5-7',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın Tüyleri', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'wing_l', labelTr: 'Sol Kanat', labelEn: 'left wing', defaultFill: '#FFFDF7' },
      { id: 'wing_r', labelTr: 'Sağ Kanat', labelEn: 'right wing', defaultFill: '#FFFDF7' },
      { id: 'scarf', labelTr: 'Fular', labelEn: 'scarf', defaultFill: '#FFFDF7' },
      { id: 'branch', labelTr: 'Dal', labelEn: 'branch', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'submarine_explorer',
    trName: 'Kâşif Denizaltı',
    enName: 'Explorer Submarine',
    ageMode: '5-7',
    animType: 'swim',
    pivotName: 'prop_spin',
    regions: [
      { id: 'hull', labelTr: 'Gövde', labelEn: 'hull', defaultFill: '#FFFDF7' },
      { id: 'stripe', labelTr: 'Şerit', labelEn: 'stripe', defaultFill: '#FFFDF7' },
      { id: 'tower', labelTr: 'Kule', labelEn: 'tower', defaultFill: '#FFFDF7' },
      { id: 'windows', labelTr: 'Lombozlar', labelEn: 'portholes', defaultFill: '#FFFDF7' },
      { id: 'propeller', labelTr: 'Pervane', labelEn: 'propeller', defaultFill: '#FFFDF7' },
      { id: 'periscope', labelTr: 'Periskop', labelEn: 'periscope', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'meadow_fox',
    trName: 'Çayır Tilkisi',
    enName: 'Meadow Fox',
    ageMode: '5-7',
    animType: 'hop',
    pivotName: 'tail_swish',
    regions: [
      { id: 'head', labelTr: 'Baş', labelEn: 'head', defaultFill: '#FFFDF7' },
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'tail', labelTr: 'Kuyruk', labelEn: 'tail', defaultFill: '#FFFDF7' },
      { id: 'tail_tip', labelTr: 'Kuyruk Ucu', labelEn: 'tail tip', defaultFill: '#FFFDF7' },
      { id: 'scarf', labelTr: 'Atkı', labelEn: 'scarf', defaultFill: '#FFFDF7' },
      { id: 'clover', labelTr: 'Yonca', labelEn: 'clover', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'hot_air_balloon',
    trName: 'Masal Balonu',
    enName: 'Storybook Balloon',
    ageMode: '5-7',
    animType: 'float',
    pivotName: 'basket_sway',
    regions: [
      { id: 'band_top', labelTr: 'Üst Kubbe', labelEn: 'top dome', defaultFill: '#FFFDF7' },
      { id: 'band_mid', labelTr: 'Orta Kuşak', labelEn: 'middle band', defaultFill: '#FFFDF7' },
      { id: 'band_bot', labelTr: 'Alt Kuşak', labelEn: 'bottom band', defaultFill: '#FFFDF7' },
      { id: 'stars', labelTr: 'Yıldızlar', labelEn: 'stars', defaultFill: '#FFFDF7' },
      { id: 'basket', labelTr: 'Sepet', labelEn: 'basket', defaultFill: '#FFFDF7' },
      { id: 'flags', labelTr: 'Flama', labelEn: 'pennants', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'friendly_dragon',
    trName: 'Sıcak Ejderha',
    enName: 'Friendly Dragon',
    ageMode: '5-7',
    animType: 'fly',
    pivotName: 'wing_flutter',
    regions: [
      { id: 'body', labelTr: 'Gövde', labelEn: 'body', defaultFill: '#FFFDF7' },
      { id: 'belly', labelTr: 'Karın', labelEn: 'belly', defaultFill: '#FFFDF7' },
      { id: 'wings', labelTr: 'Kanatlar', labelEn: 'wings', defaultFill: '#FFFDF7' },
      { id: 'crest', labelTr: 'Sırt Tepeleri', labelEn: 'crest', defaultFill: '#FFFDF7' },
      { id: 'tail_heart', labelTr: 'Kuyruk Kalbi', labelEn: 'tail heart', defaultFill: '#FFFDF7' },
      { id: 'star_puff', labelTr: 'Yıldız Nefesi', labelEn: 'star puff', defaultFill: '#FFFDF7' },
    ],
  },
  {
    id: 'mushroom_cottage',
    trName: 'Mantar Kulübesi',
    enName: 'Mushroom Cottage',
    ageMode: '5-7',
    animType: 'sway',
    pivotName: 'chimney_puff',
    regions: [
      { id: 'cap', labelTr: 'Mantar Şapkası', labelEn: 'mushroom cap', defaultFill: '#FFFDF7' },
      { id: 'spots', labelTr: 'Şapka Benekleri', labelEn: 'cap spots', defaultFill: '#FFFDF7' },
      { id: 'stem', labelTr: 'Kulübe Duvarı', labelEn: 'cottage wall', defaultFill: '#FFFDF7' },
      { id: 'door', labelTr: 'Ahşap Kapı', labelEn: 'wooden door', defaultFill: '#FFFDF7' },
      { id: 'window', labelTr: 'Pencere', labelEn: 'window', defaultFill: '#FFFDF7' },
      { id: 'grass', labelTr: 'Çimen ve Çiçek', labelEn: 'grass', defaultFill: '#FFFDF7' },
    ],
  },
]);

/**
 * Bobo Renk Önersin Sihirli Zarı: rastgele uyumlu renk + fırça çifti döndürür.
 * @param {number} [seed]
 */
export function pickBoboColorDiceRoll(seed) {
  const idx =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % BOBO_DICE_PALETTE.length
      : Math.floor(Math.random() * BOBO_DICE_PALETTE.length);
  const pick = BOBO_DICE_PALETTE[idx];
  return {
    ...pick,
    cueTr: `Bobo öneriyor: ${pick.nameTr}!`,
    cueEn: `Let us try ${pick.nameEn}!`,
  };
}

function getFill(fills, regionId, fallback = '#FFFDF7') {
  const val = fills?.[regionId];
  if (!val) return fallback;
  return typeof val === 'string' ? val : val.hex || fallback;
}

/**
 * 12 organik boyama şablonundan birini 400×400 SVG olarak üretir.
 * @param {string} templateId
 * @param {{ fills?: Record<string, string | { hex: string }>, uid?: string }} [options]
 */
export function renderColoringTemplateV2Svg(templateId, { fills = {}, uid = 'tpl2' } = {}) {
  const tpl = COLORING_TEMPLATES_V2_12.find((t) => t.id === templateId) || COLORING_TEMPLATES_V2_12[0];
  const u = `${uid}_${tpl.id}`;
  const f = (r) => getFill(fills, r, '#FFFDF7');

  let art = '';
  switch (tpl.id) {
    case 'elephant_balloon':
      art = `
        <path d="M274 202 C286 164 294 142 288 122" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
        <path data-region="balloon" d="M286 42 C250 42 234 72 246 102 C256 120 278 126 288 126 C298 126 320 118 328 96 C338 68 318 42 286 42 Z" fill="${f('balloon')}"/>
        <path data-region="body" d="M108 262 C92 216 116 162 174 156 C228 152 268 186 276 232 C288 224 304 206 312 192 C324 206 314 238 286 254 C272 262 264 264 264 282 L264 334 C264 344 234 344 232 334 L228 296 C204 300 176 300 156 296 L152 334 C150 344 120 344 118 334 L116 286 C100 282 94 274 108 262 Z" fill="${f('body')}"/>
        <path data-region="blanket" d="M150 170 C178 164 214 168 232 186 C228 224 198 242 152 236 C144 214 142 190 150 170 Z" fill="${f('blanket')}"/>
        <g data-pivot="ear_flap" style="transform-origin: 212px 214px;">
          <path data-region="ear" d="M206 172 C176 168 164 210 178 244 C190 270 226 266 236 236 C244 208 232 176 206 172 Z" fill="${f('ear')}"/>
        </g>
        <circle cx="252" cy="204" r="5" fill="#3D322C"/>
        <path d="M266 226 Q278 234 288 222" fill="none" stroke="#3D322C" stroke-width="3.6"/>`;
      break;

    case 'flying_whale':
      art = `
        <path data-region="cloud" d="M62 308 C54 282 82 264 112 272 C132 248 180 250 198 276 C228 272 248 298 234 322 C220 338 82 340 62 308 Z" fill="${f('cloud')}"/>
        <g data-pivot="tail_swish" style="transform-origin: 294px 206px;">
          <path data-region="tail" d="M286 196 C318 184 344 152 358 142 C364 166 352 192 328 206 C352 218 364 242 350 262 C332 248 310 226 286 218 Z" fill="${f('tail')}"/>
        </g>
        <path data-region="body" d="M72 212 C74 134 144 96 220 110 C268 118 296 154 298 206 C272 238 222 252 162 252 C110 252 70 242 72 212 Z" fill="${f('body')}"/>
        <path data-region="belly" d="M84 226 C128 214 196 214 248 228 C222 248 178 256 134 252 C104 248 88 238 84 226 Z" fill="${f('belly')}"/>
        <circle cx="122" cy="184" r="5.5" fill="#3D322C"/>
        <path d="M98 206 Q116 218 138 206" fill="none" stroke="#3D322C" stroke-width="3.6"/>
        <path d="M168 102 C164 78 150 66 140 70 M176 100 C182 76 198 64 208 72" fill="none" stroke="#3D322C" stroke-width="3.6"/>`;
      break;

    case 'garden_butterfly':
      art = `
        <g data-pivot="wing_flutter" style="transform-origin: 200px 206px;">
          <path data-region="wing_top" d="M188 182 C136 96 54 102 62 178 C68 214 128 226 184 214 Z M212 182 C264 96 346 102 338 178 C332 214 272 226 216 214 Z" fill="${f('wing_top')}"/>
          <path data-region="wing_bot" d="M186 218 C126 220 82 254 98 298 C114 334 176 314 190 262 Z M214 218 C274 220 318 254 302 298 C286 334 224 314 210 262 Z" fill="${f('wing_bot')}"/>
          <path data-region="spots" d="M108 162 C118 144 146 154 140 176 C132 192 100 182 108 162 Z M292 162 C282 144 254 154 260 176 C268 192 300 182 292 162 Z" fill="${f('spots')}"/>
        </g>
        <path data-region="body" d="M198 134 C216 134 218 164 214 214 C214 264 210 306 198 308 C186 306 182 264 184 214 C180 164 182 134 198 134 Z" fill="${f('body')}"/>
        <path d="M190 136 C174 106 156 96 146 102 M208 136 C224 106 242 96 252 102" fill="none" stroke="#3D322C" stroke-width="3.6"/>
        <circle cx="192" cy="156" r="3.8" fill="#3D322C"/>
        <circle cx="206" cy="156" r="3.8" fill="#3D322C"/>`;
      break;

    case 'star_rocket':
      art = `
        <g data-pivot="flame_glow" style="transform-origin: 200px 294px;">
          <path data-region="flame" d="M170 286 C164 318 184 344 200 356 C216 344 236 318 230 286 Z" fill="${f('flame')}"/>
        </g>
        <path data-region="fins" d="M142 224 C104 242 92 276 98 304 C122 292 142 284 154 282 Z M258 224 C296 242 308 276 302 304 C278 292 258 284 246 282 Z" fill="${f('fins')}"/>
        <path data-region="hull" d="M150 138 C174 132 226 132 250 138 C266 190 264 246 246 288 C218 296 182 296 154 288 C136 246 134 190 150 138 Z" fill="${f('hull')}"/>
        <path data-region="nose" d="M150 138 C162 94 182 62 200 46 C218 62 238 94 250 138 C222 146 178 146 150 138 Z" fill="${f('nose')}"/>
        <path data-region="window" d="M200 166 C224 166 236 184 236 204 C236 226 220 242 200 242 C180 242 164 226 164 204 C164 184 176 166 200 166 Z" fill="${f('window')}"/>`;
      break;

    case 'happy_turtle':
      art = `
        <g data-pivot="flipper_paddle" style="transform-origin: 200px 266px;">
          <path data-region="head" d="M276 210 C292 184 328 184 338 214 C346 238 320 262 282 258 Z M116 268 C94 286 96 318 124 316 C144 314 152 290 148 272 Z M246 270 C244 294 258 318 282 316 C302 314 298 282 276 268 Z" fill="${f('head')}"/>
        </g>
        <path data-region="shell" d="M88 264 C86 168 146 124 208 132 C266 138 300 192 292 264 C244 278 138 278 88 264 Z" fill="${f('shell')}"/>
        <path data-region="patch" d="M148 228 C142 186 174 162 206 166 C236 170 250 202 236 232 C214 244 168 242 148 228 Z" fill="${f('patch')}"/>
        <path data-region="flower" d="M196 116 C182 100 204 86 212 104 C228 96 236 118 216 124 C224 140 194 140 196 116 Z" fill="${f('flower')}"/>
        <circle cx="316" cy="214" r="4.5" fill="#3D322C"/>
        <path d="M304 234 Q316 244 328 232" fill="none" stroke="#3D322C" stroke-width="3.4"/>`;
      break;

    case 'flower_house':
      art = `
        <path data-region="leaves" d="M74 324 C56 280 96 254 134 278 C126 306 102 326 74 324 Z M326 324 C344 280 304 254 266 278 C274 306 298 326 326 324 Z" fill="${f('leaves')}"/>
        <path data-region="wall" d="M124 196 C168 190 232 190 276 196 C284 246 286 292 276 334 C230 342 170 342 124 334 C114 292 116 246 124 196 Z" fill="${f('wall')}"/>
        <path data-region="door" d="M174 336 L174 262 C174 238 226 238 226 262 L226 336 Z" fill="${f('door')}"/>
        <g data-pivot="petal_sway" style="transform-origin: 200px 186px;">
          <path data-region="roof" d="M84 196 C74 138 122 96 164 114 C178 68 224 68 236 114 C278 96 326 138 316 196 C268 214 132 214 84 196 Z" fill="${f('roof')}"/>
        </g>
        <circle cx="212" cy="296" r="4.5" fill="#3D322C"/>`;
      break;

    case 'rainbow_owl':
      art = `
        <path data-region="branch" d="M62 324 C144 308 256 308 338 328 C334 344 254 338 198 340 C138 342 74 344 62 324 Z" fill="${f('branch')}"/>
        <g data-pivot="wing_flutter" style="transform-origin: 200px 214px;">
          <path data-region="wing_l" d="M132 184 C88 202 82 256 114 288 C134 274 146 238 142 198 Z" fill="${f('wing_l')}"/>
          <path data-region="wing_r" d="M268 184 C312 202 318 256 286 288 C266 274 254 238 258 198 Z" fill="${f('wing_r')}"/>
        </g>
        <path data-region="body" d="M132 126 C126 88 158 84 176 106 C192 98 208 98 224 106 C242 84 274 88 268 126 C284 176 284 258 254 304 C222 322 178 322 146 304 C116 258 116 176 132 126 Z" fill="${f('body')}"/>
        <path data-region="belly" d="M158 216 C182 208 218 208 242 216 C250 258 236 296 200 302 C164 296 150 258 158 216 Z" fill="${f('belly')}"/>
        <path data-region="scarf" d="M142 194 C178 212 222 212 258 194 C260 212 246 226 226 228 L234 256 L208 252 L204 226 C176 226 146 218 142 194 Z" fill="${f('scarf')}"/>
        <circle cx="172" cy="154" r="18" fill="#FFFDF7"/>
        <circle cx="228" cy="154" r="18" fill="#FFFDF7"/>
        <circle cx="174" cy="154" r="6" fill="#3D322C"/>
        <circle cx="226" cy="154" r="6" fill="#3D322C"/>
        <path d="M192 168 L208 168 L200 182 Z" fill="#F2CC8F"/>`;
      break;

    case 'submarine_explorer':
      art = `
        <path data-region="periscope" d="M196 124 L196 78 C196 68 218 68 230 74 L230 92 L212 92 L212 124 Z" fill="${f('periscope')}"/>
        <path data-region="tower" d="M160 166 C162 128 182 118 206 118 C228 118 244 130 246 166 Z" fill="${f('tower')}"/>
        <g data-pivot="prop_spin" style="transform-origin: 76px 232px;">
          <path data-region="propeller" d="M68 220 C44 196 42 226 62 232 C42 238 44 268 68 244 L92 244 L92 220 Z" fill="${f('propeller')}"/>
        </g>
        <path data-region="hull" d="M90 228 C92 168 158 152 226 156 C292 160 342 188 340 232 C338 276 286 298 218 298 C148 298 88 278 90 228 Z" fill="${f('hull')}"/>
        <path data-region="stripe" d="M96 244 C158 256 264 256 334 244 C330 264 314 278 292 284 C236 292 162 292 114 278 C102 268 98 256 96 244 Z" fill="${f('stripe')}"/>
        <path data-region="windows" d="M156 188 C174 188 182 200 182 214 C182 228 170 238 156 238 C142 238 130 228 130 214 C130 200 138 188 156 188 Z M222 188 C240 188 248 200 248 214 C248 228 236 238 222 238 C208 238 196 228 196 214 C196 200 204 188 222 188 Z M286 192 C300 192 308 202 308 214 C308 226 298 236 286 236 C272 236 264 226 264 214 C264 202 272 192 286 192 Z" fill="${f('windows')}"/>`;
      break;

    case 'meadow_fox':
      art = `
        <g data-pivot="tail_swish" style="transform-origin: 246px 282px;">
          <path data-region="tail" d="M236 276 C278 264 328 220 330 182 C348 224 334 294 274 316 C252 322 236 306 236 276 Z" fill="${f('tail')}"/>
          <path data-region="tail_tip" d="M306 218 C318 202 326 190 330 182 C340 206 338 228 326 246 C312 242 304 232 306 218 Z" fill="${f('tail_tip')}"/>
        </g>
        <path data-region="body" d="M144 214 C184 204 228 210 248 236 C260 268 256 308 242 332 L214 332 L210 296 L176 296 L172 332 L144 332 C132 304 130 250 144 214 Z" fill="${f('body')}"/>
        <path data-region="scarf" d="M140 208 C172 224 212 224 242 208 C244 224 230 236 214 238 L220 264 L196 260 L194 236 C168 236 144 228 140 208 Z" fill="${f('scarf')}"/>
        <path data-region="head" d="M126 146 C116 104 134 76 156 106 C178 96 206 96 228 106 C250 76 268 104 258 146 C264 186 228 216 192 216 C156 216 120 186 126 146 Z" fill="${f('head')}"/>
        <path data-region="clover" d="M88 308 C72 292 94 276 102 294 C118 286 124 308 106 314 C112 330 86 330 88 308 Z" fill="${f('clover')}"/>
        <circle cx="166" cy="158" r="5" fill="#3D322C"/>
        <circle cx="218" cy="158" r="5" fill="#3D322C"/>
        <path d="M186 178 Q192 186 198 178 Z" fill="#3D322C"/>`;
      break;

    case 'hot_air_balloon':
      art = `
        <path d="M168 252 L176 294 M232 252 L224 294" fill="none" stroke="#3D322C" stroke-width="3.4"/>
        <g data-pivot="basket_sway" style="transform-origin: 200px 268px;">
          <path data-region="basket" d="M166 294 C188 290 212 290 234 294 C232 326 226 346 200 348 C174 346 168 326 166 294 Z" fill="${f('basket')}"/>
        </g>
        <path data-region="band_top" d="M108 134 C118 76 158 48 200 48 C242 48 282 76 292 134 C244 122 156 122 108 134 Z" fill="${f('band_top')}"/>
        <path data-region="band_mid" d="M108 134 C156 122 244 122 292 134 C296 168 286 196 272 214 C232 224 168 224 128 214 C114 196 104 168 108 134 Z" fill="${f('band_mid')}"/>
        <path data-region="band_bot" d="M128 214 C168 224 232 224 272 214 C260 234 246 248 232 254 C210 258 190 258 168 254 C154 248 140 234 128 214 Z" fill="${f('band_bot')}"/>
        <path data-region="stars" d="M196 152 Q200 138 204 152 Q218 156 204 160 Q200 174 196 160 Q182 156 196 152 Z M142 162 Q145 152 148 162 Q158 165 148 168 Q145 178 142 168 Q132 165 142 162 Z M252 162 Q255 152 258 162 Q268 165 258 168 Q255 178 252 168 Q242 165 252 162 Z" fill="${f('stars')}"/>
        <path data-region="flags" d="M138 220 L156 240 L170 222 L188 242 L202 222 L220 242 L234 222 L252 240 L264 218" fill="${f('flags')}"/>`;
      break;

    case 'friendly_dragon':
      art = `
        <path data-region="crest" d="M134 114 C122 96 144 88 154 106 C158 88 180 90 178 112 C192 98 208 112 198 130 Z" fill="${f('crest')}"/>
        <g data-pivot="wing_flutter" style="transform-origin: 186px 192px;">
          <path data-region="wings" d="M158 184 C104 128 62 152 78 204 C92 224 128 222 156 206 Z" fill="${f('wings')}"/>
        </g>
        <path data-region="body" d="M126 276 C116 226 144 184 184 176 C174 134 202 98 244 104 C284 110 298 148 274 178 C252 198 244 218 248 258 C250 296 246 332 222 336 L196 336 L192 302 L162 302 L158 336 L132 336 C126 320 128 296 126 276 Z M126 278 C96 286 78 274 72 252 C86 254 106 258 128 252" fill="${f('body')}"/>
        <path data-region="belly" d="M196 196 C224 196 240 228 236 272 C226 296 196 300 184 282 C178 248 182 214 196 196 Z" fill="${f('belly')}"/>
        <path data-region="tail_heart" d="M72 250 C60 232 42 246 52 262 C62 272 72 276 72 276 C72 276 86 266 86 252 C86 240 76 238 72 250 Z" fill="${f('tail_heart')}"/>
        <path data-region="star_puff" d="M312 132 Q318 112 324 132 Q344 138 324 144 Q318 164 312 144 Q292 138 312 132 Z" fill="${f('star_puff')}"/>
        <circle cx="248" cy="136" r="5" fill="#3D322C"/>
        <path d="M258 158 Q270 166 280 154" fill="none" stroke="#3D322C" stroke-width="3.4"/>`;
      break;

    case 'mushroom_cottage':
    default:
      art = `
        <path data-region="grass" d="M58 328 C98 302 152 310 200 314 C248 310 302 302 342 328 C334 348 266 354 200 354 C134 354 66 348 58 328 Z" fill="${f('grass')}"/>
        <path data-region="stem" d="M132 198 C176 192 224 192 268 198 C274 246 282 288 276 328 C230 336 170 336 124 328 C118 288 126 246 132 198 Z" fill="${f('stem')}"/>
        <path data-region="door" d="M174 330 L174 256 C174 234 224 234 224 256 L224 330 Z" fill="${f('door')}"/>
        <path data-region="window" d="M242 246 C256 246 264 256 264 268 C264 280 254 288 242 288 C230 288 222 280 222 268 C222 256 230 246 242 246 Z" fill="${f('window')}"/>
        <g data-pivot="chimney_puff" style="transform-origin: 274px 104px;">
          <path d="M266 128 L272 94 L294 98 L288 136 Z" fill="#F2CC8F"/>
        </g>
        <path data-region="cap" d="M68 202 C66 112 132 66 200 66 C268 66 334 112 332 202 C282 224 118 224 68 202 Z" fill="${f('cap')}"/>
        <path data-region="spots" d="M126 134 C138 118 164 128 156 148 C146 164 116 152 126 134 Z M202 104 C216 92 238 106 230 124 C220 138 192 122 202 104 Z M264 148 C276 136 298 148 290 166 C280 178 254 164 264 148 Z" fill="${f('spots')}"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${tpl.trName} Boyama Şablonu" data-template-id="${tpl.id}" data-age-mode="${tpl.ageMode}" data-anim-type="${tpl.animType}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
      ${art}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_COLORING_V2_PACK09 = {
    BOBO_DICE_PALETTE,
    COLORING_TEMPLATES_V2_12,
    pickBoboColorDiceRoll,
    renderColoringTemplateV2Svg,
  };
}
