/**
 * Boya Duy Söyle — Paket 2: Resimli Kitap Kalitesinde 15 Boyama Şablonu
 * Dosya: src/assets-pack/paket-2-magic-loop/coloring-templates.js
 *
 * - 3 kategoride 15 özgün şablon, tamamı viewBox="0 0 400 400"
 * - Sıcak resimli kitap konturu (#3D322C), yuvarlak uçlar, organik bezier eğrileri
 * - Her boyanabilir <path> ögesinde:
 *     data-region-id, data-label-en, data-label-tr, data-complexity="basic|detail"
 *   (yas-uyum.js 3-4 yaş profilinde "detail" alanları ebeveyn temel bölgeye bağlayabilir)
 * - Her şablonda canlan.js için animType, pivotX, pivotY ve masallar için storyRole bulunur.
 */

import { buildBrushDefsSvg, resolveRegionFill } from './brush-textures.js';

export const TEMPLATE_STROKE = '#3D322C';

export const TEMPLATE_CATEGORIES = Object.freeze([
  { id: 'friends', trName: 'Canlı Dostlar', enName: 'Living Friends', count: 6 },
  { id: 'vehicles', trName: 'Araçlar ve Keşif', enName: 'Vehicles & Discovery', count: 5 },
  { id: 'nature', trName: 'Doğa ve Sihirli Yapılar', enName: 'Nature & Magic', count: 4 },
]);

/**
 * 15 özgün resimli kitap şablonu.
 * Not: `mergeInto` alanı 3-4 yaş (yas-uyum.js) sadeleştirme modunda bir detail bölgesinin
 * hangi temel (basic) bölgeyle aynı rengi paylaşacağını belirler.
 */
