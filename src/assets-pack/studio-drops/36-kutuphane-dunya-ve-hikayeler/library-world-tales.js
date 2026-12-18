/**
 * Paket 36 — Bobo'nun Kütüphane Ağaç Evi, Dünya Kültürleri & 6 Yeni Hikâye (16 SVG)
 * 4 kütüphane öğesi + 4 dünya dostluk öğesi + 2 adet 16:9 sahne + 6 yeni 4-sahneli hikâye kapağı.
 */

const C = '#3D322C';

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="n"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 0 0.90  0 0 0 0.06 0" in="n" result="t"/>
    <feComposite in="t" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

function happyFace(cx, cy, sep = 14) {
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

export const LIBRARY_ITEMS_4 = [
  {
    id: 'popup_storybook',
    tr: 'Açılır Masal Kitabı',
    en: 'Pop-Up Storybook',
    cheerTr: 'Sayfayı çevirince masal dünyası canlanıyor!',
    accent: '#6FA9DC',
    noteFreq: 523.25,
  },
  {
    id: 'reading_cushion',
    tr: 'Yumuşak Okuma Minderi',
    en: 'Cozy Reading Cushion',
    cheerTr: 'Pofuduk mindere kurul, hikâye zamanı başlıyor!',
    accent: '#EC8BA4',
    noteFreq: 587.33,
  },
  {
    id: 'colorful_globe',
    tr: 'Dönen Renkli Yerküre',
    en: 'Spinning World Globe',
    cheerTr: 'Parmağını koy, dünyamızda yeni bir ülke keşfet!',
    accent: '#78B979',
    noteFreq: 659.25,
  },
  {
    id: 'warm_book_lamp',
    tr: 'Sıcacık Okuma Lambası',
    en: 'Warm Reading Lamp',
    cheerTr: 'Yumuşak altın ışık sayfaları sıcacık aydınlatıyor!',
    accent: '#F5C451',
    noteFreq: 698.46,
  },
];

export const WORLD_FRIENDS_4 = [
  {
    id: 'paper_lantern',
    tr: 'Kırmızı Dilek Feneri',
    en: 'Red Paper Lantern',
    cheerTr: 'Uzak Doğu’dan sıcacık selamlar: Konnichiwa!',
    accent: '#E46F61',
    noteFreq: 659.25,
  },
  {
    id: 'nesting_doll',
    tr: 'Sevimli Minik Matruşka',
    en: 'Friendly Nesting Doll',
    cheerTr: 'İçinden minik sürpriz kardeşler çıkıyor, gülümse!',
    accent: '#EC8BA4',
    noteFreq: 698.46,
  },
  {
    id: 'festive_maraca',
    tr: 'Renkli Ritim Marakası',
    en: 'Colorful Maraca',
    cheerTr: 'Şıkır şıkır! Bütün dünya dostlarıyla ritim tutalım!',
    accent: '#F5C451',
    noteFreq: 783.99,
  },
  {
    id: 'ceramic_teapot',
    tr: 'Çini Desenli Çaydanlık',
    en: 'Tile-Pattern Teapot',
    cheerTr: 'Anadolu’dan mis gibi ıhlamur ve dostluk selamı!',
    accent: '#6FA9DC',
    noteFreq: 880.0,
  },
];

export const WORLD_SCENES_2 = [
  {
    id: 'treehouse_book_nook',
    tr: 'Ağaç Ev Okuma Köşesi',
    en: 'Treehouse Book Nook',
    mood: 'day',
    descTr: 'Yeşil yaprakların arasında kitap rafları ve pofuduk minderlerle dolu ağaç ev.',
  },
  {
    id: 'friendship_world_plaza',
    tr: 'Dünya Dostluk Meydanı',
    en: 'World Friendship Plaza',
    mood: 'sunset',
    descTr: 'Rengârenk bayraklar ve müzikle bütün çocukların el ele buluştuğu meydan.',
  },
];

export const FESTIVAL_WORLD_TALES_6 = [
  {
    id: 'sandcastle_crab_king',
    titleTr: 'Kumdan Kalenin Yengeç Misafiri',
    titleEn: 'The Sandcastle’s Crab Guest',
    theme: 'beach',
    accent: '#F29B59',
    heroCue: 'Bobo, Pipo ve Pembe Yengeç',
    coverMotif: 'sandcastle',
    choices: [
      { id: 'build_bridge', labelTr: 'Ahşap Köprü Kur', rewardTr: 'Yengeç köprüden neşeyle geçti!' },
      { id: 'shell_door', labelTr: 'Kabuklu Kapı Yap', rewardTr: 'Kapı güneşte sedef gibi parladı!' },
    ],
    scenes: [
      {
        title: 'Altın Kumlar',
        age34: 'Bobo sarı kovasıyla kumu doldurdu. Kocaman bir kale yapıyor!',
        age57: 'Güneşli kum koyunda Bobo ve Pipo kova ile küreklerini alıp en güzel kumdan kaleyi kurmaya başladı.',
        dialogue: 'Bobo: "İşte orta kule! Üstüne de kırmızı bayrağımızı dikelim!"',
        actionHint: 'Bayrağı kulenin tepesine dik',
      },
      {
        title: 'Yan Yan Gelen Dost',
        age34: 'Pembe bir yengeç yan yan geldi ve kaleye gülümsedi!',
        age57: 'Tam kabuklu kapıyı süslerken sevimli pembe bir yengeç tıkır tıkır yürüyerek kalenin önüne geldi.',
        dialogue: 'Yengeç: "Merhaba! Bu harika kalede saklambaç oynayabilir miyim?"',
        actionHint: 'Yengece el salla',
      },
      {
        title: 'Deniz Kabuğu Fısıltısı',
        age34: 'Lulu sarmal deniz kabuğunu kulağına tuttu: "Şuuu! Dalga sesi!"',
        age57: 'Gölgede karpuz dilimlerini yerken Lulu herkese sarmal deniz kabuğundan okyanusun huzurlu sesini dinletti.',
        dialogue: 'Lulu: "Dinle! Deniz bize tatlı bir yaz şarkısı söylüyor!"',
        actionHint: 'Deniz kabuğuna dokun ve dinle',
      },
      {
        title: 'Dalgalara Hoşça Kal',
        age34: 'Gün batımında plajı temiz bıraktılar, denize el salladılar.',
        age57: 'Gün batımı feneri yanarken Bobo ve dostları kova küreklerini toplayıp plajı tertemiz bırakarak eve döndü.',
        dialogue: 'Pipo: "Temiz plaj, tüm deniz dostları için mutlu bir ev!"',
        actionHint: 'Karpuz dilimini paylaş',
      },
    ],
  },
  {
    id: 'seagull_striped_ball',
    titleTr: 'Martı ile Zıplayan Plaj Topu',
    titleEn: 'The Seagull and the Bouncing Beach Ball',
    theme: 'beach',
    accent: '#6FA9DC',
    heroCue: 'Bobo, Toto ve Neşeli Martı',
    coverMotif: 'beachball',
    choices: [
      { id: 'shade_water', labelTr: 'Şemsiye Altında Su İç', rewardTr: 'Herkes serinledi ve enerjisi doldu!' },
      { id: 'duck_splash', labelTr: 'Ördek Simitle Sığ Suda Oyna', rewardTr: 'Neşeli su damlaları sıçradı!' },
    ],
    scenes: [
      {
        title: 'Rüzgârlı Top',
        age34: 'Çizgili plaj topu zıpladı, rüzgârla kumda yuvarlandı!',
        age57: 'Bobo ve Toto paslaşırken neşeli bir yaz rüzgârı çizgili plaj topunu kıyıya doğru yuvarladı.',
        dialogue: 'Toto: "Hop! Topumuz maceraya çıktı, yakalayalım!"',
        actionHint: 'Plaj topuna dokun ve zıplat',
      },
      {
        title: 'Martının Yardımı',
        age34: 'Şapkalı martı geldi, topu yumuşacık geri itti!',
        age57: 'Denizci şapkalı Neşeli Martı süzülerek kondu ve topu gagasıyla nazikçe Bobo’nun önüne yuvarladı.',
        dialogue: 'Martı: "Viiik! İşte topunuz geldi, birlikte oynayalım mı?"',
        actionHint: 'Martıya teşekkür et',
      },
      {
        title: 'Gölge Molası',
        age34: 'Güneş sıcacık! Şemsiyenin altında serin su içtiler.',
        age57: 'Çok koşunca Bobo çizgili plaj şemsiyesinin altında serinleme molası verip güneş kremi ve su hatırlatması yaptı.',
        dialogue: 'Bobo: "Gölge ve su bizi oyun boyunca zinde tutar!"',
        actionHint: 'Plaj şemsiyesini aç',
      },
      {
        title: 'Denizyıldızı Hatırası',
        age34: 'Gülümseyen denizyıldızına el sallayıp günü alkışladılar!',
        age57: 'Sığ suda ördek simidiyle oynadıktan sonra denizyıldızına dokunmadan sevgiyle selam verip gülümsediler.',
        dialogue: 'Toto: "Bugün deniz kenarında harika bir gün geçirdik!"',
        actionHint: 'Denizyıldızına el salla',
      },
    ],
  },
  {
    id: 'pastel_ferris_view',
    titleTr: 'Dönme Dolaptan Kasaba Manzarası',
    titleEn: 'Town View from the Ferris Wheel',
    theme: 'carnival',
    accent: '#EC8BA4',
    heroCue: 'Bobo, Lulu ve Ayıcık',
    coverMotif: 'ferris',
    choices: [
      { id: 'wave_town', labelTr: 'Yukarıdan Kasabaya El Salla', rewardTr: 'Aşağıdaki herkes geri el salladı!' },
      { id: 'spin_pinwheel', labelTr: 'Rüzgâr Fırıldağına Üfle', rewardTr: 'Fırıldak gökkuşağı gibi döndü!' },
    ],
    scenes: [
      {
        title: 'Altın Bilet',
        age34: 'Lunapark açıldı! Bobo altın biletini gösterip içeri girdi.',
        age57: 'Renkli bayrakların dalgalandığı pastel lunaparkta Bobo ve Lulu altın şenlik biletleriyle ilk durağa geldi.',
        dialogue: 'Bobo: "Bak Lulu! Dönme dolabın kabinleri şeker gibi renkli!"',
        actionHint: 'Altın bileti göster',
      },
      {
        title: 'Yavaşça Gökyüzüne',
        age34: 'Kabin yavaşça yükseldi. Bütün ağaçlar minik görünüyor!',
        age57: 'Kabin nazikçe yukarı çıkarken Lulu biraz heyecanlandı ama Bobo ile derin nefes alınca manzaraya hayran kaldı.',
        dialogue: 'Lulu: "Vay canına! İyilik Ağacı ve kasaba buradan harika görünüyor!"',
        actionHint: 'Dönme dolabı çevir',
      },
      {
        title: 'Halka Oyunu & Patlamış Mısır',
        age34: 'Bobo renkli halkayı attı! Patlamış mısırlar pat pat açıldı.',
        age57: 'Aşağı inince halka atma oyununda birbirlerini alkışladılar ve patlamış mısır arabasından sıcacık mısır paylaştılar.',
        dialogue: 'Bobo: "Önemli olan hep birlikte kahkaha atmak!"',
        actionHint: 'Renkli halkayı fırlat',
      },
      {
        title: 'Peluş Yıldız Ödülü',
        age34: 'Gülümseyen peluş yıldızı sırayla kucaklayıp mutlu oldular!',
        age57: 'Günün sonunda kazandıkları peluş yıldızı ağaç evin okuma köşesine koymaya karar verdiler.',
        dialogue: 'Lulu: "Bu lunaparkta her oyun sevgi dolu!"',
        actionHint: 'Peluş yıldıza sarıl',
      },
    ],
  },
  {
    id: 'unicycle_bear_circus',
    titleTr: 'Bisikletli Ayıcığın Neşe Gösterisi',
    titleEn: 'The Unicycle Bear’s Joy Show',
    theme: 'carnival',
    accent: '#E86F5C',
    heroCue: 'Bobo, Pipo ve Bisikletli Ayıcık',
    coverMotif: 'circus',
    choices: [
      { id: 'clap_rhythm', labelTr: 'Alkışla Ritim Tut', rewardTr: 'Ayıcık üç topu havada yakaladı!' },
      { id: 'open_confetti', labelTr: 'Konfeti Kutusunu Aç', rewardTr: 'Çadır yıldızlarla doldu!' },
    ],
    scenes: [
      {
        title: 'Fenerli Sirk Çadırı',
        age34: 'Akşam ışıkları yandı! Çizgili çadırda müzik başladı.',
        age57: 'Sıcak ampullerle süslü sirk çadırında yıldızlı megafondan neşeli bir anons duyuldu: Gösteri başlıyor!',
        dialogue: 'Megafon: "Hoş geldiniz minik dostlar! Alkışlarınız hazır mı?"',
        actionHint: 'Megafona dokun ve anons yap',
      },
      {
        title: 'Jonglör Toplar',
        age34: 'Ayıcık tek tekerlekli bisiklette! Bir top düştü, herkes gülümsedi.',
        age57: 'Bisikletli Ayıcık üç renkli topla jonglörlük yaparken bir top yuvarlandı ama Pipo hemen alkışlayıp moral verdi.',
        dialogue: 'Pipo: "Hiç sorun değil ayıcık! Tekrar dene, yapabilirsin!"',
        actionHint: 'Jonglör toplarını havaya at',
      },
      {
        title: 'Büyük Başarı!',
        age34: 'Hop bir, hop iki, hop üç! Ayıcık bütün topları yakaladı!',
        age57: 'Dostlarının desteğiyle gülümseyen ayıcık üç topu da havada dans ettirerek harika bir gösteri yaptı.',
        dialogue: 'Ayıcık: "Bana inandığınız için teşekkürler arkadaşlar!"',
        actionHint: 'Alkışla ve yıldız çıkar',
      },
      {
        title: 'Pamuk Şeker & Fırıldak',
        age34: 'Sürpriz konfeti kutusu açıldı, herkes neşeyle dans etti!',
        age57: 'Gösteri bitince sürpriz konfeti kutusundan yıldızlar uçuştu; herkes altın neşe kurdelesini taktı.',
        dialogue: 'Bobo: "Pes etmemek en büyük süper güç!"',
        actionHint: 'Konfeti kutusunu aç',
      },
    ],
  },
  {
    id: 'treehouse_popup_book',
    titleTr: 'Ağaç Evdeki Sihirli Açılır Kitap',
    titleEn: 'The Magic Pop-Up Book in the Treehouse',
    theme: 'library',
    accent: '#78B979',
    heroCue: 'Bobo, Pipo, Lulu ve Toto',
    coverMotif: 'library',
    choices: [
      { id: 'turn_page', labelTr: 'Yeni Sayfayı Çevir', rewardTr: 'Kitaptan yıldızlı bir orman açıldı!' },
      { id: 'lamp_glow', labelTr: 'Okuma Lambasını Yak', rewardTr: 'Ağaç ev sıcacık altın ışıkla doldu!' },
    ],
    scenes: [
      {
        title: 'Yapraklı Ağaç Ev',
        age34: 'Bobo pofuduk pembe mindere oturdu. Elinde büyük bir kitap var!',
        age57: 'Yeşil yaprakların arasındaki ağaç ev kütüphanesinde dört dost yağmurlu bir öğleden sonra bir araya geldi.',
        dialogue: 'Bobo: "Bugün açılır masal kitabımızı birlikte okuyalım mı?"',
        actionHint: 'Okuma minderine otur',
      },
      {
        title: 'Canlanan Sayfalar',
        age34: 'Sayfa açıldı! İçinden kağıt dağlar ve bulutlar yükseldi!',
        age57: 'İlk sayfayı çevirdiklerinde kâğıttan minik bir şato ve gökkuşağı köprüsü havaya yükseldi; herkes hayran kaldı.',
        dialogue: 'Lulu: "Her kitap yeni bir maceraya açılan kapı gibi!"',
        actionHint: 'Açılır kitaba dokun',
      },
      {
        title: 'Sırayla Hikâye Anlatma',
        age34: 'Toto bir cümle söyledi, Pipo devam ettirdi! Çok komik oldu!',
        age57: 'Okuma lambasının sıcak ışığında her arkadaş hikâyeye kendi hayalinden bir cümle ekleyerek yeni bir masal uydurdu.',
        dialogue: 'Toto: "Ve sonra uçan kaplumbağa bulutlardan çilek topladı!"',
        actionHint: 'Okuma lambasını parlat',
      },
      {
        title: 'Kitaplara Sevgi',
        age34: 'Kitabı dikkatlice kapatıp rafa koydular. Yarın yine okuyacaklar!',
        age57: 'Masal bitince açılır kitabı nazikçe kapatıp ağaç evin ahşap rafına yerleştirdiler ve birbirlerine sarıldılar.',
        dialogue: 'Bobo: "Okumak hayal gücümüzü kanatlandırır!"',
        actionHint: 'Kitabı rafa yerleştir',
      },
    ],
  },
  {
    id: 'world_friendship_festival',
    titleTr: 'Yerküredeki Dostluk Bayramı',
    titleEn: 'The Friendship Festival Around the Globe',
    theme: 'world',
    accent: '#9D88D6',
    heroCue: 'Bobo ve Dünya Dostları',
    coverMotif: 'world',
    choices: [
      { id: 'shake_maraca', labelTr: 'Renkli Marakayı Salla', rewardTr: 'Meydanda neşeli dans ritmi başladı!' },
      { id: 'light_lantern', labelTr: 'Kırmızı Feneri Yak', rewardTr: 'Sıcak dostluk ışığı her yeri sardı!' },
    ],
    scenes: [
      {
        title: 'Dönen Yerküre',
        age34: 'Bobo renkli yerküreyi çevirdi! Dünyada pek çok güzel ülke var!',
        age57: 'Ağaç evde dönen renkli yerküreye bakan Bobo, dünyanın dört bir yanındaki çocukların oyunlarını merak etti.',
        dialogue: 'Bobo: "Merhaba, Hello, Konnichiwa, Hola! Ne çok güzel selam var!"',
        actionHint: 'Renkli yerküreyi döndür',
      },
      {
        title: 'Fener & Matruşka',
        age34: 'Kırmızı fener parladı, matruşkanın içinden minik kardeşi çıktı!',
        age57: 'Dünya Dostluk Meydanında kırmızı kâğıt fenerler asıldı; sevimli matruşka bebeği açılınca içinden minik gülümseyen kardeşleri çıktı.',
        dialogue: 'Pipo: "Farklı kültürlerin hepsi birbirinden renkli ve güzel!"',
        actionHint: 'Matruşkaya dokun',
      },
      {
        title: 'Maraka & Çini Çaydanlık',
        age34: 'Şıkır şıkır maraka çalıyor! Çini çaydanlıktan ıhlamur ikramı var!',
        age57: 'Renkli marakalarla neşeli bir ritim tutulurken çini desenli çaydanlıktan sıcacık meyve çayı ikram edildi.',
        dialogue: 'Lulu: "Müzik ve gülümseme bütün dünyanın ortak dili!"',
        actionHint: 'Marakayı salla',
      },
      {
        title: 'El Ele Dünya Şarkısı',
        age34: 'Bütün çocuklar gökyüzünün altında el ele şarkı söyledi!',
        age57: 'Gün batımında fenerlerin ışığında tüm dostlar el ele tutuşup barış, sevgi ve arkadaşlık şarkısı söyledi.',
        dialogue: 'Bobo: "Dünya hep birlikte paylaştıkça daha güzel!"',
        actionHint: 'Dostluk fenerini parlat',
      },
    ],
  },
];

/**
 * @param {string} id
 */
export function getFestivalWorldTaleById(id) {
  return FESTIVAL_WORLD_TALES_6.find((t) => t.id === id) || FESTIVAL_WORLD_TALES_6[0];
}

/**
 * Web Audio ile sıcak kalimba / hikâye çanı tınısı çalar.
 * @param {number} [freq=587.33]
 */
export function playStoryChimeCue(freq = 587.33) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [freq, freq * 1.2, freq * 1.5].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.085);
      gain.gain.setValueAtTime(0.001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.085, now + idx * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.44);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 0.46);
    });
    setTimeout(() => ctx.close().catch(() => {}), 820);
  } catch {
    // Sessiz geçiş
  }
}

