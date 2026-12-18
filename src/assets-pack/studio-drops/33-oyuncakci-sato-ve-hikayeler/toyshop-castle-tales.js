/**
 * Paket 33 — Bobo'nun Oyuncakçı Dükkânı, Masal Şatosu & 6 Yeni Hikâye (16 SVG)
 * 4 klasik oyuncak + 4 masal şatosu öğesi + 2 adet 16:9 sahne + 6 yeni 4-sahneli hikâye kapağı.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function softFace(cx, cy, sep = 14) {
  return `
    <circle cx="${cx - sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx - sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <circle cx="${cx + sep}" cy="${cy}" r="5" fill="${C}"/>
    <circle cx="${cx + sep + 1.5}" cy="${cy - 1.5}" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="${cx - sep - 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <ellipse cx="${cx + sep + 8}" cy="${cy + 9}" rx="7" ry="4" fill="#F4A5AE" opacity="0.6"/>
    <path d="M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 19} ${cx + 8} ${cy + 10}" fill="none" stroke="${C}" stroke-width="3.2" stroke-linecap="round"/>
  `;
}

/** @type {const} */
export const CLASSIC_TOYS_4 = [
  {
    id: 'rocking_horse',
    tr: 'Ahşap Sallanan At',
    en: 'Wooden Rocking Horse',
    cheerTr: 'Tıkır tıkır öne arkaya sallanalım, dıgıdık!',
    accent: '#C98E62',
    noteFreq: 523.25,
  },
  {
    id: 'plush_teddy',
    tr: 'Yumuşacık Peluş Ayı',
    en: 'Cuddly Teddy Bear',
    cheerTr: 'Kocaman sıcacık bir peluş sarılması!',
    accent: '#C28A5B',
    noteFreq: 587.33,
  },
  {
    id: 'spinning_top',
    tr: 'Renkli Ahşap Topaç',
    en: 'Rainbow Spinning Top',
    cheerTr: 'Vııızzz! Topaç gökkuşağı gibi dönüyor!',
    accent: '#E86F5C',
    noteFreq: 659.25,
  },
  {
    id: 'music_box',
    tr: 'Kurmalı Müzik Kutusu',
    en: 'Wind-Up Music Box',
    cheerTr: 'Anahtarı çevir, tatlı ninni melodisi başlasın!',
    accent: '#9D88D6',
    noteFreq: 783.99,
  },
];

