/**
 * Boya · Duy · Söyle — Paket 62
 * Kukla Tiyatrosu, Meslekler & Doğum Günü Şenliği UI Seti v2
 *
 * 10 Bağımsız Art Bible SVG:
 * - 2 adet 16:9 (1280x720) sahne (Kadife Kukla Sahnesi & Bahçe Doğum Günü Şenliği)
 * - 4 adet 320x320 meslek kuklası (Astronot Bobo, Şef Bobo, Veteriner Pipo, Kaptan Lulu)
 * - 4 adet 320x320 şenlik & tiyatro öğesi (3 Mumlu Pasta, Balon Demeti, Masal Çarkı, Konfeti)
 */

const C = {
  ink: '#3D322C',
  cream: '#FAF7F2',
  paper: '#FFFDF8',
  sand: '#EFE7DB',
  red: '#C86D4A',
  crimson: '#B85443',
  yellow: '#F2CC6B',
  blue: '#73AECF',
  green: '#81B29A',
  orange: '#EC9A5B',
  purple: '#9F86C0',
  pink: '#E5989B',
  wood: '#A97852',
  woodLight: '#D8B38E',
  bobo: '#C68B59',
  pipo: '#F4EAE0',
  lulu: '#D9824C',
};

function paperFilter(id) {
  return `<filter id="${id}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise"/>
    <feDiffuseLighting in="noise" lighting-color="#FFFDF8" surfaceScale="1.15" result="light">
      <feDistantLight azimuth="45" elevation="62"/>
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
  </filter>`;
}

export const THEATER_PARTY_SCENES_2 = [
  {
    id: 'scene_velvet_puppet_stage',
    title: 'Kadife Kukla Tiyatrosu Sahnesi',
    subtitle: 'İki meslek kuklası seç, perdeleri aç ve kendi masalını dinle!',
  },
  {
    id: 'scene_birthday_garden_party',
    title: 'Bahçe Doğum Günü Şenliği',
    subtitle: 'Üç mumu dokunarak yak, dilek tut ve üfleyerek kutla!',
  },
];

export const PUPPET_ACTORS_4 = [
  {
    id: 'actor_astronaut_bobo',
    nameTr: 'Astronot Bobo',
    roleTr: 'Uzay Kâşifi',
    en: 'Astronaut Bobo',
    bg: '#EEF3FA',
    accent: '#73AECF',
    lineTr: 'Merhaba! Kaskımı taktım, bugün yıldızlardan parıltılı taşlar topladım.',
    replyTr: 'Harika fikir! Birlikte uzay gemisine atlayıp yeni gezegenler görelim.',
  },
  {
    id: 'actor_chef_bobo',
    nameTr: 'Şef Bobo',
    roleTr: 'Pastacı Şef',
    en: 'Chef Bobo',
    bg: '#FDF5E6',
    accent: '#EC9A5B',
    lineTr: 'Fırından mis gibi çilekli kurabiye kokusu geliyor, tatmak ister misin?',
    replyTr: 'Yaşasın! Ben de üzerine renkli şekerlemeler serpmeye yardım edeyim.',
  },
  {
    id: 'actor_vet_pipo',
    nameTr: 'Veteriner Pipo',
    roleTr: 'Hayvan Dostu',
    en: 'Vet Pipo',
    bg: '#EDF6F0',
    accent: '#81B29A',
    lineTr: 'Dinle bak, minik kuşun kalbi tık tık ne kadar sağlıklı atıyor!',
    replyTr: 'Ne kadar naziksin! Şefkatli bakımınla bütün hayvan dostlarımız iyileşiyor.',
  },
  {
    id: 'actor_captain_lulu',
    nameTr: 'Kaptan Lulu',
    roleTr: 'Deniz Kaptanı',
    en: 'Captain Lulu',
    bg: '#FCEEE9',
    accent: '#C86D4A',
    lineTr: 'Dürbünümle baktım, ileride gökkuşağı adası görünüyor! Yelkenler fora!',
    replyTr: 'Hemen geliyorum Kaptan! Pusulamız hazır, neşeli bir yolculuk başlasın!',
  },
];