/**
 * @param {'popup_storybook'|'reading_cushion'|'colorful_globe'|'warm_book_lamp'} itemId
 * @param {string} [uid='p36_li']
 */
export function renderLibraryItemSvg(itemId, uid = 'p36_li') {
  const id = `${uid}_${itemId}`;
  let art = '';

  if (itemId === 'popup_storybook') {
    art = `
      <ellipse cx="200" cy="330" rx="134" ry="18" fill="#EAE0D1" opacity="0.8"/>
      <!-- Açık kitap sayfaları -->
      <path d="M 68 232 Q 134 206 200 236 Q 266 206 332 232 L 318 314 Q 260 290 200 314 Q 140 290 82 314 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="200" y1="236" x2="200" y2="314" stroke="${C}" stroke-width="4.5"/>
      <!-- Kitaptan yükselen kâğıt gökkuşağı & şato -->
      <path d="M 122 216 A 78 78 0 0 1 278 216" fill="none" stroke="#E86F5C" stroke-width="10" stroke-linecap="round"/>
      <path d="M 136 216 A 64 64 0 0 1 264 216" fill="none" stroke="#F7CE68" stroke-width="10" stroke-linecap="round"/>
      <path d="M 150 216 A 50 50 0 0 1 250 216" fill="none" stroke="#6FA9DC" stroke-width="10" stroke-linecap="round"/>
      <polygon points="172,226 200,164 228,226" fill="#A894DB" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="200" cy="116" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (itemId === 'reading_cushion') {
    art = `
      <ellipse cx="200" cy="328" rx="132" ry="18" fill="#EAE0D1" opacity="0.8"/>
      <path d="M 88 134 C 144 114 256 114 312 134 C 330 186 330 246 312 296 C 256 318 144 318 88 296 C 70 246 70 186 88 134 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="84" cy="130" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="316" cy="130" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="84" cy="300" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="316" cy="300" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 200 170 L 210 194 L 236 196 L 216 214 L 222 238 L 200 226 L 178 238 L 184 214 L 164 196 L 190 194 Z" fill="#FFFDF8" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (itemId === 'colorful_globe') {
    art = `
      <ellipse cx="200" cy="346" rx="102" ry="15" fill="#EAE0D1" opacity="0.8"/>
      <!-- Ahşap ayak -->
      <path d="M 142 336 L 258 336 L 236 306 L 164 306 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <line x1="200" y1="274" x2="200" y2="306" stroke="${C}" stroke-width="7"/>
      <path d="M 118 96 A 104 104 0 0 0 264 258" fill="none" stroke="#C98E62" stroke-width="10" stroke-linecap="round"/>
      <!-- Yerküre -->
      <circle cx="200" cy="176" r="88" fill="#78BEE0" stroke="${C}" stroke-width="5"/>
      <!-- Kıtalar -->
      <path d="M 140 138 C 164 120 194 134 186 164 C 178 186 146 190 136 168 Z" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 214 146 C 242 132 272 154 260 186 C 246 214 210 202 214 176 Z" fill="#92C98A" stroke="${C}" stroke-width="4"/>
      <path d="M 170 218 C 194 206 226 220 212 246 C 196 258 164 242 170 218 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="346" rx="96" ry="15" fill="#EAE0D1" opacity="0.8"/>
      <!-- Sıcak ışık halesi -->
      <polygon points="104,226 296,226 332,336 68,336" fill="#FCE59B" opacity="0.32"/>
      <!-- Lamba ayağı -->
      <rect x="148" y="314" width="104" height="24" rx="12" fill="#C98E62" stroke="${C}" stroke-width="5"/>
      <line x1="200" y1="216" x2="200" y2="314" stroke="#8C6245" stroke-width="12" stroke-linecap="round"/>
      <!-- Abajur -->
      <path d="M 134 108 L 266 108 L 298 226 L 102 226 Z" fill="#F7CE68" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 114 202 Q 200 216 286 202" fill="none" stroke="#FFFDF8" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round"/>
      <line x1="242" y1="226" x2="242" y2="262" stroke="${C}" stroke-width="4"/>
      <circle cx="242" cy="268" r="8" fill="#E86F5C" stroke="${C}" stroke-width="3.5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${itemId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'paper_lantern'|'nesting_doll'|'festive_maraca'|'ceramic_teapot'} friendId
 * @param {string} [uid='p36_wf']
 */
export function renderWorldFriendSvg(friendId, uid = 'p36_wf') {
  const id = `${uid}_${friendId}`;
  let art = '';

  if (friendId === 'paper_lantern') {
    art = `
      <circle cx="200" cy="196" r="118" fill="#FCE29C" opacity="0.34"/>
      <line x1="200" y1="64" x2="200" y2="104" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="200" cy="196" rx="92" ry="82" fill="#E46F61" stroke="${C}" stroke-width="5"/>
      <ellipse cx="200" cy="196" rx="54" ry="82" fill="none" stroke="${C}" stroke-width="3.5" opacity="0.5"/>
      <rect x="156" y="102" width="88" height="22" rx="8" fill="#F5C451" stroke="${C}" stroke-width="4.5"/>
      <rect x="156" y="268" width="88" height="22" rx="8" fill="#F5C451" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 290 L 200 340 M 188 304 L 182 338 M 212 304 L 218 338" stroke="#F5C451" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="200" cy="196" r="24" fill="#FCE59B" stroke="${C}" stroke-width="3.5"/>
    `;
  } else if (friendId === 'nesting_doll') {
    art = `
      <ellipse cx="200" cy="342" rx="102" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Ahşap gövde -->
      <path d="M 122 254 C 122 196 144 172 152 146 C 156 102 174 86 200 86 C 226 86 244 102 248 146 C 256 172 278 196 278 254 C 278 312 246 336 200 336 C 154 336 122 312 122 254 Z" fill="#EC8BA4" stroke="${C}" stroke-width="5"/>
      <!-- Başörtüsü içi yüz -->
      <circle cx="200" cy="144" r="34" fill="#FFF3E0" stroke="${C}" stroke-width="4"/>
      <path d="M 170 130 Q 200 110 230 130" fill="#8C5B3E" stroke="${C}" stroke-width="3.5"/>
      ${happyFace(200, 144, 11)}
      <!-- Önlük & Çiçek -->
      <ellipse cx="200" cy="258" rx="48" ry="52" fill="#FFFDF8" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="258" r="18" fill="#F7CE68" stroke="${C}" stroke-width="3.5"/>
      <circle cx="200" cy="236" r="10" fill="#6FA9DC"/>
      <circle cx="200" cy="280" r="10" fill="#6FA9DC"/>
      <circle cx="178" cy="258" r="10" fill="#78B979"/>
      <circle cx="222" cy="258" r="10" fill="#78B979"/>
    `;
  } else if (friendId === 'festive_maraca') {
    art = `
      <ellipse cx="200" cy="338" rx="108" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Sap -->
      <path d="M 192 222 L 130 318 C 122 330 104 318 112 306 L 174 210 Z" fill="#C98E62" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <!-- Maraka başı -->
      <ellipse cx="224" cy="166" rx="76" ry="64" transform="rotate(-32 224 166)" fill="#F5C451" stroke="${C}" stroke-width="5"/>
      <path d="M 164 146 Q 224 176 286 154" fill="none" stroke="#E86F5C" stroke-width="12" stroke-linecap="round"/>
      <path d="M 180 182 Q 232 204 282 186" fill="none" stroke="#6FA9DC" stroke-width="10" stroke-linecap="round"/>
      <!-- Ritim çizgileri -->
      <path d="M 118 122 Q 108 140 120 158 M 304 114 Q 320 134 308 156" fill="none" stroke="#78B979" stroke-width="5.5" stroke-linecap="round"/>
    `;
  } else {
    art = `
      <ellipse cx="200" cy="338" rx="116" ry="16" fill="#EAE0D1" opacity="0.8"/>
      <!-- Emzik & Kulp -->
      <path d="M 122 224 C 76 218 68 176 86 152 C 96 172 108 192 128 196" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 276 196 C 328 196 328 282 274 282" fill="none" stroke="#6FA9DC" stroke-width="16" stroke-linecap="round"/>
      <path d="M 276 196 C 328 196 328 282 274 282" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/>
      <!-- Gövde -->
      <ellipse cx="200" cy="246" rx="84" ry="74" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <!-- Çini lale deseni -->
      <path d="M 174 246 C 174 214 200 206 200 226 C 200 206 226 214 226 246 C 226 274 212 284 200 284 C 188 284 174 274 174 246 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <!-- Kapak -->
      <ellipse cx="200" cy="176" rx="54" ry="18" fill="#6FA9DC" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="152" r="14" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${friendId}">
    <defs>${paperFilter(id)}</defs>
    <g filter="url(#${id}_paper)">${art}</g>
  </svg>`;
}

/**
 * @param {'treehouse_book_nook'|'friendship_world_plaza'} sceneId
 * @param {string} [uid='p36_sc']
 */
export function renderWorldSceneSvg(sceneId, uid = 'p36_sc') {
  const id = `${uid}_${sceneId}`;
  if (sceneId === 'treehouse_book_nook') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Ağaç Ev Okuma Köşesi">
      <defs>
        ${paperFilter(id)}
        <linearGradient id="${id}_bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF5DF"/>
          <stop offset="100%" stop-color="#F2DFBE"/>
        </linearGradient>
      </defs>
      <g filter="url(#${id}_paper)">
        <rect width="1280" height="720" fill="url(#${id}_bg)"/>
        <!-- Ahşap duvar çizgileri -->
        <line x1="0" y1="160" x2="1280" y2="160" stroke="#DFC6A1" stroke-width="3"/>
        <line x1="0" y1="320" x2="1280" y2="320" stroke="#DFC6A1" stroke-width="3"/>
        <!-- Yuvarlak ağaç penceresi -->
        <circle cx="640" cy="258" r="146" fill="#BDE4F9" stroke="#B67C52" stroke-width="18"/>
        <circle cx="640" cy="258" r="146" fill="none" stroke="${C}" stroke-width="5"/>
        <circle cx="574" cy="214" r="36" fill="#8CC57D" stroke="${C}" stroke-width="4"/>
        <circle cx="716" cy="224" r="40" fill="#78B979" stroke="${C}" stroke-width="4"/>
        <!-- Sol ve sağ kitap rafları -->
        <rect x="86" y="184" width="260" height="24" rx="8" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="114" y="114" width="34" height="68" rx="6" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
        <rect x="154" y="124" width="32" height="58" rx="6" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
        <rect x="192" y="108" width="36" height="74" rx="6" fill="#78B979" stroke="${C}" stroke-width="4"/>
        <rect x="934" y="184" width="260" height="24" rx="8" fill="#C98E62" stroke="${C}" stroke-width="4.5"/>
        <rect x="974" y="118" width="36" height="64" rx="6" fill="#A894DB" stroke="${C}" stroke-width="4"/>
        <rect x="1016" y="108" width="34" height="74" rx="6" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
        <!-- Zemin & okuma halısı -->
        <rect x="0" y="514" width="1280" height="206" fill="#D5A678" stroke="${C}" stroke-width="4.5"/>
        <ellipse cx="640" cy="614" rx="340" ry="54" fill="#F2D7B4" stroke="${C}" stroke-width="4" stroke-dasharray="10 10"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Dünya Dostluk Meydanı">
    <defs>
      ${paperFilter(id)}
      <linearGradient id="${id}_plaza" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D4C7F5"/>
        <stop offset="55%" stop-color="#F8DCE4"/>
        <stop offset="100%" stop-color="#FFF5DE"/>
      </linearGradient>
    </defs>
    <g filter="url(#${id}_paper)">
      <rect width="1280" height="720" fill="url(#${id}_plaza)"/>
      <circle cx="640" cy="214" r="78" fill="#FCE59B" stroke="${C}" stroke-width="4"/>
      <!-- Renkli dostluk kemeri -->
      <path d="M 220 480 A 420 340 0 0 1 1060 480" fill="none" stroke="#E86F5C" stroke-width="18" stroke-linecap="round"/>
      <path d="M 250 480 A 390 310 0 0 1 1030 480" fill="none" stroke="#F7CE68" stroke-width="18" stroke-linecap="round"/>
      <path d="M 280 480 A 360 280 0 0 1 1000 480" fill="none" stroke="#78B979" stroke-width="18" stroke-linecap="round"/>
      <path d="M 310 480 A 330 250 0 0 1 970 480" fill="none" stroke="#6FA9DC" stroke-width="18" stroke-linecap="round"/>
      <!-- Meydan zemini -->
      <path d="M 0 476 Q 360 444 720 482 T 1280 472 L 1280 720 L 0 720 Z" fill="#F6E6CA" stroke="${C}" stroke-width="4.5"/>
      <ellipse cx="640" cy="602" rx="280" ry="44" fill="#FFFDF8" stroke="${C}" stroke-width="3.5" stroke-dasharray="10 10"/>
    </g>
  </svg>`;
}

/**
 * 6 yeni hikâye kapağı SVG üretici (400x400)
 * @param {string} taleId
 * @param {string} [uid='p36_cov']
 */
export function renderFestivalWorldCoverSvg(taleId, uid = 'p36_cov') {
  const tale = getFestivalWorldTaleById(taleId);
  const id = `${uid}_${tale.id}`;
  let motif = '';

  if (tale.coverMotif === 'sandcastle') {
    motif = `
      <path d="M 122 294 L 136 164 L 264 164 L 278 294 Z" fill="#E8C58E" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 126 164 L 126 134 L 160 134 L 160 150 L 184 150 L 184 134 L 216 134 L 216 150 L 240 150 L 240 134 L 274 134 L 274 164 Z" fill="#F0D2A2" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 176 294 L 176 238 C 176 218 224 218 224 238 L 224 294 Z" fill="#EC8BA4" stroke="${C}" stroke-width="4.5"/>
      <line x1="200" y1="92" x2="200" y2="134" stroke="${C}" stroke-width="5"/>
      <polygon points="200,92 248,108 200,124" fill="#E86F5C" stroke="${C}" stroke-width="4" stroke-linejoin="round"/>
    `;
  } else if (tale.coverMotif === 'beachball') {
    motif = `
      <circle cx="200" cy="200" r="88" fill="#FFFDF8" stroke="${C}" stroke-width="5"/>
      <path d="M 200 112 C 156 144 156 256 200 288 C 142 288 112 246 112 200 C 112 154 142 112 200 112 Z" fill="#E86F5C" stroke="${C}" stroke-width="4.5"/>
      <path d="M 200 112 C 244 144 244 256 200 288 C 258 288 288 246 288 200 C 288 154 258 112 200 112 Z" fill="#6FA9DC" stroke="${C}" stroke-width="4.5"/>
      <circle cx="200" cy="200" r="22" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'ferris') {
    motif = `
      <path d="M 146 306 L 200 190 L 254 306" fill="none" stroke="#8C6A54" stroke-width="8" stroke-linecap="round"/>
      <circle cx="200" cy="190" r="78" fill="none" stroke="${C}" stroke-width="5"/>
      <circle cx="200" cy="112" r="14" fill="#E86F5C" stroke="${C}" stroke-width="4"/>
      <circle cx="268" cy="152" r="14" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="268" cy="228" r="14" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="268" r="14" fill="#6FA9DC" stroke="${C}" stroke-width="4"/>
      <circle cx="132" cy="228" r="14" fill="#EC8BA4" stroke="${C}" stroke-width="4"/>
      <circle cx="132" cy="152" r="14" fill="#A894DB" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="190" r="16" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'circus') {
    motif = `
      <polygon points="104,292 200,114 296,292" fill="#E86F5C" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="156,292 200,114 244,292" fill="#FFFDF8" stroke="${C}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M 178 292 L 178 238 C 178 220 222 220 222 238 L 222 292 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <circle cx="200" cy="108" r="12" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else if (tale.coverMotif === 'library') {
    motif = `
      <path d="M 96 228 Q 148 206 200 232 Q 252 206 304 228 L 292 296 Q 246 276 200 296 Q 154 276 108 296 Z" fill="#FFFDF8" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 136 214 A 64 64 0 0 1 264 214" fill="none" stroke="#78B979" stroke-width="10" stroke-linecap="round"/>
      <path d="M 152 214 A 48 48 0 0 1 248 214" fill="none" stroke="#F7CE68" stroke-width="10" stroke-linecap="round"/>
      <circle cx="200" cy="126" r="16" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
    `;
  } else {
    motif = `
      <circle cx="200" cy="196" r="82" fill="#78BEE0" stroke="${C}" stroke-width="5"/>
      <path d="M 148 164 C 170 148 196 164 188 188 C 180 206 152 206 144 188 Z" fill="#78B979" stroke="${C}" stroke-width="4"/>
      <path d="M 214 176 C 238 164 264 182 252 212 C 240 236 210 224 214 198 Z" fill="#F7CE68" stroke="${C}" stroke-width="4"/>
      <path d="M 114 298 L 286 298" stroke="#E86F5C" stroke-width="8" stroke-linecap="round"/>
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
  window.BDS_FESTIVAL_WORLD_PACK36 = {
    LIBRARY_ITEMS_4,
    WORLD_FRIENDS_4,
    WORLD_SCENES_2,
    FESTIVAL_WORLD_TALES_6,
    getFestivalWorldTaleById,
    playStoryChimeCue,
    renderLibraryItemSvg,
    renderWorldFriendSvg,
    renderWorldSceneSvg,
    renderFestivalWorldCoverSvg,
  };
}