/** @type {const} */
export const CASTLE_ITEMS_4 = [
  {
    id: 'friendly_dragon',
    tr: 'Dost Minik Ejderha',
    en: 'Friendly Little Dragon',
    cheerTr: 'Ateş değil, rengârenk sabun köpüğü üflüyorum!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'star_paper_crown',
    tr: 'Yıldızlı Kâğıt Taç',
    en: 'Starry Paper Crown',
    cheerTr: 'Hayal gücünün kralı ve kraliçesi sensin!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
  {
    id: 'cloud_cape',
    tr: 'Sihirli Bulut Pelerini',
    en: 'Magic Cloud Cape',
    cheerTr: 'Pelerini takınca iyilik kahramanına dönüşürüz!',
    accent: '#78B7DC',
    noteFreq: 783.99,
  },
  {
    id: 'wish_lantern',
    tr: 'Parlayan Dilek Feneri',
    en: 'Glowing Wish Lantern',
    cheerTr: 'Güzel bir dilek tut, fener yıldızlara uçsun!',
    accent: '#F2A459',
    noteFreq: 880.0,
  },
];

/** @type {const} */
export const WONDERLAND_SCENES_2 = [
  {
    id: 'wooden_toyshop_window',
    tr: 'Ahşap Oyuncakçı Vitrini',
    en: 'Wooden Toyshop Window',
    mood: 'day',
    descTr: 'Sıcak ışıklı ahşap raflarda sallanan at, topaç ve müzik kutusu seni bekliyor.',
  },
  {
    id: 'cloud_castle_courtyard',
    tr: 'Bulutlu Masal Şatosu Avlusu',
    en: 'Cloud Castle Courtyard',
    mood: 'twilight',
    descTr: 'Pastel kuleler ve dost ejderhayla barışçıl masal şatosu avlusu.',
  },
];

/**
 * 6 yeni 4-sahneli neşeli hikâye (Paket 31 Kış + Paket 32 Bahçe + Paket 33 Oyuncakçı & Şato)
 */
export const WONDERLAND_TALES_6 = [
  {
    id: 'snowman_missing_carrot',
    titleTr: 'Kardan Adamın Gülümseyen Havucu',
    titleEn: 'The Snowman’s Smiling Carrot',
    theme: 'winter',
    accent: '#6FA9DC',
    heroCue: 'Bobo, Pipo ve Yavru Penguen',
    coverMotif: 'snowman',
    choices: [
      { id: 'scarf_warm', labelTr: 'Kırmızı Atkıyı Sar', rewardTr: 'Kardan adam sıcacık gülümsedi!' },
      { id: 'beanie_hop', labelTr: 'Ponponlu Bereyi Tak', rewardTr: 'Ponpon kar altında zıpladı!' },
    ],
    scenes: [
      {
        title: 'Karlı Sabah',
        age34: 'Pencereden bembeyaz kar yağıyor! Bobo hemen eldivenlerini giydi.',
        age57: 'Sabah kasaba pamuk gibi karla kaplanmıştı. Bobo ve Pipo bahçede dev bir kardan adam yapmaya karar verdi.',
        dialogue: 'Bobo: "Yuvarlayalım Pipo! Kocaman bir kartopu geliyor!"',
        actionHint: 'Kartopuna dokun ve büyüt',
      },
      {
        title: 'Havuç Nerede?',
        age34: 'Kardan adam hazır ama burnu yok! Penguen Pingu minik bir havuç getirdi.',
        age57: 'İki beyaz küre üst üste kondu ama havuç burun kayıptı. Tam o sırada paytak adımlarla Penguen Pingu çıkageldi.',
        dialogue: 'Pingu: "Mutfaktan en turuncu havucu ben getirdim!"',
        actionHint: 'Havuç burnu yerine yerleştir',
      },
      {
        title: 'Sıcak Kakao Molası',
        age34: 'Lulu herkese marşmelovlu sıcak kakao getirdi. Elleri hemen ısındı.',
        age57: 'Kardan adamın atkısı ve beresi takılınca Lulu buharı tüten tarçınlı sıcak kakao kupalarını dağıttı.',
        dialogue: 'Lulu: "Önce üfle, sonra yudumla! Mmm, harika!"',
        actionHint: 'Kakao kupasına dokun ve buhar çıkar',
      },
      {
        title: 'Kar Dansı',
        age34: 'Kardan adam gülümsüyor, herkes kar altında neşeyle zıplıyor!',
        age57: 'Akşam fenerleri yanarken dört dost kardan adamın etrafında el ele dönüp neşeli bir kış şarkısı söyledi.',
        dialogue: 'Pipo: "Kış mevsimi arkadaşlarla çok sıcacık!"',
        actionHint: 'Kristal kar tanesini parlat',
      },
    ],
  },
  {
    id: 'aurora_skating_night',
    titleTr: 'Kuzey Işıkları Altında Paten',
    titleEn: 'Skating Under the Northern Lights',
    theme: 'winter',
    accent: '#86BFE0',
    heroCue: 'Bobo, Toto ve Kar Baykuşu',
    coverMotif: 'aurora',
    choices: [
      { id: 'slow_glide', labelTr: 'Yavaşça El Ele Kay', rewardTr: 'Buz üstünde yıldız izi çıktı!' },
      { id: 'sled_ride', labelTr: 'Kırmızı Kızakla Süzül', rewardTr: 'Toto kahkahalarla kaydı!' },
    ],
    scenes: [
      {
        title: 'Parlayan Gökyüzü',
        age34: 'Gökyüzünde yeşil ve mor ışıklar dans ediyor! Çok güzel!',
        age57: 'Akşam gökyüzünde pastel yeşil ve lila kuzey ışıkları belirince Kar Baykuşu dostlarını buz pistine davet etti.',
        dialogue: 'Kar Baykuşu: "Hu-huu! Gökyüzü bugün resim defteri gibi!"',
        actionHint: 'Kuzey ışıklarına dokun',
      },
      {
        title: 'Toto’nun İlk Adımı',
        age34: 'Toto paten giydi ama biraz çekindi. Bobo elini tuttu.',
        age57: 'Kaplumbağa Toto buzda kaymaktan biraz çekiniyordu. Bobo gülümseyip kırmızı ahşap kızağı getirdi.',
        dialogue: 'Bobo: "Önce kızakla ısınalım, sonra el ele kayarız Toto!"',
        actionHint: 'Kızağı yumuşakça it',
      },
      {
        title: 'Buzda Çiçek Deseni',
        age34: 'Sııızz! Bobo ve Toto buzun üstünde büyük bir kalp çizdi.',
        age57: 'Toto cesaretini toplayıp Bobo’nun elini tuttu; birlikte yavaşça dönerek buzda kocaman bir yıldız çizdiler.',
        dialogue: 'Toto: "Vay canına! Yavaşça denemek çok keyifliymiş!"',
        actionHint: 'Patenle yıldız çiz',
      },
      {
        title: 'Yıldız Kurabiye Ödülü',
        age34: 'Herkes tarçınlı yıldız kurabiyesini paylaşıp gülümsedi.',
        age57: 'Paten keyfi bitince kar küresini sallayıp sıcacık tarçınlı kurabiyelerini paylaştılar.',
        dialogue: 'Bobo: "Yeni bir şey denediğin için alkışlar Toto’ya!"',
        actionHint: 'Yıldız kurabiyeyi paylaş',
      },
    ],
  },
  {
    id: 'ladybug_seven_spots',
    titleTr: 'Uğur Böceğinin Kayıp Benekleri',
    titleEn: 'Ladybug’s Lost Spots',
    theme: 'meadow',
    accent: '#E46A5D',
    heroCue: 'Bobo, Pipo ve Uğur Böceği',
    coverMotif: 'ladybug',
    choices: [
      { id: 'count_daisy', labelTr: 'Papatyada Ara', rewardTr: 'İki minik benek papatyada gülümsedi!' },
      { id: 'count_leaf', labelTr: 'Yaprak Şemsiyeye Bak', rewardTr: 'Çiğ damlası benekleri parlattı!' },
    ],
    scenes: [
      {
        title: 'Sabah Çayırı',
        age34: 'Uğur böceği yaprakta oturuyor. "Beneklerimi sayalım mı?" dedi.',
        age57: 'Güneşli papatya çayırında minik uğur böceği sabah çiğinde yıkanırken beneklerinin sayısını karıştırdı.',
        dialogue: 'Uğur Böceği: "Bir, iki, üç... Acaba diğer beneklerim nerede?"',
        actionHint: 'Uğur böceğine dokun',
      },
      {
        title: 'Papatya & Bal Arısı',
        age34: 'Bal arısı vızıldayıp geldi: "Çiçeklere birlikte bakalım!"',
        age57: 'Çizgili Bal Arısı ve Bobo çiçeklerin arasına bakıp neşeyle saymaya başladılar.',
        dialogue: 'Bal Arısı: "Vızzz! Sırtındaki tüm benekler yerli yerinde!"',
        actionHint: 'Papatyayı salla',
      },
      {
        title: 'Çiğ Damlası Aynası',
        age34: 'Parlak su damlasına baktılar! Bütün benekler parlıyordu.',
        age57: 'Bobo parlak bir çiğ damlasını ayna gibi tutunca uğur böceği tüm sevimli beneklerini görüp kıkırdadı.',
        dialogue: 'Bobo: "Bak! Hiçbiri kaybolmamış, hepsi ışıl ışıl!"',
        actionHint: 'Çiğ damlasına dokun',
      },
      {
        title: 'Mantar Evde Şenlik',
        age34: 'Tüm çayır dostları mantar evin önünde oyun oynadı!',
        age57: 'Uğur böceği, arı ve salyangoz mantar evin önünde bal peteği ikramıyla neşeli bir bahçe şenliği yaptı.',
        dialogue: 'Pipo: "Doğadaki her minik dost çok değerli!"',
        actionHint: 'Mantar evin kapısını çal',
      },
    ],
  },
  {
    id: 'firefly_lantern_parade',
    titleTr: 'Ateşböceğinin Işıklı Geçidi',
    titleEn: 'The Firefly Lantern Parade',
    theme: 'meadow',
    accent: '#78B979',
    heroCue: 'Bobo, Lulu ve Altın Ateşböceği',
    coverMotif: 'firefly',
    choices: [
      { id: 'butterfly_dance', labelTr: 'Kelebekle Süzül', rewardTr: 'Kelebekler ışıklı halkalar çizdi!' },
      { id: 'snail_song', labelTr: 'Salyangozla Yavaş Yürü', rewardTr: 'Salyangoz alkışla gülümsedi!' },
    ],
    scenes: [
      {
        title: 'Yonca Akşamı',
        age34: 'Güneş uyudu, çayırda minik sarı ışıklar yanmaya başladı!',
        age57: 'Akşam serinliğinde yonca tarlasında altın fenerli ateşböceği yolu göstermek için ışık yaktı.',
        dialogue: 'Ateşböceği: "Karanlıktan korkma, minik ışığım burada!"',
        actionHint: 'Ateşböceğini parlat',
      },
      {
        title: 'Salyangozun Hızı',
        age34: 'Salyangoz yavaşça geliyor. "Beni beklediğiniz için teşekkürler!"',
        age57: 'Zıplayan Çekirge hemen öne fırlamıştı ama Lulu durup spiralli salyangozu beklemeyi önerdi.',
        dialogue: 'Lulu: "Hep birlikte aynı ritimde yürürsek daha eğlenceli!"',
        actionHint: 'Salyangozu alkışla',
      },
      {
        title: 'Gözlemle ve Özgür Bırak',
        age34: 'Bobo büyüteçle kelebeğe baktı, sonra ona el salladı!',
        age57: 'Bobo gözlem kavanozunu açıp ateşböceğine yakından hayranlıkla baktıktan sonra gökyüzüne uğurladı.',
        dialogue: 'Bobo: "Doğadaki tüm dostlar özgür olunca en mutlu!"',
        actionHint: 'Kavanoz kapağını aç',
      },
      {
        title: 'Işıklı Ninni',
        age34: 'Ateşböcekleri gökyüzünde kalp çizip herkese iyi geceler diledi.',
        age57: 'Yüzlerce minik altın ışık yoncaların üstünde süzülerek ormana huzurlu bir iyi geceler selamı verdi.',
        dialogue: 'Toto: "İyi geceler minik ışık dostları!"',
        actionHint: 'Yıldız ışıklarını yak',
      },
    ],
  },
  {
    id: 'wooden_toyshop_symphony',
    titleTr: 'Oyuncakçı Dükkânında Müzik Kutusu',
    titleEn: 'The Music Box in the Toyshop',
    theme: 'toyshop',
    accent: '#C98E62',
    heroCue: 'Bobo, Pipo ve Peluş Ayı',
    coverMotif: 'toyshop',
    choices: [
      { id: 'spin_top', labelTr: 'Renkli Topacı Çevir', rewardTr: 'Topaç gökkuşağı halkası çizdi!' },
      { id: 'rock_horse', labelTr: 'Sallanan Ata Bin', rewardTr: 'Tıkır tıkır neşeli ritim başladı!' },
    ],
    scenes: [
      {
        title: 'Sıcak Vitrin',
        age34: 'Oyuncakçı dükkânında ahşap at, topaç ve yumuşak ayı var!',
        age57: 'Kasabanın en sıcak ışıklı ahşap oyuncakçısında Bobo ve Pipo kurmalı müzik kutusunu keşfetti.',
        dialogue: 'Bobo: "Bak Pipo! Anahtarı çevirince ne çalacak acaba?"',
        actionHint: 'Müzik kutusunu kur',
      },
      {
        title: 'Topaç & Sallanan At',
        age34: 'Topaç vııızz diye döndü! Sallanan at tıkır tıkır eşlik etti.',
        age57: 'Müzik kutusundan kristal notalar yükselirken renkli topaç dönmeye, sallanan at ritim tutmaya başladı.',
        dialogue: 'Pipo: "Bütün oyuncaklar birlikte konser veriyor!"',
        actionHint: 'Topacı döndür',
      },
      {
        title: 'Paylaşma Sırası',
        age34: 'Bobo peluş ayıyı Toto’ya verdi, sonra sırayla oynadılar.',
        age57: 'Herkes aynı anda peluş ayıya sarılmak isteyince Bobo neşeli bir "sıra bende, sıra sende" oyunu başlattı.',
        dialogue: 'Bobo: "Paylaşınca oyuncaklar iki kat eğlenceli oluyor!"',
        actionHint: 'Peluş ayıya sarıl',
      },
      {
        title: 'Oyuncakları Toplama Dansı',
        age34: 'Oyun bitti! Şarkı söyleyerek her oyuncağı rafına koydular.',
        age57: 'Müzik kutusu son notasını çalarken dört dost güle oynaya tüm oyuncakları ahşap raflarına yerleştirdi.',
        dialogue: 'Lulu: "Düzenli raf, yarınki oyun için hazır demek!"',
        actionHint: 'Oyuncakları rafa diz',
      },
    ],
  },
  {
    id: 'bubble_dragon_castle',
    titleTr: 'Köpük Üfleyen Dost Ejderha',
    titleEn: 'The Bubble-Blowing Friendly Dragon',
    theme: 'castle',
    accent: '#9D88D6',
    heroCue: 'Bobo, Lulu ve Minik Ejderha',
    coverMotif: 'dragon',
    choices: [
      { id: 'wear_crown', labelTr: 'Yıldızlı Tacı Tak', rewardTr: 'Avluda yıldız köpükleri uçtu!' },
      { id: 'fly_lantern', labelTr: 'Dilek Fenerini Uçur', rewardTr: 'Şato kuleleri altın gibi parladı!' },
    ],
    scenes: [
      {
        title: 'Bulutlu Şato Kapısı',
        age34: 'Pastel renkli masal şatosunda yeşil, sevimli bir ejderha yaşıyor!',
        age57: 'Bulutların üstündeki masal şatosuna gelen Bobo ve dostları, utangaç ama çok tatlı yeşil ejderhayla tanıştı.',
        dialogue: 'Ejderha: "Merhaba! Ben ateş değil, sabun köpüğü üflüyorum!"',
        actionHint: 'Dost ejderhaya el salla',
      },
      {
        title: 'Dev Gökkuşağı Köpükleri',
        age34: 'Püüüff! Ejderha kocaman renkli köpükler üfledi, hepsi zıpladı!',
        age57: 'Minik ejderha derin bir nefes alıp üfleyince şato avlusunu gökkuşağı parıltılı dev köpükler kapladı.',
        dialogue: 'Lulu: "Vay canına! Bu köpükler bulut gibi süzülüyor!"',
        actionHint: 'Köpüklere dokun ve patlat',
      },
      {
        title: 'İyilik Pelerini & Taç',
        age34: 'Bobo kâğıt tacını ejderhayla paylaştı. Ejderha çok sevindi!',
        age57: 'Bobo kendi yaptığı yıldızlı kâğıt tacı ve bulut pelerinini paylaşarak ejderhayı şatonun "Neşe Şövalyesi" ilan etti.',
        dialogue: 'Ejderha: "Farklı olmak meğer ne kadar güzelmiş!"',
        actionHint: 'Yıldızlı tacı tak',
      },
      {
        title: 'Dilek Feneri Akşamı',
        age34: 'Sıcak dilek feneri gökyüzüne yükseldi. Herkes mutlu uyudu!',
        age57: 'Masal şatosunun avlusundan yükselen dilek fenerleri tüm kasabaya sevgi ve huzur ışığı gönderdi.',
        dialogue: 'Bobo: "Hayal kurdukça her yer bir masal şatosu!"',
        actionHint: 'Dilek fenerini göğe bırak',
      },
    ],
  },
];

/**
 * @param {string} id
 */
export function getWonderlandTaleById(id) {
  return WONDERLAND_TALES_6.find((t) => t.id === id) || WONDERLAND_TALES_6[0];
}

/**
 * Web Audio ile kurmalı müzik kutusu / selesta melodisi çalar.
 * @param {number} [freq=659.25]
 */
export function playMusicBoxCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [freq, freq * 1.25, freq * 1.5, freq * 2];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.08 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.45);
    });
    setTimeout(() => ctx.close().catch(() => {}), 850);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'rocking_horse'|'plush_teddy'|'spinning_top'|'music_box'} toyId
 * @param {string} [uid='p33_toy']
 */