export const COLORING_TEMPLATES = Object.freeze([
  // ==================== 1. CANLI DOSTLAR (6) ====================
  {
    id: 'cat',
    category: 'friends',
    wordEn: 'cat',
    wordTr: 'kedi',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 325,
    storyRole: 'companion',
    regions: [
      { id: 'cat_tail', labelEn: 'tail', labelTr: 'kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M266 296 C322 294 344 236 318 206 C304 192 288 204 296 220 C308 242 296 268 260 272 Z' },
      { id: 'cat_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M134 224 C118 286 138 334 200 334 C262 334 282 286 266 224 C248 206 152 206 134 224 Z' },
      { id: 'cat_belly', labelEn: 'belly patch', labelTr: 'karın', complexity: 'detail', mergeInto: 'cat_body', defaultFill: '#FFF9EE', d: 'M162 252 C154 294 170 322 200 322 C230 322 246 294 238 252 C226 238 174 238 162 252 Z' },
      { id: 'cat_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 142 C110 104 114 78 128 74 C146 72 162 94 170 116 Z' },
      { id: 'cat_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M278 142 C290 104 286 78 272 74 C254 72 238 94 230 116 Z' },
      { id: 'cat_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 108 C144 108 114 142 118 184 C122 218 156 234 200 234 C244 234 278 218 282 184 C286 142 256 108 200 108 Z' },
      { id: 'cat_collar', labelEn: 'collar', labelTr: 'tasma', complexity: 'detail', mergeInto: 'cat_body', defaultFill: '#FFF9EE', d: 'M148 224 C178 242 222 242 252 224 L246 244 C218 260 182 260 154 244 Z' },
      { id: 'cat_bell', labelEn: 'bell', labelTr: 'çıngırak', complexity: 'detail', mergeInto: 'cat_collar', defaultFill: '#FFF9EE', d: 'M200 248 C188 248 184 268 200 272 C216 268 212 248 200 248 Z' },
    ],
    detailsSvg: `
      <ellipse cx="172" cy="172" rx="9" ry="11" fill="#3D322C"/><ellipse cx="228" cy="172" rx="9" ry="11" fill="#3D322C"/>
      <circle cx="175" cy="168" r="3.4" fill="#FFF"/><circle cx="231" cy="168" r="3.4" fill="#FFF"/>
      <ellipse cx="146" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="254" cy="190" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 186 C196 182 204 182 208 186 C206 193 202 196 200 196 C198 196 194 193 192 186 Z" fill="#E77AA4" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M200 196 C196 206 184 208 178 202 M200 196 C204 206 216 208 222 202" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M98 178 C114 180 126 182 138 184 M96 194 C112 194 126 193 138 192 M302 178 C286 180 274 182 262 184 M304 194 C288 194 274 193 262 192" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'elephant',
    category: 'friends',
    wordEn: 'elephant',
    wordTr: 'fil',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 335,
    storyRole: 'hero',
    regions: [
      { id: 'ele_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 134 C60 112 44 202 86 238 C112 256 138 230 136 182 Z' },
      { id: 'ele_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M278 134 C340 112 356 202 314 238 C288 256 262 230 264 182 Z' },
      { id: 'ele_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M128 214 C112 288 134 340 200 340 C266 340 288 288 272 214 Z' },
      { id: 'ele_head', labelEn: 'head and trunk', labelTr: 'baş ve hortum', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 104 C144 104 120 144 126 190 C130 222 158 236 184 236 C182 272 204 298 232 288 C246 282 244 260 228 260 C216 260 212 248 216 236 C244 234 270 218 274 190 C280 144 256 104 200 104 Z' },
      { id: 'ele_hat', labelEn: 'party hat', labelTr: 'şapka', complexity: 'detail', mergeInto: 'ele_head', defaultFill: '#FFF9EE', d: 'M162 110 C176 74 188 56 200 48 C212 56 224 74 238 110 C214 102 186 102 162 110 Z' },
      { id: 'ele_blanket', labelEn: 'belly heart', labelTr: 'kalp desen', complexity: 'detail', mergeInto: 'ele_body', defaultFill: '#FFF9EE', d: 'M200 308 C178 292 168 274 180 264 C190 256 198 264 200 270 C202 264 210 256 220 264 C232 274 222 292 200 308 Z' },
    ],
    detailsSvg: `
      <ellipse cx="172" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/><ellipse cx="228" cy="174" rx="8.5" ry="10.5" fill="#3D322C"/>
      <circle cx="175" cy="170" r="3.2" fill="#FFF"/><circle cx="231" cy="170" r="3.2" fill="#FFF"/>
      <ellipse cx="152" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/><ellipse cx="248" cy="196" rx="11" ry="7" fill="#F07468" opacity="0.35"/>
      <path d="M192 252 Q204 254 212 248 M198 268 Q210 270 218 264" fill="none" stroke="#3D322C" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
      <circle cx="200" cy="44" r="9" fill="#F8C957" stroke="#3D322C" stroke-width="3.2"/>
    `,
  },
  {
    id: 'butterfly',
    category: 'friends',
    wordEn: 'butterfly',
    wordTr: 'kelebek',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 200,
    storyRole: 'companion',
    regions: [
      { id: 'bf_wing_tl', labelEn: 'top left wing', labelTr: 'üst sol kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M190 174 C146 82 54 88 64 176 C70 222 134 220 186 200 Z' },
      { id: 'bf_wing_tr', labelEn: 'top right wing', labelTr: 'üst sağ kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M210 174 C254 82 346 88 336 176 C330 222 266 220 214 200 Z' },
      { id: 'bf_wing_bl', labelEn: 'bottom left wing', labelTr: 'alt sol kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M186 206 C122 214 86 278 124 308 C156 332 186 290 192 238 Z' },
      { id: 'bf_wing_br', labelEn: 'bottom right wing', labelTr: 'alt sağ kanat', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M214 206 C278 214 314 278 276 308 C244 332 214 290 208 238 Z' },
      { id: 'bf_spot_l', labelEn: 'left wing spot', labelTr: 'sol kanat beneği', complexity: 'detail', mergeInto: 'bf_wing_tl', defaultFill: '#FFF9EE', d: 'M122 138 C100 138 96 172 118 178 C140 184 146 142 122 138 Z' },
      { id: 'bf_spot_r', labelEn: 'right wing spot', labelTr: 'sağ kanat beneği', complexity: 'detail', mergeInto: 'bf_wing_tr', defaultFill: '#FFF9EE', d: 'M278 138 C300 138 304 172 282 178 C260 184 254 142 278 138 Z' },
      { id: 'bf_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 116 C214 116 216 158 214 218 C212 276 208 308 200 308 C192 308 188 276 186 218 C184 158 186 116 200 116 Z' },
    ],
    detailsSvg: `
      <path d="M192 122 C178 88 158 76 146 84 M208 122 C222 88 242 76 254 84" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
      <circle cx="146" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/><circle cx="254" cy="84" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="3"/>
      <circle cx="194" cy="140" r="3.6" fill="#3D322C"/><circle cx="206" cy="140" r="3.6" fill="#3D322C"/>
      <path d="M194 152 Q200 158 206 152" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'turtle',
    category: 'friends',
    wordEn: 'turtle',
    wordTr: 'kaplumbağa',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 265,
    storyRole: 'companion',
    regions: [
      { id: 'tur_legs', labelEn: 'flippers', labelTr: 'ayaklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M110 264 C94 298 112 318 140 314 C156 312 162 290 156 268 Z M234 268 C228 290 234 312 250 314 C278 318 296 298 280 264 Z' },
      { id: 'tur_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M272 216 C298 184 344 186 350 222 C354 252 324 268 286 262 Z' },
      { id: 'tur_shell', labelEn: 'shell', labelTr: 'kabuk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M78 262 C82 162 146 128 200 128 C256 128 308 168 302 262 C256 276 124 276 78 262 Z' },
      { id: 'tur_patch_c', labelEn: 'center shell patch', labelTr: 'orta kabuk deseni', complexity: 'detail', mergeInto: 'tur_shell', defaultFill: '#FFF9EE', d: 'M164 176 C182 160 218 160 236 176 C244 202 238 228 220 238 C196 244 174 238 162 224 C154 208 156 190 164 176 Z' },
      { id: 'tur_rim', labelEn: 'shell rim', labelTr: 'kabuk kenarı', complexity: 'detail', mergeInto: 'tur_shell', defaultFill: '#FFF9EE', d: 'M74 252 C132 264 252 264 306 252 C308 268 294 278 272 280 C216 286 154 286 106 280 C84 278 72 268 74 252 Z' },
    ],
    detailsSvg: `
      <ellipse cx="322" cy="216" rx="7" ry="8.5" fill="#3D322C"/><circle cx="324" cy="213" r="2.6" fill="#FFF"/>
      <ellipse cx="318" cy="234" rx="8" ry="5" fill="#F07468" opacity="0.38"/>
      <path d="M312 242 Q328 250 340 240" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M84 252 C64 250 56 262 68 268" fill="none" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bird',
    category: 'friends',
    wordEn: 'bird',
    wordTr: 'kuş',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 220,
    storyRole: 'companion',
    regions: [
      { id: 'bird_tail', labelEn: 'tail feathers', labelTr: 'kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M122 224 C84 214 58 232 62 254 C74 268 98 268 128 256 Z' },
      { id: 'bird_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M120 222 C116 142 178 108 238 118 C286 126 308 172 296 226 C284 276 230 296 176 290 C138 286 122 260 120 222 Z' },
      { id: 'bird_wing', labelEn: 'wing', labelTr: 'kanat', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M158 196 C194 176 244 188 248 224 C250 254 206 268 164 254 C146 248 144 208 158 196 Z' },
      { id: 'bird_crest', labelEn: 'crest', labelTr: 'tepe tüyü', complexity: 'detail', mergeInto: 'bird_body', defaultFill: '#FFF9EE', d: 'M198 118 C192 88 214 78 224 94 C236 80 252 94 240 118 Z' },
      { id: 'bird_beak', labelEn: 'beak', labelTr: 'gaga', complexity: 'detail', mergeInto: 'bird_wing', defaultFill: '#FFF9EE', d: 'M294 174 C318 174 338 184 342 194 C332 206 312 208 292 202 Z' },
    ],
    detailsSvg: `
      <ellipse cx="262" cy="170" rx="8" ry="9.5" fill="#3D322C"/><circle cx="265" cy="166" r="3" fill="#FFF"/>
      <ellipse cx="250" cy="190" rx="10" ry="6.5" fill="#F07468" opacity="0.38"/>
      <path d="M188 290 L182 328 M182 328 L168 334 M182 328 L194 334 M228 288 L234 328 M234 328 L220 334 M234 328 L248 334" fill="none" stroke="#3D322C" stroke-width="4.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'fox',
    category: 'friends',
    wordEn: 'fox',
    wordTr: 'tilki',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 325,
    storyRole: 'hero',
    regions: [
      { id: 'fox_tail', labelEn: 'fluffy tail', labelTr: 'kabarık kuyruk', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M252 292 C318 302 356 246 336 196 C322 172 288 188 278 226 C272 252 260 272 246 278 Z' },
      { id: 'fox_tail_tip', labelEn: 'tail tip', labelTr: 'kuyruk ucu', complexity: 'detail', mergeInto: 'fox_tail', defaultFill: '#FFF9EE', d: 'M316 184 C334 184 346 202 340 226 C322 224 306 214 298 198 C302 188 308 184 316 184 Z' },
      { id: 'fox_body', labelEn: 'body', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M136 226 C122 284 142 332 200 332 C258 332 278 284 264 226 Z' },
      { id: 'fox_ear_l', labelEn: 'left ear', labelTr: 'sol kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M116 140 C102 96 108 66 126 64 C146 64 166 90 174 116 Z' },
      { id: 'fox_ear_r', labelEn: 'right ear', labelTr: 'sağ kulak', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M284 140 C298 96 292 66 274 64 C254 64 234 90 226 116 Z' },
      { id: 'fox_head', labelEn: 'head', labelTr: 'baş', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 106 C140 106 106 146 114 184 C122 214 166 238 200 238 C234 238 278 214 286 184 C294 146 260 106 200 106 Z' },
      { id: 'fox_cheeks', labelEn: 'cheeks', labelTr: 'yanaklar', complexity: 'detail', mergeInto: 'fox_head', defaultFill: '#FFF9EE', d: 'M116 182 C146 176 174 196 200 236 C162 236 122 214 116 182 Z M284 182 C254 176 226 196 200 236 C238 236 278 214 284 182 Z' },
    ],
    detailsSvg: `
      <ellipse cx="168" cy="172" rx="8" ry="10" fill="#3D322C"/><ellipse cx="232" cy="172" rx="8" ry="10" fill="#3D322C"/>
      <circle cx="171" cy="168" r="3" fill="#FFF"/><circle cx="235" cy="168" r="3" fill="#FFF"/>
      <ellipse cx="200" cy="212" rx="9" ry="7" fill="#3D322C"/>
      <path d="M188 224 Q200 232 212 224" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },

  // ==================== 2. ARAÇLAR & KEŞİF (5) ====================
  {
    id: 'rocket',
    category: 'vehicles',
    wordEn: 'rocket',
    wordTr: 'roket',
    viewBox: '0 0 400 400',
    animType: 'fly',
    pivotX: 200,
    pivotY: 205,
    storyRole: 'vehicle',
    regions: [
      { id: 'rkt_fin_l', labelEn: 'left fin', labelTr: 'sol kanatçık', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M144 236 C104 256 92 292 104 316 C122 308 142 294 154 282 Z' },
      { id: 'rkt_fin_r', labelEn: 'right fin', labelTr: 'sağ kanatçık', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M256 236 C296 256 308 292 296 316 C278 308 258 294 246 282 Z' },
      { id: 'rkt_body', labelEn: 'rocket body', labelTr: 'roket gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 54 C154 98 140 176 146 284 L254 284 C260 176 246 98 200 54 Z' },
      { id: 'rkt_nose', labelEn: 'nose cone', labelTr: 'burun', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 54 C178 76 164 102 156 128 C184 120 216 120 244 128 C236 102 222 76 200 54 Z' },
      { id: 'rkt_window', labelEn: 'window', labelTr: 'pencere', complexity: 'detail', mergeInto: 'rkt_body', defaultFill: '#FFF9EE', d: 'M200 154 C176 154 166 172 166 188 C166 208 180 222 200 222 C220 222 234 208 234 188 C234 172 224 154 200 154 Z' },
      { id: 'rkt_flame', labelEn: 'flame', labelTr: 'alev', complexity: 'detail', mergeInto: 'rkt_nose', defaultFill: '#FFF9EE', d: 'M168 284 C160 322 182 350 200 364 C218 350 240 322 232 284 Z' },
    ],
    detailsSvg: `
      <circle cx="200" cy="188" r="22" fill="none" stroke="#3D322C" stroke-width="3.2" opacity="0.5"/>
      <path d="M188 182 C192 174 202 172 210 176" fill="none" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>
      <path d="M90 116 L94 126 L104 128 L95 134 L97 144 L90 138 L83 144 L85 134 L76 128 L86 126 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="312" cy="128" r="6" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },
  {
    id: 'boat',
    category: 'vehicles',
    wordEn: 'boat',
    wordTr: 'yelkenli tekne',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 285,
    storyRole: 'vehicle',
    regions: [
      { id: 'boat_sail_l', labelEn: 'big sail', labelTr: 'büyük yelken', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M198 76 C142 118 112 184 106 234 C142 226 174 226 198 232 Z' },
      { id: 'boat_sail_r', labelEn: 'small sail', labelTr: 'küçük yelken', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M210 104 C252 138 278 186 286 232 C258 226 232 226 210 232 Z' },
      { id: 'boat_flag', labelEn: 'flag', labelTr: 'bayrak', complexity: 'detail', mergeInto: 'boat_sail_r', defaultFill: '#FFF9EE', d: 'M200 62 C222 56 244 62 254 72 C240 82 220 84 200 82 Z' },
      { id: 'boat_hull', labelEn: 'boat hull', labelTr: 'tekne gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M72 248 C134 258 266 258 328 248 C316 296 284 324 200 324 C116 324 84 296 72 248 Z' },
      { id: 'boat_stripe', labelEn: 'stripe', labelTr: 'şerit', complexity: 'detail', mergeInto: 'boat_hull', defaultFill: '#FFF9EE', d: 'M82 276 C142 286 258 286 318 276 L312 294 C254 304 146 304 88 294 Z' },
    ],
    detailsSvg: `
      <path d="M204 60 L204 252" stroke="#3D322C" stroke-width="6" stroke-linecap="round"/>
      <circle cx="152" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="248" cy="272" r="8" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M62 336 Q96 322 130 336 T198 336 T266 336 T338 336" fill="none" stroke="#68B5E8" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'train',
    category: 'vehicles',
    wordEn: 'train',
    wordTr: 'tren',
    viewBox: '0 0 400 400',
    animType: 'hop',
    pivotX: 200,
    pivotY: 300,
    storyRole: 'vehicle',
    regions: [
      { id: 'trn_chimney', labelEn: 'chimney', labelTr: 'baca', complexity: 'detail', mergeInto: 'trn_boiler', defaultFill: '#FFF9EE', d: 'M252 130 L294 130 L286 184 L260 184 Z' },
      { id: 'trn_cabin', labelEn: 'cabin', labelTr: 'kabin', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M84 144 C84 134 176 134 176 144 L176 286 L84 286 Z' },
      { id: 'trn_roof', labelEn: 'roof', labelTr: 'çatı', complexity: 'detail', mergeInto: 'trn_cabin', defaultFill: '#FFF9EE', d: 'M70 146 C96 122 164 122 190 146 Z' },
      { id: 'trn_boiler', labelEn: 'engine', labelTr: 'lokomotif', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M176 184 L310 184 C326 184 334 202 334 234 L334 286 L176 286 Z' },
      { id: 'trn_wheels', labelEn: 'wheels', labelTr: 'tekerlekler', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M126 266 C100 266 94 316 126 322 C158 316 152 266 126 266 Z M224 274 C202 274 198 316 224 322 C250 316 246 274 224 274 Z M296 274 C274 274 270 316 296 322 C322 316 318 274 296 274 Z' },
    ],
    detailsSvg: `
      <rect x="104" y="166" width="52" height="46" rx="10" fill="#E6F5FF" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M278 118 C272 94 300 84 312 96 C326 84 352 94 344 114 C334 128 296 126 278 118 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <circle cx="126" cy="294" r="10" fill="#3D322C" opacity="0.25"/><circle cx="224" cy="298" r="8" fill="#3D322C" opacity="0.25"/><circle cx="296" cy="298" r="8" fill="#3D322C" opacity="0.25"/>
      <path d="M56 326 L348 326" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hot_air_balloon',
    category: 'vehicles',
    wordEn: 'hot air balloon',
    wordTr: 'sıcak hava balonu',
    viewBox: '0 0 400 400',
    animType: 'float',
    pivotX: 200,
    pivotY: 195,
    storyRole: 'vehicle',
    regions: [
      { id: 'hab_left', labelEn: 'left panel', labelTr: 'sol dilim', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M198 56 C126 56 88 114 96 176 C104 226 144 256 172 272 L182 272 C158 220 152 134 198 56 Z' },
      { id: 'hab_center', labelEn: 'center panel', labelTr: 'orta dilim', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 56 C154 134 160 220 182 272 L218 272 C240 220 246 134 200 56 Z' },
      { id: 'hab_right', labelEn: 'right panel', labelTr: 'sağ dilim', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M202 56 C248 134 242 220 218 272 L228 272 C256 256 296 226 304 176 C312 114 274 56 202 56 Z' },
      { id: 'hab_band', labelEn: 'ribbon band', labelTr: 'kuşak', complexity: 'detail', mergeInto: 'hab_center', defaultFill: '#FFF9EE', d: 'M98 168 C156 182 244 182 302 168 L298 194 C242 208 158 208 102 194 Z' },
      { id: 'hab_basket', labelEn: 'basket', labelTr: 'sepet', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M166 304 L234 304 L226 352 C210 356 190 356 174 352 Z' },
    ],
    detailsSvg: `
      <path d="M174 272 L176 304 M226 272 L224 304 M200 272 L200 304" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M170 320 L230 320 M172 336 L228 336" stroke="#3D322C" stroke-width="2.4" opacity="0.55"/>
    `,
  },
  {
    id: 'submarine',
    category: 'vehicles',
    wordEn: 'submarine',
    wordTr: 'denizaltı',
    viewBox: '0 0 400 400',
    animType: 'swim',
    pivotX: 200,
    pivotY: 235,
    storyRole: 'vehicle',
    regions: [
      { id: 'sub_tower', labelEn: 'tower', labelTr: 'kule', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M164 166 C164 134 226 134 226 166 L226 196 L164 196 Z' },
      { id: 'sub_hull', labelEn: 'hull', labelTr: 'gövde', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M78 242 C78 194 140 182 214 182 C288 182 332 202 332 242 C332 284 282 302 212 302 C142 302 78 290 78 242 Z' },
      { id: 'sub_prop', labelEn: 'propeller', labelTr: 'pervane', complexity: 'detail', mergeInto: 'sub_tower', defaultFill: '#FFF9EE', d: 'M62 214 C48 214 48 242 66 242 C48 242 48 270 62 270 C74 268 78 254 78 242 C78 230 74 216 62 214 Z' },
      { id: 'sub_win_1', labelEn: 'front window', labelTr: 'ön pencere', complexity: 'detail', mergeInto: 'sub_hull', defaultFill: '#FFF9EE', d: 'M252 220 C234 220 230 258 252 262 C274 258 270 220 252 220 Z' },
      { id: 'sub_win_2', labelEn: 'middle window', labelTr: 'orta pencere', complexity: 'detail', mergeInto: 'sub_hull', defaultFill: '#FFF9EE', d: 'M190 220 C172 220 168 258 190 262 C212 258 208 220 190 220 Z' },
    ],
    detailsSvg: `
      <path d="M196 140 L196 104 C196 92 212 92 224 94" fill="none" stroke="#3D322C" stroke-width="7" stroke-linecap="round"/>
      <circle cx="114" cy="156" r="8" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="96" cy="128" r="12" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="132" cy="112" r="6" fill="#E6F5FF" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },

  // ==================== 3. DOĞA & SİHİRLİ YAPILAR (4) ====================
  {
    id: 'sunflower',
    category: 'nature',
    wordEn: 'sunflower',
    wordTr: 'ayçiçeği',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 355,
    storyRole: 'companion',
    regions: [
      { id: 'sf_stem', labelEn: 'stem and leaves', labelTr: 'gövde ve yapraklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M192 232 L208 232 L210 356 L190 356 Z M192 288 C144 268 118 286 126 310 C142 328 176 320 192 308 Z M208 278 C256 258 282 276 274 300 C258 318 224 310 208 298 Z' },
      { id: 'sf_petals_outer', labelEn: 'petals', labelTr: 'yaprak taçları', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M200 54 C216 54 226 86 222 108 C242 94 274 88 284 102 C292 116 274 142 256 154 C280 156 306 172 302 188 C298 204 270 210 248 206 C264 224 272 252 258 264 C244 274 218 258 204 242 C196 264 176 280 162 272 C148 264 152 234 162 214 C140 220 112 214 106 198 C100 182 122 162 144 156 C126 144 112 118 122 104 C132 90 164 96 182 110 C176 88 184 54 200 54 Z' },
      { id: 'sf_center', labelEn: 'flower face', labelTr: 'çiçek göbeği', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M200 118 C162 118 142 146 144 176 C146 208 170 228 200 228 C230 228 254 208 256 176 C258 146 238 118 200 118 Z' },
    ],
    detailsSvg: `
      <circle cx="182" cy="168" r="6.5" fill="#3D322C"/><circle cx="218" cy="168" r="6.5" fill="#3D322C"/>
      <circle cx="184" cy="165" r="2.2" fill="#FFF"/><circle cx="220" cy="165" r="2.2" fill="#FFF"/>
      <ellipse cx="166" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/><ellipse cx="234" cy="184" rx="9" ry="5.5" fill="#F07468" opacity="0.38"/>
      <path d="M186 190 Q200 202 214 190" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mushroom_house',
    category: 'nature',
    wordEn: 'mushroom house',
    wordTr: 'mantar ev',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 345,
    storyRole: 'hero',
    regions: [
      { id: 'mh_wall', labelEn: 'house wall', labelTr: 'ev duvarı', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M126 206 L274 206 C284 268 292 326 276 344 L124 344 C108 326 116 268 126 206 Z' },
      { id: 'mh_cap', labelEn: 'mushroom roof', labelTr: 'mantar çatı', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M62 212 C72 106 140 66 200 66 C260 66 328 106 338 212 C264 226 136 226 62 212 Z' },
      { id: 'mh_spots', labelEn: 'roof spots', labelTr: 'çatı benekleri', complexity: 'detail', mergeInto: 'mh_cap', defaultFill: '#FFF9EE', d: 'M132 134 C112 134 108 166 130 170 C152 174 154 134 132 134 Z M214 102 C194 102 192 134 214 138 C236 142 236 102 214 102 Z M276 148 C258 148 256 178 276 182 C296 184 296 148 276 148 Z' },
      { id: 'mh_door', labelEn: 'door', labelTr: 'kapı', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M172 344 L172 268 C172 246 228 246 228 268 L228 344 Z' },
      { id: 'mh_window', labelEn: 'round window', labelTr: 'pencere', complexity: 'detail', mergeInto: 'mh_door', defaultFill: '#FFF9EE', d: 'M246 248 C230 248 228 276 246 278 C264 276 262 248 246 248 Z' },
    ],
    detailsSvg: `
      <circle cx="214" cy="302" r="5" fill="#3D322C"/>
      <path d="M246 248 L246 278 M232 263 L260 263" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M90 344 C132 338 268 338 310 344" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'rainbow_cloud',
    category: 'nature',
    wordEn: 'rainbow cloud',
    wordTr: 'gökkuşağı bulutu',
    viewBox: '0 0 400 400',
    animType: 'float',
    pivotX: 200,
    pivotY: 215,
    storyRole: 'companion',
    regions: [
      { id: 'rc_arc_1', labelEn: 'outer rainbow band', labelTr: 'dış gökkuşağı şeridi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M62 246 C62 126 124 72 200 72 C276 72 338 126 338 246 L306 246 C306 148 258 104 200 104 C142 104 94 148 94 246 Z' },
      { id: 'rc_arc_2', labelEn: 'middle rainbow band', labelTr: 'orta gökkuşağı şeridi', complexity: 'basic', defaultFill: '#FFF9EE', d: 'M94 246 C94 148 142 104 200 104 C258 104 306 148 306 246 L274 246 C274 170 240 136 200 136 C160 136 126 170 126 246 Z' },
      { id: 'rc_arc_3', labelEn: 'inner rainbow band', labelTr: 'iç gökkuşağı şeridi', complexity: 'detail', mergeInto: 'rc_arc_2', defaultFill: '#FFFDF7', d: 'M126 246 C126 170 160 136 200 136 C240 136 274 170 274 246 L242 246 C242 192 222 168 200 168 C178 168 158 192 158 246 Z' },
      { id: 'rc_cloud_l', labelEn: 'left cloud', labelTr: 'sol bulut', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M48 264 C44 234 72 216 96 226 C112 204 150 212 156 240 C172 246 172 280 148 286 L68 286 C52 286 48 276 48 264 Z' },
      { id: 'rc_cloud_r', labelEn: 'right cloud', labelTr: 'sağ bulut', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M244 264 C240 234 268 216 292 226 C308 204 346 212 352 240 C368 246 368 280 344 286 L264 286 C248 286 244 276 244 264 Z' },
    ],
    detailsSvg: `
      <circle cx="96" cy="256" r="4.5" fill="#3D322C"/><circle cx="124" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M104 266 Q110 272 116 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
      <circle cx="292" cy="256" r="4.5" fill="#3D322C"/><circle cx="320" cy="256" r="4.5" fill="#3D322C"/>
      <path d="M300 266 Q306 272 312 266" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'apple_tree',
    category: 'nature',
    wordEn: 'apple tree',
    wordTr: 'elma ağacı',
    viewBox: '0 0 400 400',
    animType: 'sway',
    pivotX: 200,
    pivotY: 350,
    storyRole: 'companion',
    regions: [
      { id: 'at_trunk', labelEn: 'tree trunk', labelTr: 'ağaç gövdesi', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M162 350 C174 308 176 264 172 226 L228 226 C224 264 228 308 242 350 C216 344 184 344 162 350 Z' },
      { id: 'at_canopy', labelEn: 'leaves', labelTr: 'yapraklar', complexity: 'basic', defaultFill: '#FFFDF7', d: 'M86 196 C64 150 100 94 152 104 C172 56 242 52 268 96 C320 94 346 144 324 192 C334 228 296 258 254 252 C226 268 174 268 146 252 C104 256 76 228 86 196 Z' },
      { id: 'at_apple_1', labelEn: 'left apple', labelTr: 'sol elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M146 154 C128 154 126 188 146 192 C166 188 164 154 146 154 Z' },
      { id: 'at_apple_2', labelEn: 'top apple', labelTr: 'üst elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M216 112 C198 112 196 146 216 150 C236 146 234 112 216 112 Z' },
      { id: 'at_apple_3', labelEn: 'right apple', labelTr: 'sağ elma', complexity: 'detail', mergeInto: 'at_canopy', defaultFill: '#FFF9EE', d: 'M262 178 C244 178 242 212 262 216 C282 212 280 178 262 178 Z' },
    ],
    detailsSvg: `
      <path d="M146 154 L148 144 M216 112 L218 102 M262 178 L264 168" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="200" cy="284" rx="11" ry="14" fill="#3D322C" opacity="0.22"/>
      <path d="M114 350 C162 342 238 342 286 350" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>
    `,
  },
]);

export function getTemplateById(id) {
  return COLORING_TEMPLATES.find((t) => t.id === id) || COLORING_TEMPLATES[0];
}

/**
 * Verilen şablon için tam, kendi kendine yeten SVG metni üretir.
 * - age <= 4 (yas-uyum.js): "detail" bölgeleri kendi ebeveyn "basic" bölgesinin rengini otomatik devralır
 *   ve tek tıklamada ebeveyn bölgeyle birlikte boyanır.
 */
export function renderTemplateSvg(
  templateOrId,
  { fills = {}, age = 5, uid = 'tpl', includeDefs = true } = {},
) {
  const tpl = typeof templateOrId === 'string' ? getTemplateById(templateOrId) : templateOrId;
  const simplify = age <= 4;

  const uniqueHexes = new Set();
  Object.values(fills || {}).forEach((f) => {
    if (f && f.hex) uniqueHexes.add(f.hex);
  });

  const defsMarkup = includeDefs
    ? `<defs data-bds-textures="1">${[...uniqueHexes]
        .map((hex) => buildBrushDefsSvg(hex, uid))
        .join('')}</defs>`
    : '';

  const regionsMarkup = tpl.regions
    .map((reg) => {
      const effectiveRegionId = simplify && reg.complexity === 'detail' && reg.mergeInto ? reg.mergeInto : reg.id;
      const fillObj = fills[effectiveRegionId] || fills[reg.id];
      const fillAttr = fillObj ? resolveRegionFill(fillObj.brush, fillObj.hex, uid) : reg.defaultFill;
      return `<path
        d="${reg.d}"
        fill="${fillAttr}"
        stroke="${TEMPLATE_STROKE}"
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        data-region-id="${reg.id}"
        data-target-region="${effectiveRegionId}"
        data-label-en="${reg.labelEn}"
        data-label-tr="${reg.labelTr}"
        data-complexity="${reg.complexity}"
      />`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tpl.viewBox}" data-template-id="${tpl.id}" data-anim-type="${tpl.animType}" role="img" aria-label="${tpl.wordTr}">${defsMarkup}${regionsMarkup}<g pointer-events="none">${tpl.detailsSvg}</g></svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_COLORING_TEMPLATES = {
    TEMPLATE_STROKE,
    TEMPLATE_CATEGORIES,
    COLORING_TEMPLATES,
    getTemplateById,
    renderTemplateSvg,
  };
}