export const PARTY_STAGE_ITEMS_4 = [
  {
    id: 'item_birthday_cake_candles',
    tr: 'Doğum Günü Pastası',
    en: 'Birthday Cake',
    bg: '#FDF3EC',
  },
  {
    id: 'item_party_balloon_bunch',
    tr: 'Şenlik Balonları',
    en: 'Party Balloons',
    bg: '#EEF5FA',
  },
  {
    id: 'item_story_wheel_spinner',
    tr: 'Masal Çarkı',
    en: 'Story Wheel',
    bg: '#F8EFF6',
  },
  {
    id: 'item_celebration_confetti',
    tr: 'Kutlama Konfetisi',
    en: 'Celebration Confetti',
    bg: '#FFF7E4',
  },
];

export const STORY_WHEEL_PROMPTS_6 = [
  'Kayıp yıldız haritasını güneşli bahçede buldular!',
  'Fırında pişen dev çilekli pastayı tüm kasabayla paylaştılar!',
  'Yavru kirpinin ayağına sevgiyle yumuşacık bir yara bandı taktılar!',
  'Renkli yelkenliyle gökkuşağının altından şarkı söyleyerek geçtiler!',
  'Yağmur sonrası çıkan su birikintisinde kâğıt gemiler yüzdürdüler!',
  'Doğum günü şenliğinde üç dilek tutup neşeyle dans ettiler!',
];

