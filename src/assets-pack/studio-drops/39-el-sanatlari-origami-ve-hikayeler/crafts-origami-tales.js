/**
 * Boya · Duy · Söyle — Studio Drop Paket 39
 * Bobo'nun El Sanatları, Origami Atölyesi & 6 Yeni Hikâye (16 SVG)
 * Modern Avrupa çocuk kitabı estetiği · #3D322C kontur · Calm Tech pastel palet
 */

const PAPER_FILTER = (id) => `
  <filter id="${id}_paper" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0" in="noise" result="softNoise"/>
    <feComposite in="softNoise" in2="SourceGraphic" operator="in" result="clippedNoise"/>
    <feBlend in="SourceGraphic" in2="clippedNoise" mode="multiply"/>
  </filter>
`;

const WRAP_ICON = (id, inner, bgFill = '#FFF6F8', ringFill = '#F0D6DF') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <radialGradient id="${id}_glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${bgFill}" stop-opacity="1"/>
    </radialGradient>
  </defs>
  <rect x="12" y="12" width="216" height="216" rx="46" fill="url(#${id}_glow)" stroke="${ringFill}" stroke-width="4"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_SCENE = (id, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF5E6"/>
      <stop offset="60%" stop-color="#FDF0F3"/>
      <stop offset="100%" stop-color="#EBF5EE"/>
    </linearGradient>
  </defs>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

const WRAP_COVER = (id, skyTop, skyBot, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440" width="360" height="440" role="img" aria-label="${id}">
  <defs>
    ${PAPER_FILTER(id)}
    <linearGradient id="${id}_cov" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${skyTop}"/>
      <stop offset="100%" stop-color="${skyBot}"/>
    </linearGradient>
  </defs>
  <rect x="14" y="14" width="332" height="412" rx="34" fill="url(#${id}_cov)" stroke="#3D322C" stroke-width="6"/>
  <rect x="28" y="28" width="304" height="384" rx="24" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.65"/>
  <g filter="url(#${id}_paper)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`;

export const ORIGAMI_CRAFTS_4 = [
  {
    id: 'paper_crane',
    tr: 'Origami Turna Kuşu',
    en: 'Origami Paper Crane',
    foldTip: 'Kanatlarını nazikçe aç, gökyüzüne selam ver!',
    accent: '#F1A4B4',
    noteFreq: 523.25,
    svgFile: 'craft-origami-paper-crane.svg',
  },
  {
    id: 'paper_boat',
    tr: 'Kağıt Yelkenli Tekne',
    en: 'Origami Paper Boat',
    foldTip: 'Serin derede süzülerek yolculuğa çıkar!',
    accent: '#8CBAD8',
    noteFreq: 587.33,
    svgFile: 'craft-origami-paper-boat.svg',
  },
  {
    id: 'paper_plane',
    tr: 'Kağıt Uçak',
    en: 'Origami Paper Plane',
    foldTip: 'Kanatları dengeli katla, rüzgârla uçsun!',
    accent: '#F4C572',
    noteFreq: 659.25,
    svgFile: 'craft-origami-paper-plane.svg',
  },
  {
    id: 'paper_tulip',
    tr: 'Origami Lale Çiçeği',
    en: 'Origami Paper Tulip',
    foldTip: 'Bahar gibi açan rengârenk kağıt çiçek!',
    accent: '#A4CFA0',
    noteFreq: 783.99,
    svgFile: 'craft-origami-paper-tulip.svg',
  },
];

export const CRAFT_TOOLS_4 = [
  {
    id: 'safe_scissors',
    tr: 'Küt Uçlu Güvenli Makas',
    en: 'Child-Safe Scissors',
    tip: 'Kağıdı yavaş ve dikkatli kes!',
    accent: '#F09AA8',
    noteFreq: 440.0,
    svgFile: 'craft-tool-safe-scissors.svg',
  },
  {
    id: 'glue_stick',
    tr: 'Pratik Yapıştırıcı',
    en: 'Craft Glue Stick',
    tip: 'İncecik sür, parçaları dostça buluştur!',
    accent: '#8CBAD8',
    noteFreq: 493.88,
    svgFile: 'craft-tool-glue-stick.svg',
  },
  {
    id: 'pompom_jar',
    tr: 'Renkli Ponpon Kavanozu',
    en: 'Colorful Pompom Jar',
    tip: 'Yumuşacık ponponlarla süsle!',
    accent: '#C4B1DF',
    noteFreq: 554.37,
    svgFile: 'craft-tool-pompom-jar.svg',
  },
  {
    id: 'play_clay',
    tr: 'Doğal Oyun Hamuru',
    en: 'Natural Play Clay',
    tip: 'Yoğur, yuvarla, yeni şekiller yarat!',
    accent: '#F3BE6E',
    noteFreq: 622.25,
    svgFile: 'craft-tool-play-clay.svg',
  },
];

export const CRAFT_SCENES_2 = [
  {
    id: 'sunny_craft_table',
    tr: 'Güneşli El Sanatları Masası',
    en: 'Sunny Craft Workshop Table',
    mood: 'Renkli Kağıtlar & Yaratıcı Masa',
    svgFile: 'craft-scene-sunny-craft-table.svg',
  },
  {
    id: 'paper_boat_stream',
    tr: 'Kağıt Tekne Deresi',
    en: 'Paper Boat Meadow Stream',
    mood: 'Dere Boyu & Origami Yolculuğu',
    svgFile: 'craft-scene-paper-boat-stream.svg',
  },
];

export const MAKER_PLAY_TALES_6 = [
  {
    id: 'tale_warm_simit_morning',
    packTheme: 'bakery',
    themeLabel: 'Sıcak Fırın',
    tr: 'Bobo ve Susamlı Simit Sabahı',
    en: 'Bobo and the Warm Simit Morning',
    coverFile: 'story-cover-warm-simit-morning.svg',
    accent: '#E3A45B',
    summary: {
      age34: 'Bobo sabah erkenden fırını açtı ve sıcacık simitler pişirdi.',
      age57: 'Sabah güneşi kasabayı ısıtırken Bobo çıtır susamlı simitlerin sırrını arkadaşlarıyla paylaştı.',
    },
    scenes: [
      {
        title: 'Sıcak Taş Fırın Uyanıyor',
        text34: 'Fırından mis gibi ekmek kokusu yayıldı. Bobo önlüğünü giydi.',
        text57: 'Bobo un eleğini salladı; kar taneleri gibi düşen unlarla yumuşacık hamur yoğurdu.',
        choices: [
          { label: 'Susam serpelim', feedback: 'Harika! Çıtır susamlar halka hamuru altın gibi süsledi.' },
          { label: 'Fırın eldiveni giyelim', feedback: 'Çok akıllıca! Önce minik ellerimizi güvenle koruduk.' },
        ],
      },
      {
        title: 'Altın Halka Simitler',
        text34: 'Merdane yuvarlandı, hamur kocaman bir halka oldu.',
        text57: 'Bobo ve Pırıl iki hamur şeridini örgü gibi sarıp sabırla fırın küreğine dizdi.',
        choices: [
          { label: 'Büyük simit yapalım', feedback: 'Kocaman paylaşmalık bir sabah simidi hazırlandı!' },
          { label: 'Minik simitler yapalım', feedback: 'Her arkadaşa tam eline göre minik simitler çıktı!' },
        ],
      },
      {
        title: 'Çın Çın Fırın Zili',
        text34: 'Çın çın! Simitler çıtır çıtır pişti, sıcacık buhar çıktı.',
        text57: 'Fırın zili neşeyle çaldı; Bobo fırın küreğiyle altın rengi simitleri tezgâha indirdi.',
        choices: [
          { label: 'Biraz soğumasını bekleyelim', feedback: 'Sabırlı bekleyiş! Ilık simitler şimdi güvenle yenebilir.' },
          { label: 'Süt sürahisini hazırlayalım', feedback: 'Sıcacık süt ve çıtır simit harika bir sabah ikilisi!' },
        ],
      },
      {
        title: 'Komşularla Kahvaltı Şöleni',
        text34: 'Tüm dostlar terasta toplandı, simitlerini bölüşüp gülümsedi.',
        text57: 'Paylaşılan her lokma masal kasabasını biraz daha ısıttı; Bobo neşeyle el salladı.',
        choices: [
          { label: 'Kuşlara kırıntı bırakalım', feedback: 'Minik serçeler cıvıldayarak teşekkür etti!' },
          { label: 'Yarın için tarif yazalım', feedback: 'Bobo tarif defterine gülümseyen bir simit çizdi!' },
        ],
      },
    ],
  },
  {
    id: 'tale_berry_cupcake_box',
    packTheme: 'bakery',
    themeLabel: 'Masal Pastanesi',
    tr: 'Çilekli Kapkek Sürprizi',
    en: 'The Berry Cupcake Surprise',
    coverFile: 'story-cover-berry-cupcake-box.svg',
    accent: '#F09BA8',
    summary: {
      age34: 'Bobo arkadaşı için pembe kremalı çilekli kapkek hazırladı.',
      age57: 'Pastane terasında kurdeleli bir hediye kutusu hazırlayan Bobo, özenli süslemenin mutluluğunu keşfetti.',
    },
    scenes: [
      {
        title: 'Köpük Köpük Krema',
        text34: 'Çırpıcı tel döndü, kâsede pembe bulut gibi krema oldu.',
        text57: 'Bobo çilek püresini kremaya ekledi ve ritmik hareketlerle yumuşacık bir köpük çırptı.',
        choices: [
          { label: 'Yavaşça karıştıralım', feedback: 'Pürüzsüz ve ipek gibi pembe bir krema oldu!' },
          { label: 'Çilek koklayalım', feedback: 'Mmm! Yaz bahçesi gibi mis kokuyor.' },
        ],
      },
      {
        title: 'Yıldız Krema Süslemesi',
        text34: 'Krema torbasından pembe yıldızlar kapkekin üstüne kondu.',
        text57: 'Bobo krema torbasını nazikçe sıktı, her kapkekin tepesine spiral bir taç kondurdu.',
        choices: [
          { label: 'Üstüne çilek koyalım', feedback: 'Kırmızı minik çilek kapkeke taç gibi yakıştı!' },
          { label: 'Renkli şeker serpelim', feedback: 'Minik pastel tanecikler gökkuşağı gibi parladı!' },
        ],
      },
      {
        title: 'Kurdeleli Hediye Kutusu',
        text34: 'Kapkekler pembe kutuya yerleşti, üstüne fiyonk bağlandı.',
        text57: 'Bobo pasta kutusunu dikkatlice kapattı ve kurdeleyi kelebek kanadı gibi bağladı.',
        choices: [
          { label: 'Kalp çizili kart ekleyelim', feedback: 'Kendi çizdiğin kart hediyeyi çok daha özel yaptı!' },
          { label: 'Kutuyu iki elle taşıyalım', feedback: 'Dengeli ve özenli adımlarla tek bir krema bile bozulmadı.' },
        ],
      },
      {
        title: 'Bahçede Tatlı Teşekkür',
        text34: 'Arkadaşı kutuyu açınca çok sevindi ve Bobo’ya sarıldı.',
        text57: 'Terastaki çiçeklerin arasında kapkekler paylaşıldı; emek verip hediye etmenin neşesi kalpleri doldurdu.',
        choices: [
          { label: 'Birlikte çay-süt içelim', feedback: 'Sıcak süt eşliğinde neşeli sohbet başladı!' },
          { label: 'Yeni meyveli tart deneyelim', feedback: 'Sıradaki pastane macerası şimdiden hazır!' },
        ],
      },
    ],
  },
  {
    id: 'tale_friendship_cup',
    packTheme: 'sports',
    themeLabel: 'Spor Olimpiyatı',
    tr: 'Güneşli Saha ve Dostluk Kupası',
    en: 'Sunny Field and the Friendship Cup',
    coverFile: 'story-cover-friendship-cup.svg',
    accent: '#82B98C',
    summary: {
      age34: 'Bobo ve arkadaşları çim sahada paslaştı, herkes birlikte kazandı.',
      age57: 'Güneşli çim sahadaki dostluk maçında Bobo, gol atmaktan daha güzel olanın takımca paslaşmak olduğunu gördü.',
    },
    scenes: [
      {
        title: 'Isınma ve Esneme',
        text34: 'Oyun başlamadan kollar yukarı uzandı, bacaklar esnedi.',
        text57: 'Bobo düdüğü çalmadan önce tüm arkadaşlarına kedi-kuş esnemesi yaptırdı.',
        choices: [
          { label: 'Güneş şapkamızı takalım', feedback: 'Süper! Güneşli sahada gözlerimiz çok rahat.' },
          { label: 'Su mataramızı yanımıza alalım', feedback: 'Oyun molasında serin suyumuz hazır olacak!' },
        ],
      },
      {
        title: 'Paslaşan Takım',
        text34: 'Top bir Bobo’da, bir Pırıl’da! Herkes topa dokunup güldü.',
        text57: 'Bobo kaleye yakınken topu bekleyen küçük dostunu gördü ve ona yumuşak bir pas uzattı.',
        choices: [
          { label: 'Arkadaşına pas ver', feedback: 'Harika takım ruhu! Arkadaşın sevinçle golü attı!' },
          { label: 'Hep birlikte alkışla', feedback: 'Alkışlar çim sahada neşe dalgası gibi yayıldı!' },
        ],
      },
      {
        title: 'Düşen Dostu Kaldırmak',
        text34: 'Minik kirpi çime yumuşakça düştü, Bobo hemen elini uzattı.',
        text57: 'Oyun bir an durdu; tüm oyuncular gelip kirpinin iyi olduğunu sordu ve gülümsedi.',
        choices: [
          { label: 'El uzatıp kaldıralım', feedback: 'Gerçek centilmenlik! Kirpi teşekkür edip oyuna döndü.' },
          { label: 'Kısa su molası verelim', feedback: 'Herkes suyundan bir yudum alıp tazelendi!' },
        ],
      },
      {
        title: 'Herkese Dostluk Kupası',
        text34: 'Maç bitince herkes el ele tutuştu, Dostluk Kupası parladı!',
        text57: 'Günün sonunda skor değil kahkahalar sayıldı; altın Dostluk Kupası elden ele dolaştı.',
        choices: [
          { label: 'Gökkuşağı madalyası takalım', feedback: 'Deneyen ve gülümseyen her çocuk şampiyon!' },
          { label: 'Takım fotoğrafı çekelim', feedback: 'Peynir! Çim sahada unutulmaz bir dostluk anısı.' },
        ],
      },
    ],
  },
  {
    id: 'tale_rainbow_parkour',
    packTheme: 'sports',
    themeLabel: 'Hareket Parkuru',
    tr: 'Gökkuşağı Parkurunda Denge',
    en: 'Balance at the Rainbow Parkour',
    coverFile: 'story-cover-rainbow-parkour.svg',
    accent: '#8BB9D9',
    summary: {
      age34: 'Bobo zıpzıp trambolinden atladı, scooterla dengede kaydı.',
      age57: 'Gökkuşağı Hareket Parkuru’nda her engeli kendi hızında aşan Bobo, denemenin ve nefes almanın gücünü keşfetti.',
    },
    scenes: [
      {
        title: 'Atlama İpi Ritmi',
        text34: 'Bir, iki, üç! Bobo renkli ipin üstünden neşeyle zıpladı.',
        text57: 'Bobo önce yavaş ritim tuttu, sonra arkadaşlarıyla şarkı söyleyerek ip atladı.',
        choices: [
          { label: 'Yavaş ritimle başla', feedback: 'Harika denge! Her sıçrayış daha kolay geliyor.' },
          { label: 'Şarkıyla zıpla', feedback: 'Ritim tutunca ayaklar bulut gibi hafifledi!' },
        ],
      },
      {
        title: 'Denge Scooterı Virajı',
        text34: 'Scooter kıvrımlı yoldan nazikçe süzüldü.',
        text57: 'Bobo kaskını kontrol etti, iki ayağını sırayla kullanarak rengârenk kukaların arasından geçti.',
        choices: [
          { label: 'Kukaların etrafından kıvrıl', feedback: 'Usta denge! Hiçbir kuka devrilmedi.' },
          { label: 'Fren yapmayı dene', feedback: 'Güvenli duruş! Kontrol hep sende.' },
        ],
      },
      {
        title: 'Zıpzıp Trambolin ve Nefes',
        text34: 'Zıp zıp! Bobo bulutlara el sallayıp yoga matında dinlendi.',
        text57: 'Üç yumuşak sıçrayıştan sonra Bobo yoga matına oturdu, derin bir çiçek nefesi aldı.',
        choices: [
          { label: 'Çiçek kokla, mum üfle', feedback: 'Kalp atışları sakinleşti, beden tazelendi.' },
          { label: 'Ağaç pozu yap', feedback: 'Köklerin güçlü, dalların gökyüzüne uzanıyor!' },
        ],
      },
      {
        title: 'Parkur Bayrağında Kucaklaşma',
        text34: 'Bitiş bayrağı dalgalandı, tüm dostlar birbirini alkışladı.',
        text57: 'Hızlı olmak değil keyifle tamamlamak önemliydi; Bobo parkur bayrağının altında gökkuşağı madalyasını aldı.',
        choices: [
          { label: 'Frizbi atarak kutlayalım', feedback: 'Sarı frizbi gökyüzünde yumuşak bir yay çizdi!' },
          { label: 'Parkuru dostlarla baştan kuralım', feedback: 'Yeni yaratıcı parkur için herkes çok heyecanlı!' },
        ],
      },
    ],
  },
  {
    id: 'tale_origami_paper_boat',
    packTheme: 'crafts',
    themeLabel: 'Origami Atölyesi',
    tr: 'Kağıt Tekne ve Dere Yolculuğu',
    en: 'The Paper Boat Stream Journey',
    coverFile: 'story-cover-origami-paper-boat.svg',
    accent: '#8CBAD8',
    summary: {
      age34: 'Bobo mavi kağıttan tekne katladı ve derede yüzdürdü.',
      age57: 'Düz bir kare kağıdı sabırla katlayıp yelkenliye dönüştüren Bobo, çayır deresinde minik bir masal yolculuğu başlattı.',
    },
    scenes: [
      {
        title: 'Kare Kağıdın Sırrı',
        text34: 'Masanın üstünde mavi, sarı ve pembe kağıtlar parladı.',
        text57: 'Bobo gökyüzü mavisi kağıdı seçti, kenarlarını özenle eşleştirip ilk kat izini bastırdı.',
        choices: [
          { label: 'İkiye düzgün katlayalım', feedback: 'Köşeler tam öpüştü, harika bir başlangıç!' },
          { label: 'Kenarlara yıldız çizelim', feedback: 'Teknenin yelkeninde minik yıldızlar parlayacak!' },
        ],
      },
      {
        title: 'Şapkadan Tekneye Dönüşüm',
        text34: 'Kağıt önce şapka oldu, sonra açınca tekneye dönüştü!',
        text57: 'Katlar nazikçe açılıp çekilince sihir gibi bir yelkenli ortaya çıktı; Bobo hayranlıkla baktı.',
        choices: [
          { label: 'Yelkeni düzeltelim', feedback: 'Dimdik duran yelken rüzgârı yakalamaya hazır!' },
          { label: 'Minik kağıt bayrak yapıştıralım', feedback: 'Yapıştırıcıyla minik sarı bayrak tepeye kondu!' },
        ],
      },
      {
        title: 'Çayır Deresinde Süzülüş',
        text34: 'Tekne suya kondu, dalgalar onu nazikçe ileri taşıdı.',
        text57: 'Bobo dere kenarında yürüyerek teknesini izledi; nilüfer yaprakları arasından süzülen tekneye kelebekler eşlik etti.',
        choices: [
          { label: 'Hafifçe üfleyip rüzgâr olalım', feedback: 'Fuuu! Kağıt tekne neşeyle hızlandı!' },
          { label: 'Kıyıdaki kurbağaya el sallayalım', feedback: 'Vrak vrak! Kurbağa kaptana selam verdi.' },
        ],
      },
      {
        title: 'Tekne Limana Ulaştı',
        text34: 'Tekne çiçekli kıyıya vardı, Bobo onu güvenle kuruttu.',
        text57: 'Bobo kağıt teknesini sudan alıp güneşli bir taşın üstünde kuruttu; ertesi gün arkadaşlarına katlamayı öğretecekti.',
        choices: [
          { label: 'Şimdi kağıt uçak katlayalım', feedback: 'Suda tekne, gökyüzünde kağıt uçak!' },
          { label: 'Anı rafına koyalım', feedback: 'Origami tekne atölyenin en güzel hatırası oldu.' },
        ],
      },
    ],
  },
  {
    id: 'tale_pompom_crane_workshop',
    packTheme: 'crafts',
    themeLabel: 'El Sanatları',
    tr: 'Renkli Ponponlar ve Origami Turna',
    en: 'Colorful Pompoms and the Paper Crane',
    coverFile: 'story-cover-pompom-crane.svg',
    accent: '#C4B1DF',
    summary: {
      age34: 'Bobo masada ponpon, hamur ve origami kuşla harika süs yaptı.',
      age57: 'Yağmurlu bir öğleden sonra el sanatları masasında buluşan Bobo ve dostları, sabırla katladıkları turna kuşuyla odayı bahara çevirdi.',
    },
    scenes: [
      {
        title: 'Yaratıcı Masa Hazır',
        text34: 'Güvenli makas, yapıştırıcı ve ponpon kavanozu masaya dizildi.',
        text57: 'Bobo renkli kağıtları, doğal oyun hamurunu ve yumuşacık ponponları düzenli bir yarım daire şeklinde yerleştirdi.',
        choices: [
          { label: 'Önce hamurdan çiçek yapalım', feedback: 'Sarı ve lila hamurlardan harika bir çiçek açtı!' },
          { label: 'Pembe kağıt seçelim', feedback: 'Origami turna kuşu için yumuşacık bahar rengi!' },
        ],
      },
      {
        title: 'Kanat Çırpan Origami Turna',
        text34: 'Kat kat kağıtlar birleşti, pembe bir kuş kanat açtı!',
        text57: 'Zor görünen bir katta Bobo derin nefes aldı, adım adım tekrar denedi ve turnanın zarif kanatlarını açtı.',
        choices: [
          { label: 'Sabırla tekrar deneyelim', feedback: 'Aferin! Denemek ellerimizi her seferinde ustalaştırır.' },
          { label: 'Kanatlara minik kalp çizelim', feedback: 'Turna kuşu sevgi mesajı taşır gibi görünüyor!' },
        ],
      },
      {
        title: 'Ponpon Gökkuşağı',
        text34: 'Renkli ponponlar karton buluta yapıştı, pofuduk oldu.',
        text57: 'Küt uçlu güvenli makasla kesilen kağıt şeritler ve ponponlar birleşip masaya rengârenk bir gökkuşağı kurdu.',
        choices: [
          { label: 'Origami lale de ekleyelim', feedback: 'Kağıt lale gökkuşağının altına bahar getirdi!' },
          { label: 'Masayı birlikte toplayalım', feedback: 'Kağıt kırpıntıları geri dönüşüm kutusuna gitti, tertemiz!' },
        ],
      },
      {
        title: 'Küçük Sanat Galerisi',
        text34: 'Tüm eserler pencere önüne dizildi, güneş onları parlattı.',
        text57: 'Bobo ve dostları atölye köşesinde küçük bir sergi açtı; her çocuk kendi hayal gücünü gururla anlattı.',
        choices: [
          { label: 'Sergiyi alkışlayalım', feedback: 'Yaşasın! Her minik el harika bir sanatçı!' },
          { label: 'Bir eseri arkadaşına hediye et', feedback: 'Paylaşılan el emeği yüzlerde kocaman gülümseme açtı!' },
        ],
      },
    ],
  },
];

export function renderOrigamiCraftSvg(id) {
  switch (id) {
    case 'paper_crane':
      return WRAP_ICON(
        'p39_crane',
        `
        <ellipse cx="120" cy="192" rx="58" ry="10" fill="#EBD3DC"/>
        <polygon points="120,118 44,74 96,138" fill="#F7BAC7" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="120,118 196,68 148,136" fill="#F19EAE" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="88,136 120,112 152,136 120,168" fill="#FAD2DC" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="88,136 66,92 52,100 76,144" fill="#F19EAE" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="152,136 184,96 174,146" fill="#E88B9E" stroke="#3D322C" stroke-width="4.5"/>
        <path d="M96 138 L120 118 L148 136" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.65"/>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );

    case 'paper_boat':
      return WRAP_ICON(
        'p39_boat',
        `
        <path d="M40 176 Q74 164 108 176 T176 176 T204 176" fill="none" stroke="#9ACAE3" stroke-width="6"/>
        <path d="M54 190 Q94 180 134 190 T192 190" fill="none" stroke="#BCE0F2" stroke-width="4.5"/>
        <polygon points="120,56 78,132 162,132" fill="#FFFDF8" stroke="#3D322C" stroke-width="5"/>
        <polygon points="120,56 120,132 162,132" fill="#DCEFF8" stroke="#3D322C" stroke-width="4"/>
        <polygon points="46,126 194,126 168,166 72,166" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.2"/>
        <polygon points="72,166 120,136 168,166" fill="#A9D1E8" stroke="#3D322C" stroke-width="4"/>
        `,
        '#F2F9FD',
        '#CDE2F0'
      );

    case 'paper_plane':
      return WRAP_ICON(
        'p39_plane',
        `
        <path d="M44 174 C66 164 82 156 96 146" fill="none" stroke="#A6C8DC" stroke-width="4.5" stroke-dasharray="8 8"/>
        <polygon points="196,62 46,112 104,132" fill="#FCE094" stroke="#3D322C" stroke-width="5"/>
        <polygon points="196,62 104,132 142,174" fill="#F4C264" stroke="#3D322C" stroke-width="5"/>
        <polygon points="104,132 108,168 128,148" fill="#E3A54A" stroke="#3D322C" stroke-width="4.5"/>
        <line x1="196" y1="62" x2="104" y2="132" stroke="#3D322C" stroke-width="4"/>
        `,
        '#FFF9EC',
        '#F2E0BA'
      );

    case 'paper_tulip':
    default:
      return WRAP_ICON(
        'p39_tulip',
        `
        <line x1="120" y1="126" x2="120" y2="194" stroke="#7AB383" stroke-width="8"/>
        <line x1="120" y1="126" x2="120" y2="194" stroke="#3D322C" stroke-width="3"/>
        <polygon points="120,174 72,146 92,190" fill="#9BC896" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="120,174 168,146 148,190" fill="#82B680" stroke="#3D322C" stroke-width="4.5"/>
        <polygon points="120,52 92,98 120,132 148,98" fill="#F49CAE" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="78,72 96,128 120,132 102,94" fill="#F8BAC7" stroke="#3D322C" stroke-width="4.8"/>
        <polygon points="162,72 144,128 120,132 138,94" fill="#EB879C" stroke="#3D322C" stroke-width="4.8"/>
        `,
        '#F4FAF4',
        '#D0E6D1'
      );
  }
}

export function renderCraftToolSvg(id) {
  switch (id) {
    case 'safe_scissors':
      return WRAP_ICON(
        'p39_scissors',
        `
        <g transform="rotate(-18 120 120)">
          <path d="M116 122 L176 58 C184 52 192 60 186 70 L130 132 Z" fill="#D5DFE6" stroke="#3D322C" stroke-width="4.8"/>
          <path d="M116 122 L182 146 C192 150 188 162 176 160 L114 136 Z" fill="#C4D1DB" stroke="#3D322C" stroke-width="4.8"/>
          <circle cx="80" cy="96" r="24" fill="none" stroke="#F09AA8" stroke-width="14"/>
          <circle cx="80" cy="96" r="24" fill="none" stroke="#3D322C" stroke-width="4.2"/>
          <circle cx="80" cy="152" r="24" fill="none" stroke="#F09AA8" stroke-width="14"/>
          <circle cx="80" cy="152" r="24" fill="none" stroke="#3D322C" stroke-width="4.2"/>
          <circle cx="122" cy="126" r="6" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
        </g>
        `,
        '#FFF4F7',
        '#F2D2DC'
      );

    case 'glue_stick':
      return WRAP_ICON(
        'p39_glue',
        `
        <g transform="rotate(-16 120 120)">
          <rect x="92" y="46" width="56" height="28" rx="10" fill="#F2F7FA" stroke="#3D322C" stroke-width="4.8"/>
          <rect x="86" y="72" width="68" height="98" rx="14" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.2"/>
          <rect x="96" y="96" width="48" height="48" rx="10" fill="#FFF8EC" stroke="#3D322C" stroke-width="3.8"/>
          <polygon points="120,104 125,115 137,116 128,124 131,136 120,129 109,136 112,124 103,116 115,115" fill="#FCE08E" stroke="#3D322C" stroke-width="2.5"/>
          <rect x="84" y="166" width="72" height="26" rx="9" fill="#F4C266" stroke="#3D322C" stroke-width="4.8"/>
        </g>
        `,
        '#F3F9FD',
        '#CEE2F0'
      );

    case 'pompom_jar':
      return WRAP_ICON(
        'p39_pompom',
        `
        <ellipse cx="120" cy="194" rx="56" ry="10" fill="#E3D9F0"/>
        <rect x="78" y="48" width="84" height="22" rx="9" fill="#C4B1DF" stroke="#3D322C" stroke-width="4.8"/>
        <rect x="66" y="70" width="108" height="120" rx="26" fill="#FFFFFF" fill-opacity="0.78" stroke="#3D322C" stroke-width="5.2"/>
        <circle cx="96" cy="164" r="18" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="136" cy="166" r="18" fill="#FCE08E" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="116" cy="136" r="18" fill="#9BC9B8" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="92" cy="112" r="16" fill="#95C2DE" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="144" cy="118" r="17" fill="#C8B4E3" stroke="#3D322C" stroke-width="3.8"/>
        <circle cx="120" cy="96" r="14" fill="#F5B482" stroke="#3D322C" stroke-width="3.8"/>
        `,
        '#F9F5FD',
        '#E1D5F2'
      );

    case 'play_clay':
    default:
      return WRAP_ICON(
        'p39_clay',
        `
        <ellipse cx="120" cy="188" rx="74" ry="12" fill="#EEDCC2"/>
        <path d="M56 154 C54 114 82 94 114 102 C142 108 156 134 150 162 C144 180 62 182 56 154 Z" fill="#F4C266" stroke="#3D322C" stroke-width="5"/>
        <path d="M118 118 C126 88 158 76 178 96 C194 114 188 154 166 168 C144 180 112 152 118 118 Z" fill="#F19EAE" stroke="#3D322C" stroke-width="5"/>
        <circle cx="102" cy="84" r="24" fill="#9BC8B6" stroke="#3D322C" stroke-width="4.8"/>
        <circle cx="102" cy="84" r="7" fill="#DDF0E7"/>
        <circle cx="94" cy="144" r="4" fill="#3D322C"/>
        <circle cx="114" cy="144" r="4" fill="#3D322C"/>
        <path d="M98 154 C102 159 108 159 112 154" fill="none" stroke="#3D322C" stroke-width="3.5"/>
        `,
        '#FFF8EE',
        '#F0DCBE'
      );
  }
}

export function renderCraftSceneSvg(id) {
  if (id === 'sunny_craft_table') {
    return WRAP_SCENE(
      'p39_scene_table',
      `
      <rect width="1280" height="720" fill="url(#p39_scene_table_bg)"/>
      <rect x="86" y="64" width="320" height="230" rx="28" fill="#DCF1FA" stroke="#3D322C" stroke-width="6"/>
      <circle cx="176" cy="136" r="40" fill="#FCE294"/>
      <line x1="246" y1="64" x2="246" y2="294" stroke="#3D322C" stroke-width="5"/>
      <line x1="86" y1="178" x2="406" y2="178" stroke="#3D322C" stroke-width="5"/>
      <!-- Duvar panosu ve kağıt bayraklar -->
      <rect x="490" y="76" width="696" height="234" rx="24" fill="#F2DEC6" stroke="#3D322C" stroke-width="5.5"/>
      <polygon points="560,114 640,114 640,210 560,210" fill="#F9C5D2" stroke="#3D322C" stroke-width="4"/>
      <polygon points="680,126 768,126 768,220 680,220" fill="#FCE39A" stroke="#3D322C" stroke-width="4"/>
      <polygon points="810,114 900,114 900,208 810,208" fill="#B6DDCF" stroke="#3D322C" stroke-width="4"/>
      <polygon points="944,126 1034,126 1034,224 944,224" fill="#CBE2F4" stroke="#3D322C" stroke-width="4"/>
      <polygon points="1070,118 1148,118 1148,204 1070,204" fill="#DACBF0" stroke="#3D322C" stroke-width="4"/>
      <!-- Geniş ahşap atölye masası -->
      <rect x="52" y="424" width="1176" height="248" rx="30" fill="#E8C297" stroke="#3D322C" stroke-width="6"/>
      <rect x="82" y="446" width="1116" height="200" rx="20" fill="#FFF8EE" stroke="#3D322C" stroke-width="4.5"/>
      <!-- Masadaki renkli kağıtlar ve origami -->
      <rect x="148" y="486" width="144" height="114" rx="10" transform="rotate(-7 220 543)" fill="#F9C2D0" stroke="#3D322C" stroke-width="4"/>
      <rect x="284" y="492" width="144" height="114" rx="10" transform="rotate(6 356 549)" fill="#FCE294" stroke="#3D322C" stroke-width="4"/>
      <rect x="860" y="484" width="146" height="112" rx="10" transform="rotate(-5 933 540)" fill="#B6DDCF" stroke="#3D322C" stroke-width="4"/>
      <polygon points="640,486 588,566 692,566" fill="#9BC8E4" stroke="#3D322C" stroke-width="4.5"/>
      <circle cx="1072" cy="542" r="22" fill="#F4A3B3" stroke="#3D322C" stroke-width="4"/>
      <circle cx="1114" cy="554" r="18" fill="#C4B1DF" stroke="#3D322C" stroke-width="4"/>
      `
    );
  }

  return WRAP_SCENE(
    'p39_scene_stream',
    `
    <rect width="1280" height="720" fill="#DAF0FA"/>
    <circle cx="1060" cy="126" r="54" fill="#FCE292"/>
    <path d="M0 368 C290 318 620 338 940 326 C1100 320 1200 336 1280 350 L1280 720 L0 720 Z" fill="#BEDBA1"/>
    <path d="M-20 510 C220 450 430 578 700 500 C940 430 1120 526 1300 472 L1300 660 C1060 704 860 612 610 662 C340 714 160 622 -20 668 Z" fill="#9BD0EA" stroke="#3D322C" stroke-width="5"/>
    <path d="M90 564 Q190 544 290 564 M560 554 Q660 534 760 554 M960 540 Q1060 520 1160 540" fill="none" stroke="#E4F6FD" stroke-width="6"/>
    <!-- Dere üzerindeki kağıt tekneler -->
    <g transform="translate(360 492)">
      <polygon points="60,0 26,56 94,56" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="8,52 112,52 94,80 26,80" fill="#F4A3B3" stroke="#3D322C" stroke-width="4.5"/>
    </g>
    <g transform="translate(760 468)">
      <polygon points="56,0 24,52 88,52" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
      <polygon points="8,48 104,48 88,74 24,74" fill="#FCE08E" stroke="#3D322C" stroke-width="4.5"/>
    </g>
    <!-- Kıyı çiçekleri -->
    <circle cx="196" cy="436" r="18" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.5"/>
    <circle cx="196" cy="436" r="6" fill="#FCE08E"/>
    <circle cx="1086" cy="416" r="18" fill="#C4B1DF" stroke="#3D322C" stroke-width="3.5"/>
    <circle cx="1086" cy="416" r="6" fill="#FCE08E"/>
    `
  );
}

export function renderMakerPlayCoverSvg(taleId) {
  switch (taleId) {
    case 'tale_warm_simit_morning':
      return WRAP_COVER(
        'p39_cov_simit',
        '#FFE9C8',
        '#F7D5AE',
        `
        <circle cx="180" cy="186" r="96" fill="#FFF7EB" opacity="0.72"/>
        <path d="M180 118 C222 118 252 148 252 190 C252 232 222 260 180 260 C138 260 108 232 108 190 C108 148 138 118 180 118 Z M180 152 C158 152 142 168 142 190 C142 212 158 226 180 226 C202 226 218 212 218 190 C218 168 202 152 180 152 Z" fill="#E3A154" stroke="#3D322C" stroke-width="6" fill-rule="evenodd"/>
        <circle cx="152" cy="138" r="4" fill="#FFF5DA"/>
        <circle cx="208" cy="142" r="4" fill="#FFF5DA"/>
        <circle cx="232" cy="196" r="4" fill="#FFF5DA"/>
        <circle cx="132" cy="204" r="4" fill="#FFF5DA"/>
        <path d="M156 102 C150 90 158 80 154 70 M182 96 C176 84 184 74 180 64 M208 102 C202 90 210 80 206 70" fill="none" stroke="#D9985A" stroke-width="4.5"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#FCE08E" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#D5A678" stroke-width="6"/>
        `
      );

    case 'tale_berry_cupcake_box':
      return WRAP_COVER(
        'p39_cov_cupcake',
        '#FFEBF0',
        '#F6CBD6',
        `
        <circle cx="180" cy="184" r="96" fill="#FFF9FA" opacity="0.78"/>
        <path d="M126 196 L234 196 L220 256 L140 256 Z" fill="#A9D3C7" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M114 196 C110 168 134 156 152 158 C148 136 168 122 188 124 C208 126 218 142 214 156 C234 158 248 172 242 196 Z" fill="#F9B8C6" stroke="#3D322C" stroke-width="5.5"/>
        <circle cx="180" cy="108" r="18" fill="#E86E78" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M168 92 C176 82 184 82 192 92" fill="#7DB584" stroke="#3D322C" stroke-width="3.8"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#F4A3B3" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#E09EAE" stroke-width="6"/>
        `
      );

    case 'tale_friendship_cup':
      return WRAP_COVER(
        'p39_cov_cup',
        '#DFF4E2',
        '#BFE2C4',
        `
        <circle cx="180" cy="184" r="96" fill="#F6FCF6" opacity="0.78"/>
        <path d="M126 130 C98 130 98 178 130 182 M234 130 C262 130 262 178 230 182" fill="none" stroke="#3D322C" stroke-width="6"/>
        <path d="M126 116 L234 116 L222 186 C218 208 202 222 180 222 C158 222 142 208 138 186 Z" fill="#F6C96A" stroke="#3D322C" stroke-width="5.5"/>
        <rect x="168" y="222" width="24" height="24" fill="#E5B150" stroke="#3D322C" stroke-width="4.8"/>
        <rect x="138" y="244" width="84" height="22" rx="8" fill="#8C6B54" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M180 148 C188 138 202 144 198 156 C194 168 180 178 180 178 C180 178 166 168 162 156 C158 144 172 138 180 148 Z" fill="#F08D9C" stroke="#3D322C" stroke-width="3.8"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#8CC494" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#85B98E" stroke-width="6"/>
        `
      );

    case 'tale_rainbow_parkour':
      return WRAP_COVER(
        'p39_cov_parkour',
        '#DCF0FA',
        '#C3E2F4',
        `
        <path d="M74 236 A106 106 0 0 1 286 236" fill="none" stroke="#F4A3B3" stroke-width="18"/>
        <path d="M92 236 A88 88 0 0 1 268 236" fill="none" stroke="#FCE08E" stroke-width="18"/>
        <path d="M110 236 A70 70 0 0 1 250 236" fill="none" stroke="#A6D6A0" stroke-width="18"/>
        <circle cx="180" cy="212" r="34" fill="#FFFDF8" stroke="#3D322C" stroke-width="5"/>
        <polygon points="180,192 186,205 200,206 190,215 192,228 180,221 168,228 170,215 160,206 174,205" fill="#F6C96A" stroke="#3D322C" stroke-width="3"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#8BB9D9" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#8BB9D9" stroke-width="6"/>
        `
      );

    case 'tale_origami_paper_boat':
      return WRAP_COVER(
        'p39_cov_boat',
        '#E1F3FC',
        '#BFE1F2',
        `
        <circle cx="180" cy="178" r="94" fill="#FFFFFF" opacity="0.72"/>
        <polygon points="180,104 134,186 226,186" fill="#FFFDF8" stroke="#3D322C" stroke-width="5.5"/>
        <polygon points="94,180 266,180 236,226 124,226" fill="#8BBBD9" stroke="#3D322C" stroke-width="5.5"/>
        <path d="M74 246 Q128 232 180 246 T286 246" fill="none" stroke="#6FAAD0" stroke-width="7"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#9BC9E3" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#88B9D6" stroke-width="6"/>
        `
      );

    case 'tale_pompom_crane_workshop':
    default:
      return WRAP_COVER(
        'p39_cov_crane',
        '#F4ECFC',
        '#DFCFF3',
        `
        <circle cx="180" cy="182" r="96" fill="#FFFFFF" opacity="0.76"/>
        <polygon points="180,174 96,124 152,196" fill="#F7BAC7" stroke="#3D322C" stroke-width="5"/>
        <polygon points="180,174 264,120 210,196" fill="#F19EAE" stroke="#3D322C" stroke-width="5"/>
        <polygon points="146,196 180,168 214,196 180,234" fill="#FAD2DC" stroke="#3D322C" stroke-width="5"/>
        <circle cx="108" cy="236" r="16" fill="#FCE08E" stroke="#3D322C" stroke-width="4"/>
        <circle cx="252" cy="236" r="16" fill="#9BC9B8" stroke="#3D322C" stroke-width="4"/>
        <rect x="64" y="308" width="232" height="64" rx="20" fill="#FFFDF8" stroke="#3D322C" stroke-width="4.5"/>
        <circle cx="102" cy="340" r="14" fill="#C4B1DF" stroke="#3D322C" stroke-width="3.5"/>
        <path d="M132 332 L262 332 M132 350 L236 350" stroke="#B6A0D4" stroke-width="6"/>
        `
      );
  }
}

export function getMakerPlayTaleById(id) {
  return MAKER_PLAY_TALES_6.find((t) => t.id === id) || MAKER_PLAY_TALES_6[0];
}

export function playCraftSparkleCue(freq = 659.25) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    [freq, freq * 1.33].forEach((n, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  } catch {
    // Web Audio kısıtlıysa sessiz devam et
  }
}

if (typeof window !== 'undefined') {
  window.BDS_MAKER_PLAY_PACK39 = {
    ORIGAMI_CRAFTS_4,
    CRAFT_TOOLS_4,
    CRAFT_SCENES_2,
    MAKER_PLAY_TALES_6,
    renderOrigamiCraftSvg,
    renderCraftToolSvg,
    renderCraftSceneSvg,
    renderMakerPlayCoverSvg,
    getMakerPlayTaleById,
    playCraftSparkleCue,
  };
}