export function renderClassicToySvg(toyId, uid = 'p33_toy') {
  const id = `${uid}_${toyId}`;
  let art = '';

  if (toyId === 'rocking_horse') {
    art = `
      <ellipse cx="200" cy="340" rx="132" ry="16" fill="#EFE4D6" opacity="0.8"/>
      <!-- Sallanan kavisli taban -->
      <path d="M 68 292 Q 200 356 332 292" fill="none" stroke="#B67C52" stroke-width="18" stroke-linecap="round"/>
      <path d="M 68 292 Q 200 356 332 292" fill="none" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Bacaklar -->
      <path d="M 140 242 L 122 308 M 256 242 L 274 308" stroke="#C98E62" stroke-width="20" stroke-linecap="round"/>
      <path d="M 140 242 L 122 308 M 256 242 L 274 308" stroke="${C}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Kuyruk -->
      <path d="M 276 206 C 316 196 322 240 296 258 C 282 246 276 226 276 206 Z" fill="#F2E2C4" stroke="${C}" stroke-width="4.5"/>
      <!-- At gövdesi & boynu -->
      <path d="M 116 202 C 116 176 276 176 276 208 C 276 246 254 256 198 256 C 140 256 116 240 116 202 Z" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- Kırmızı eyer -->
      <path d="M 164 182 Q 198 214 234 182 L 228 220 Q 198 232 170 220 Z" fill="#E46F61" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Baş & Yele -->
      <path d="M 120 198 L 106 116 C 102 96 144 86 164 114 L 180 186 Z" fill="#D59B6D" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 110 116 C 74 126 70 154 98 162 L 126 156 Z" fill="#E3B387" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 148 106 Q 174 116 168 142 Q 186 154 176 178" fill="none" stroke="#F2E2C4" stroke-width="10" stroke-linecap="round"/>
      <circle cx="116" cy="126" r="5" fill="${C}"/>
      <circle cx="104" cy="144" r="6" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (toyId === 'plush_teddy') {
    art = `
      <ellipse cx="200" cy="342" rx="108" ry="18" fill="#EFE4D6" opacity="0.8"/>
      <!-- Kulaklar -->
      <circle cx="136" cy="108" r="28" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <circle cx="136" cy="108" r="14" fill="#E9C39D"/>
      <circle cx="264" cy="108" r="28" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <circle cx="264" cy="108" r="14" fill="#E9C39D"/>
      <!-- Kollar & Bacaklar -->
      <ellipse cx="116" cy="228" rx="28" ry="42" transform="rotate(24 116 228)" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="284" cy="228" rx="28" ry="42" transform="rotate(-24 284 228)" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="312" rx="34" ry="26" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="152" cy="314" rx="18" ry="14" fill="#E9C39D"/>
      <ellipse cx="248" cy="312" rx="34" ry="26" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="248" cy="314" rx="18" ry="14" fill="#E9C39D"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="254" rx="74" ry="70" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="260" rx="44" ry="42" fill="#E9C39D"/>
      <!-- Kırmızı papyon -->
      <path d="M 168 196 L 200 212 L 168 228 Z M 232 196 L 200 212 L 232 228 Z" fill="#E46F61" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="212" r="9" fill="#F2944B" stroke="${C}" stroke-width="4"/>
      <!-- Baş -->
      <circle cx="200" cy="146" r="64" fill="#C98E5E" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="166" rx="28" ry="22" fill="#F3D9BA"/>
      <ellipse cx="200" cy="158" rx="9" ry="6" fill="${C}"/>
      <path d="M 190 170 Q 200 180 210 170" fill="none" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="176" cy="138" r="5.5" fill="${C}"/>
      <circle cx="224" cy="138" r="5.5" fill="${C}"/>
      <ellipse cx="156" cy="154" rx="8" ry="4.5" fill="#F4A5AE" opacity="0.6"/>
      <ellipse cx="244" cy="154" rx="8" ry="4.5" fill="#F4A5AE" opacity="0.6"/>
    `;
  } else if (toyId === 'spinning_top') {
    art = `
      <ellipse cx="200" cy="340" rx="88" ry="15" fill="#EFE4D6" opacity="0.8"/>
      <!-- Tutamak -->
      <rect x="184" y="76" width="32" height="58" rx="14" fill="#D59B6D" stroke="${C}" stroke-width="5"/>
      <!-- Alt uç -->
      <path d="M 164 276 L 200 332 L 236 276 Z" fill="#D59B6D" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Gökkuşağı gövde -->
      <path d="M 88 188 C 88 134 312 134 312 188 C 312 246 254 294 200 294 C 146 294 88 246 88 188 Z" fill="#E86F5C" stroke="${C}" stroke-width="5"/>
      <path d="M 94 190 Q 200 214 306 190 L 296 226 Q 200 250 104 226 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <path d="M 116 244 Q 200 264 284 244 L 266 270 Q 200 286 134 270 Z" fill="#78B7DC" stroke="${C}" stroke-width="4.5"/>
      <!-- Dönüş hareket çizgileri -->
      <path d="M 64 172 Q 52 192 66 212 M 336 172 Q 348 192 334 212" fill="none" stroke="#9BB4C9" stroke-width="4.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="340" rx="118" ry="18" fill="#EAE3F5" opacity="0.8"/>
      <!-- Kurma anahtarı -->
      <line x1="286" y1="244" x2="326" y2="244" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="336" cy="230" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <circle cx="336" cy="258" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4.5"/>
      <!-- Müzik kutusu gövdesi -->
      <rect x="96" y="176" width="194" height="148" rx="22" fill="#9D88D6" stroke="${C}" stroke-width="5"/>
      <rect x="116" y="196" width="154" height="108" rx="14" fill="#C4B5EC" stroke="${C}" stroke-width="4"/>
      <!-- Üstünde dönen altın yıldız & notalar -->
      <line x1="193" y1="138" x2="193" y2="176" stroke="${C}" stroke-width="6" stroke-linecap="round"/>
      <path d="M 193 74 L 204 100 L 232 103 L 211 121 L 217 148 L 193 134 L 169 148 L 175 121 L 154 103 L 182 100 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="130" cy="116" r="8" fill="#EC8BA4" stroke="${C}" stroke-width="3.5"/>
      <line x1="138" y1="116" x2="138" y2="82" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="256" cy="122" r="8" fill="#78B7DC" stroke="${C}" stroke-width="3.5"/>
      <line x1="264" y1="122" x2="264" y2="88" stroke="${C}" stroke-width="4" stroke-linecap="round"/>
      ${softFace(193, 246, 16)}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${toyId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'friendly_dragon'|'star_paper_crown'|'cloud_cape'|'wish_lantern'} itemId
 * @param {string} [uid='p33_ci']
 */
export function renderCastleItemSvg(itemId, uid = 'p33_ci') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'friendly_dragon') {
    art = `
      <ellipse cx="200" cy="340" rx="114" ry="18" fill="#DDEBD6" opacity="0.8"/>
      <!-- Kanatlar -->
      <path d="M 128 214 C 72 152 62 212 96 244 C 110 256 128 242 136 232 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 272 214 C 328 152 338 212 304 244 C 290 256 272 242 264 232 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Kuyruk -->
      <path d="M 256 284 C 306 296 334 274 328 250 C 312 266 286 266 264 260 Z" fill="#78B979" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="252" rx="74" ry="74" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="264" rx="44" ry="48" fill="#DCEEC8"/>
      <path d="M 166 254 Q 200 264 234 254 M 168 280 Q 200 290 232 280" fill="none" stroke="#9AC894" stroke-width="4" stroke-linecap="round"/>
      <!-- Baş & minik boynuzlar -->
      <path d="M 166 96 L 154 70 L 182 88 Z M 234 96 L 246 70 L 218 88 Z" fill="#F7CE68" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="144" r="58" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 140, 16)}
      <!-- Sabun köpükleri -->
      <circle cx="98" cy="118" r="16" fill="#DDF3FC" stroke="#78B7DC" stroke-width="3.5"/>
      <circle cx="122" cy="90" r="10" fill="#FDE6F0" stroke="#EC8BA4" stroke-width="3"/>
    `;
  } else if (itemId === 'star_paper_crown') {
    art = `
      <ellipse cx="200" cy="316" rx="122" ry="18" fill="#F5EBD6" opacity="0.8"/>
      <path d="M 78 274 L 94 126 L 150 186 L 200 100 L 250 186 L 306 126 L 322 274 C 242 296 158 296 78 274 Z" fill="#F5C451" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 86 248 Q 200 272 314 248" fill="none" stroke="#FFF4CE" stroke-width="9" stroke-linecap="round"/>
      <!-- Taşlar -->
      <circle cx="94" cy="118" r="11" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="92" r="13" fill="#78B7DC" stroke="${C}" stroke-width="4"/>
      <circle cx="306" cy="118" r="11" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 200 176 L 208 196 L 228 198 L 212 212 L 216 232 L 200 222 L 184 232 L 188 212 L 172 198 L 192 196 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'cloud_cape') {
    art = `
      <ellipse cx="200" cy="340" rx="124" ry="18" fill="#DFEFF9" opacity="0.8"/>
      <!-- Pelerin kumaşı -->
      <path d="M 146 116 L 254 116 L 318 308 C 254 328 146 328 82 308 Z" fill="#78B7DC" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Bulut & yıldız desenleri -->
      <path d="M 156 226 C 156 206 184 200 198 212 C 212 196 248 202 252 224 C 266 226 266 248 246 248 L 166 248 C 152 248 150 234 156 226 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
      <circle cx="152" cy="172" r="8" fill="#FCE29C"/>
      <circle cx="250" cy="178" r="7" fill="#FCE29C"/>
      <circle cx="204" cy="284" r="9" fill="#FCE29C"/>
      <!-- Yaka & yıldız toka -->
      <path d="M 134 104 Q 200 134 266 104 L 256 132 Q 200 160 144 132 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="200" cy="136" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <!-- Işık halesi -->
      <circle cx="200" cy="186" r="118" fill="#FCE59B" opacity="0.4"/>
      <path d="M 122 174 C 122 92 278 92 278 174 L 252 272 C 234 282 166 282 148 272 Z" fill="#F5AC62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="200" cy="184" rx="54" ry="70" fill="#FFE8A3" opacity="0.8"/>
      <ellipse cx="200" cy="272" rx="52" ry="12" fill="#D47E44" stroke="${C}" stroke-width="4.5"/>
      <!-- Yıldız kesikleri & püskül -->
      <path d="M 200 140 L 208 160 L 228 162 L 212 176 L 216 196 L 200 186 L 184 196 L 188 176 L 172 162 L 192 160 Z" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 200 284 L 200 326 M 188 300 L 182 332 M 212 300 L 218 332" stroke="#E86F5C" stroke-width="5" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'wooden_toyshop_window'|'cloud_castle_courtyard'} sceneId
 * @param {string} [uid='p33_sc']
 */
export function renderWonderlandSceneSvg(sceneId, uid = 'p33_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'wooden_toyshop_window') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ahşap Oyuncakçı Vitrini">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DF"/>
          <stop offset="100%" stop-color="#F6E3C3"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_bg)"/>
        <!-- Kırmızı-krem tente -->
        <path d="M 0 0 L 1280 0 L 1280 118 Q 1180 148 1080 118 T 880 118 T 680 118 T 480 118 T 280 118 T 80 118 L 0 118 Z" fill="#E46F61" stroke="${C}" stroke-width="5"/>
        <rect x="160" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="440" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="720" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <rect x="1000" y="0" width="120" height="122" fill="#FFF8EA" opacity="0.85"/>
        <!-- Ahşap vitrin rafları -->
        <rect x="96" y="294" width="1088" height="24" rx="10" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="96" y="512" width="1088" height="28" rx="10" fill="#B87A4E" stroke="${C}" stroke-width="5"/>
        <!-- Raf üstü minik dekor bloklar -->
        <rect x="150" y="236" width="56" height="56" rx="8" fill="#78B7DC" stroke="${C}" stroke-width="4"/>
        <rect x="214" y="246" width="46" height="46" rx="8" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
        <rect x="1030" y="236" width="58" height="56" rx="8" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
        <!-- Sıcak ışık dizisi -->
        <path d="M 110 156 Q 640 210 1170 156" fill="none" stroke="${C}" stroke-width="3.5"/>
        <circle cx="280" cy="174" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="520" cy="186" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="760" cy="186" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <circle cx="1000" cy="174" r="11" fill="#FCE29C" stroke="${C}" stroke-width="3"/>
        <!-- Zemin halısı -->
        <ellipse cx="640" cy="634" rx="340" ry="44" fill="#E8C69B" stroke="${C}" stroke-width="4" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Bulutlu Masal Şatosu Avlusu">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7C8F5"/>
        <stop offset="55%" stop-color="#F6DCEB"/>
        <stop offset="100%" stop-color="#FFF5DF"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_sky)"/>
      <!-- Pastel Masal Şatosu Kuleleri -->
      <g stroke="${C}" stroke-width="4.5" stroke-linejoin="round">
        <rect x="350" y="256" width="96" height="236" fill="#FFFDF8"/>
        <polygon points="338,258 398,158 458,258" fill="#8BC4E6"/>
        <rect x="834" y="256" width="96" height="236" fill="#FFFDF8"/>
        <polygon points="822,258 882,158 942,258" fill="#EC9DB4"/>
        <rect x="572" y="196" width="136" height="296" fill="#FFF8EE"/>
        <polygon points="554,198 640,78 726,198" fill="#A995DE"/>
        <rect x="446" y="320" width="388" height="172" fill="#FFFDF8"/>
        <!-- Şato kapısı -->
        <path d="M 592 492 L 592 402 C 592 368 688 368 688 402 L 688 492 Z" fill="#C98E62"/>
      </g>
      <!-- Bayraklar -->
      <path d="M 640 78 L 640 42 L 678 54 L 640 66" fill="#F7CE68" stroke="${C}" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Bulutlu avlu zemini -->
      <path d="M 0 514 Q 210 462 420 508 T 860 508 T 1280 496 L 1280 720 L 0 720 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="604" rx="220" ry="34" fill="#EFE7FA" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
    </g>
  </svg>`;
}

/**
 * 6 yeni hikâye kapağı SVG üretici (400x400)
 * @param {string} taleId
 * @param {string} [uid='p33_cov']
 */
export function renderWonderlandCoverSvg(taleId, uid = 'p33_cov') {
  const tale = getWonderlandTaleById(taleId);
  const id = `${uid}_${tale.id}`;
  let motif = '';

  if (tale.coverMotif === 'snowman') {
    motif = `
      <circle cx="200" cy="264" r="64" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="176" r="46" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 156 212 Q 200 228 244 212 L 240 232 Q 200 248 160 232 Z" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
      <path d="M 200 176 L 238 184 L 200 192 Z" fill="#F2944B" stroke="${C}" stroke-width="3.5"/>
      <circle cx="186" cy="164" r="5" fill="${C}"/>
      <circle cx="214" cy="164" r="5" fill="${C}"/>
      <path d="M 164 138 L 236 138 L 228 96 L 172 96 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'aurora') {
    motif = `
      <path d="M 54 156 Q 154 90 250 144 T 346 116 L 346 184 Q 246 210 150 176 T 54 204 Z" fill="#8CE2C4" opacity="0.6"/>
      <path d="M 70 280 Q 200 246 330 280" fill="none" stroke="#FFFDF8" stroke-width="10" stroke-linecap="round"/>
      <path d="M 134 268 L 266 268" stroke="#E06B5E" stroke-width="16" stroke-linecap="round"/>
      <circle cx="290" cy="108" r="24" fill="#FCE7A2" stroke="${C}" stroke-width="4"/>
      <path d="M 160 206 L 194 206 L 200 244 L 154 244 Z" fill="#86BFE0" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'ladybug') {
    motif = `
      <ellipse cx="200" cy="236" rx="76" ry="66" fill="#E46A5D" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="172" x2="200" y2="300" stroke="${C}" stroke-width="4.5"/>
      <circle cx="164" cy="220" r="11" fill="${C}"/>
      <circle cx="236" cy="220" r="11" fill="${C}"/>
      <circle cx="174" cy="264" r="9" fill="${C}"/>
      <circle cx="226" cy="264" r="9" fill="${C}"/>
      <ellipse cx="200" cy="162" rx="46" ry="32" fill="#5A4C46" stroke="${C}" stroke-width="4.5"/>
      <circle cx="186" cy="158" r="5" fill="#FFFDF8"/>
      <circle cx="214" cy="158" r="5" fill="#FFFDF8"/>
    `;
  } else if (tale.coverMotif === 'firefly') {
    motif = `
      <circle cx="236" cy="228" r="64" fill="#FCE588" opacity="0.45"/>
      <ellipse cx="188" cy="152" rx="38" ry="22" transform="rotate(-22 188 152)" fill="#DCEEF9" stroke="${C}" stroke-width="4"/>
      <ellipse cx="204" cy="216" rx="68" ry="42" fill="#6C627A" stroke="${C}" stroke-width="5"/>
      <circle cx="242" cy="224" r="28" fill="#FBE075" stroke="${C}" stroke-width="4"/>
      <circle cx="144" cy="198" r="32" fill="#827792" stroke="${C}" stroke-width="4.5"/>
      <circle cx="136" cy="194" r="4.5" fill="#FFFDF8"/>
      <circle cx="154" cy="194" r="4.5" fill="#FFFDF8"/>
    `;
  } else if (tale.coverMotif === 'toyshop') {
    motif = `
      <rect x="116" y="182" width="168" height="122" rx="20" fill="#9D88D6" stroke="${C}" stroke-width="5"/>
      <path d="M 200 92 L 212 120 L 242 124 L 220 144 L 226 174 L 200 158 L 174 174 L 180 144 L 158 124 L 188 120 Z" fill="#F7CE68" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      ${softFace(200, 240, 15)}
    `;
  } else {
    motif = `
      <circle cx="118" cy="130" r="18" fill="#DDF3FC" stroke="#78B7DC" stroke-width="3.5"/>
      <circle cx="290" cy="136" r="14" fill="#FDE6F0" stroke="#EC8BA4" stroke-width="3.5"/>
      <ellipse cx="200" cy="252" rx="62" ry="58" fill="#78B979" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="260" rx="34" ry="36" fill="#DCEEC8"/>
      <circle cx="200" cy="160" r="48" fill="#88C789" stroke="${C}" stroke-width="5"/>
      ${softFace(200, 156, 14)}
      <path d="M 164 116 L 178 96 L 200 112 L 222 96 L 236 116 Z" fill="#F5C451" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${tale.titleTr}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">
      <rect x="24" y="24" width="352" height="352" rx="38" fill="${tale.accent}" opacity="0.22" stroke="${C}" stroke-width="5"/>
      <rect x="40" y="40" width="320" height="320" rx="28" fill="#FFFDF8" stroke="${C}" stroke-width="3.5"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_WONDERLAND_PACK33 = {
    CLASSIC_TOYS_4,
    CASTLE_ITEMS_4,
    WONDERLAND_SCENES_2,
    WONDERLAND_TALES_6,
    getWonderlandTaleById,
    playMusicBoxCue,
    renderClassicToySvg,
    renderCastleItemSvg,
    renderWonderlandSceneSvg,
    renderWonderlandCoverSvg,
  };
}