export function renderTheaterPartySceneSvg(sceneId, uid = 'p62') {
  const f = paperFilter(`${uid}_${sceneId}`);

  if (sceneId === 'scene_birthday_garden_party') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bahçe Doğum Günü Şenliği">
  <defs>
    ${f}
    <linearGradient id="${uid}_gardensky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9EEF8"/>
      <stop offset="68%" stop-color="#FFF7E8"/>
      <stop offset="100%" stop-color="#F8EBD4"/>
    </linearGradient>
    <linearGradient id="${uid}_lawn" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#A8CFA1"/>
      <stop offset="100%" stop-color="#7EA97E"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <rect width="1280" height="720" fill="url(#${uid}_gardensky)"/>
    <!-- Garden Bunting Garlands -->
    <path d="M40 86 Q340 170 640 94 Q940 170 1240 86" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
    <polygon points="150,108 190,164 226,118" fill="${C.pink}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="285,124 325,180 362,128" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="430,126 468,180 508,118" fill="${C.blue}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="772,118 812,180 850,126" fill="${C.green}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="918,128 955,180 995,124" fill="${C.orange}" stroke="${C.ink}" stroke-width="4"/>
    <polygon points="1054,118 1090,164 1130,108" fill="${C.purple}" stroke="${C.ink}" stroke-width="4"/>
    <!-- Floating Pastel Balloons -->
    <line x1="155" y1="305" x2="170" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="155" cy="250" rx="46" ry="56" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1125" y1="305" x2="1110" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1125" cy="250" rx="46" ry="56" fill="${C.blue}" stroke="${C.ink}" stroke-width="5"/>
    <line x1="1045" y1="265" x2="1068" y2="480" stroke="${C.ink}" stroke-width="3.5"/>
    <ellipse cx="1045" cy="215" rx="38" ry="48" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Garden Meadow -->
    <path d="M0 440 Q320 385 640 435 T1280 420 L1280 720 L0 720 Z" fill="url(#${uid}_lawn)" stroke="${C.ink}" stroke-width="6"/>
    <!-- Warm Festive Picnic Table -->
    <rect x="260" y="510" width="760" height="210" rx="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
    <path d="M260 555 Q315 588 370 555 T480 555 T590 555 T700 555 T810 555 T920 555 T1020 555 L1020 510 L260 510 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5"/>
    <!-- Soft Confetti Dots -->
    <circle cx="470" cy="260" r="9" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="790" cy="245" r="8" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>
    <circle cx="640" cy="215" r="10" fill="${C.green}" stroke="${C.ink}" stroke-width="2.5"/>
  </g>
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Kadife Kukla Tiyatrosu Sahnesi">
  <defs>
    ${f}
    <linearGradient id="${uid}_stagebg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#2A3356"/>
      <stop offset="100%" stop-color="#484C7A"/>
    </linearGradient>
    <linearGradient id="${uid}_woodstage" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9B186"/>
      <stop offset="100%" stop-color="#B07D56"/>
    </linearGradient>
  </defs>
  <g filter="url(#${uid}_${sceneId}_paper)">
    <!-- Starry Night Backdrop inside Theater -->
    <rect width="1280" height="720" fill="url(#${uid}_stagebg)"/>
    <circle cx="640" cy="250" r="180" fill="${C.yellow}" opacity="0.14"/>
    <polygon points="460,180 468,198 488,200 473,212 478,230 460,220 442,230 447,212 432,200 452,198" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <polygon points="820,170 828,188 848,190 833,202 838,220 820,210 802,220 807,202 792,190 812,188" fill="#FFF4C2" stroke="${C.ink}" stroke-width="3"/>
    <circle cx="640" cy="150" r="7" fill="#FFFDF8"/>
    <!-- Warm Wooden Puppet Stage Floor -->
    <rect x="0" y="515" width="1280" height="205" fill="url(#${uid}_woodstage)" stroke="${C.ink}" stroke-width="6"/>
    <line x1="0" y1="560" x2="1280" y2="560" stroke="${C.ink}" stroke-width="4" opacity="0.35"/>
    <!-- Left & Right Velvet Terracotta Curtains -->
    <path d="M0 0 L285 0 C255 180 215 360 155 520 L0 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <path d="M1280 0 L995 0 C1025 180 1065 360 1125 520 L1280 520 Z" fill="${C.crimson}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Curtain Ties -->
    <path d="M105 335 Q185 360 220 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <path d="M1175 335 Q1095 360 1060 320" fill="none" stroke="${C.yellow}" stroke-width="14" stroke-linecap="round"/>
    <!-- Top Scalloped Velvet Valance -->
    <path d="M0 0 L1280 0 L1280 95 Q1170 150 1060 95 Q950 150 840 95 Q740 150 640 95 Q540 150 440 95 Q330 150 220 95 Q110 150 0 95 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="6"/>
    <!-- Golden Stage Arch Rim -->
    <circle cx="640" cy="82" r="22" fill="${C.yellow}" stroke="${C.ink}" stroke-width="5"/>
  </g>
</svg>`;
}

export function renderPuppetActorSvg(actorId, uid = 'p62a') {
  const actor = PUPPET_ACTORS_4.find((a) => a.id === actorId) || PUPPET_ACTORS_4[0];
  const f = paperFilter(`${uid}_${actor.id}`);
  let body = '';

  if (actor.id === 'actor_astronaut_bobo') {
    body = `
      <!-- Wooden Puppet Stick -->
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Space Suit Body -->
      <rect x="106" y="182" width="108" height="72" rx="28" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <rect x="136" y="202" width="48" height="28" rx="8" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="152" cy="216" r="5" fill="${C.yellow}"/>
      <circle cx="168" cy="216" r="5" fill="${C.red}"/>
      <!-- Bear Ears & Glass Space Helmet -->
      <circle cx="110" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="210" cy="88" r="20" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="128" r="66" fill="#DCEFF9" opacity="0.65" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="160" cy="130" r="46" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="160" cy="144" rx="20" ry="15" fill="#F2D7B6"/>
      <circle cx="144" cy="122" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="122" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="138" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 150 Q160 158 170 150" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 96 Q130 78 156 76" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`;
  } else if (actor.id === 'actor_chef_bobo') {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Chef Apron & Scarf -->
      <rect x="108" y="184" width="104" height="70" rx="26" fill="#FFFDF8" stroke="${C.ink}" stroke-width="6"/>
      <path d="M126 186 L160 206 L194 186" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Wooden Spoon -->
      <line x1="226" y1="150" x2="210" y2="226" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="228" cy="144" rx="14" ry="19" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Bobo Head -->
      <circle cx="114" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="206" cy="110" r="19" fill="${C.bobo}" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="160" cy="138" r="48" fill="${C.bobo}" stroke="${C.ink}" stroke-width="6"/>
      <!-- Puffy Chef Hat -->
      <path d="M118 96 Q104 62 134 62 Q146 42 174 56 Q204 52 204 82 Q212 96 198 104 L122 104 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <ellipse cx="160" cy="152" rx="20" ry="14" fill="#F2D7B6"/>
      <circle cx="144" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="176" cy="132" r="5.5" fill="${C.ink}"/>
      <ellipse cx="160" cy="146" rx="6" ry="4.5" fill="${C.ink}"/>
      <path d="M150 158 Q160 166 170 158" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (actor.id === 'actor_vet_pipo') {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Vet Mint Coat & Stethoscope -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="#E3F4EA" stroke="${C.ink}" stroke-width="6"/>
      <path d="M134 188 C134 224 186 224 186 188" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="160" cy="226" r="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Tall Bunny Ears -->
      <ellipse cx="134" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="134" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <ellipse cx="186" cy="76" rx="16" ry="38" fill="${C.pipo}" stroke="${C.ink}" stroke-width="5.5"/>
      <ellipse cx="186" cy="78" rx="8" ry="24" fill="${C.pink}"/>
      <!-- Pipo Head -->
      <circle cx="160" cy="140" r="48" fill="${C.pipo}" stroke="${C.ink}" stroke-width="6"/>
      <circle cx="143" cy="132" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="132" r="5.5" fill="${C.ink}"/>
      <polygon points="154,144 166,144 160,152" fill="${C.pink}" stroke="${C.ink}" stroke-width="3.5"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    body = `
      <rect x="152" y="246" width="16" height="54" rx="7" fill="${C.woodLight}" stroke="${C.ink}" stroke-width="4.5"/>
      <!-- Striped Sailor Coat -->
      <rect x="108" y="186" width="104" height="68" rx="26" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <line x1="112" y1="212" x2="208" y2="212" stroke="#FFFDF8" stroke-width="8"/>
      <line x1="112" y1="232" x2="208" y2="232" stroke="#FFFDF8" stroke-width="8"/>
      <!-- Fox Ears & Captain Cap -->
      <polygon points="108,118 118,68 148,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <polygon points="212,118 202,68 172,104" fill="${C.lulu}" stroke="${C.ink}" stroke-width="5.5" stroke-linejoin="round"/>
      <circle cx="160" cy="142" r="48" fill="${C.lulu}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M124 148 Q160 182 196 148 L190 176 Q160 192 130 176 Z" fill="#FFFDF8"/>
      <!-- Captain Cap -->
      <path d="M120 100 Q160 72 200 100 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <rect x="122" y="96" width="76" height="14" rx="6" fill="#2A395D" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="88" r="6" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="143" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="177" cy="136" r="5.5" fill="${C.ink}"/>
      <circle cx="160" cy="149" r="5.5" fill="${C.ink}"/>
      <path d="M148 160 Q160 169 172 160" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${actor.nameTr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${actor.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${actor.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${body}
  </g>
</svg>`;
}

export function renderPartyStageItemSvg(itemId, litCandles = 3, uid = 'p62i') {
  const item = PARTY_STAGE_ITEMS_4.find((i) => i.id === itemId) || PARTY_STAGE_ITEMS_4[0];
  const f = paperFilter(`${uid}_${item.id}`);
  let art = '';

  if (item.id === 'item_birthday_cake_candles') {
    const candleXs = [118, 160, 202];
    const candles = candleXs
      .map((cx, i) => {
        const isLit = i < litCandles;
        const flame = isLit
          ? `<path d="M${cx} 60 C${cx + 12} 76 ${cx + 10} 92 ${cx} 96 C${cx - 10} 92 ${cx - 12} 76 ${cx} 60 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3.5"/>
             <circle cx="${cx}" cy="84" r="4.5" fill="${C.orange}"/>`
          : `<path d="M${cx} 84 Q${cx + 6} 72 ${cx - 4} 62" fill="none" stroke="#9B928A" stroke-width="4" stroke-linecap="round" opacity="0.65"/>`;
        return `${flame}
          <rect x="${cx - 9}" y="98" width="18" height="44" rx="6" fill="${i === 1 ? C.blue : i === 0 ? C.pink : C.green}" stroke="${C.ink}" stroke-width="4.5"/>`;
      })
      .join('');

    art = `
      ${candles}
      <!-- Cake Base & Creamy Frosting -->
      <rect x="74" y="142" width="172" height="98" rx="22" fill="#F8D8B0" stroke="${C.ink}" stroke-width="6.5"/>
      <path d="M74 162 Q102 186 130 162 Q160 188 190 162 Q218 186 246 162 L246 146 A16 16 0 0 0 230 138 L90 138 A16 16 0 0 0 74 146 Z" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <circle cx="118" cy="204" r="7" fill="${C.pink}"/>
      <circle cx="160" cy="212" r="7" fill="${C.yellow}"/>
      <circle cx="202" cy="204" r="7" fill="${C.blue}"/>
      <!-- Cake Plate -->
      <ellipse cx="160" cy="248" rx="108" ry="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>`;
  } else if (item.id === 'item_party_balloon_bunch') {
    art = `
      <path d="M112 186 Q130 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 174 L160 266" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M208 186 Q190 232 160 264" fill="none" stroke="${C.ink}" stroke-width="4.5"/>
      <ellipse cx="112" cy="138" rx="38" ry="48" fill="${C.pink}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="208" cy="138" rx="38" ry="48" fill="${C.blue}" stroke="${C.ink}" stroke-width="6"/>
      <ellipse cx="160" cy="116" rx="44" ry="54" fill="${C.yellow}" stroke="${C.ink}" stroke-width="6"/>
      <path d="M144 90 Q154 78 168 82" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>`;
  } else if (item.id === 'item_story_wheel_spinner') {
    art = `
      <circle cx="160" cy="164" r="92" fill="#FFFDF8" stroke="${C.ink}" stroke-width="7"/>
      <path d="M160 164 L160 72 A92 92 0 0 1 252 164 Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L252 164 A92 92 0 0 1 160 256 Z" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L160 256 A92 92 0 0 1 68 164 Z" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <path d="M160 164 L68 164 A92 92 0 0 1 160 72 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="160" cy="164" r="22" fill="#FFFDF8" stroke="${C.ink}" stroke-width="5.5"/>
      <polygon points="160,52 174,80 146,80" fill="${C.red}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>`;
  } else {
    art = `
      <!-- Celebration Confetti Burst -->
      <polygon points="104,232 160,132 216,232" fill="${C.red}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <line x1="126" y1="194" x2="194" y2="194" stroke="${C.yellow}" stroke-width="10"/>
      <polygon points="160,64 170,86 194,88 176,104 180,126 160,114 140,126 144,104 126,88 150,86" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="94" cy="108" r="14" fill="${C.blue}" stroke="${C.ink}" stroke-width="4.5"/>
      <circle cx="228" cy="112" r="13" fill="${C.green}" stroke="${C.ink}" stroke-width="4.5"/>
      <rect x="86" y="152" width="22" height="12" rx="5" fill="${C.pink}" stroke="${C.ink}" stroke-width="4" transform="rotate(-24 97 158)"/>
      <rect x="216" y="154" width="22" height="12" rx="5" fill="${C.purple}" stroke="${C.ink}" stroke-width="4" transform="rotate(24 227 160)"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${item.tr}">
  <defs>${f}</defs>
  <g filter="url(#${uid}_${item.id}_paper)">
    <rect x="14" y="14" width="292" height="292" rx="44" fill="${item.bg}" stroke="${C.ink}" stroke-width="6"/>
    ${art}
  </g>
</svg>`;
}

export function playStagePartyCue(type = 'curtain') {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const seq =
      type === 'celebrate'
        ? [523.25, 659.25, 783.99, 1046.5]
        : type === 'candle'
          ? [659.25, 587.33]
          : type === 'wheel'
            ? [440, 523.25, 587.33, 659.25]
            : [392.0, 523.25, 659.25];
    seq.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'celebrate' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.32);
    });
  } catch {
    // Graceful no-op
  }
}

export const PACK62_THEATER_PARTY = {
  id: '62-kukla-tiyatrosu-meslek-ve-dogum-gunu-v2',
  title: 'Kukla Tiyatrosu, Meslekler & Doğum Günü Şenliği UI Seti v2',
  scenes: THEATER_PARTY_SCENES_2,
  actors: PUPPET_ACTORS_4,
  items: PARTY_STAGE_ITEMS_4,
  storyPrompts: STORY_WHEEL_PROMPTS_6,
};
