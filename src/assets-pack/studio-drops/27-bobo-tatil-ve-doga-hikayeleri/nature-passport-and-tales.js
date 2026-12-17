/**
 * Boya · Duy · Söyle — Studio Drop Paket 27: Doğa Pasaportu, Uçurtma Şenliği & 6 Yeni Hikâye
 * Dosya: src/assets-pack/studio-drops/27-bobo-tatil-ve-doga-hikayeleri/nature-passport-and-tales.js
 *
 * - 8 Doğa & Mevsim Kâşif Pasaport Pulu (220×220 SVG)
 * - 2 adet 16:9 Uçurtma Tepesi & Kâşif Masası Sahnesi (1280×720 SVG)
 * - 6 adet yepyeni 4-sahneli "Kamp, Hava Durumu & Gökkuşağı" Hikâyesi (`NATURE_RAINBOW_TALES_6`) + 6 kapak SVG (320×220)
 */

export const EXPLORER_STAMPS_8 = Object.freeze([
  { id: 'tent_builder', fileName: 'stamp-tent-builder.svg', trName: 'Çadır Kurucusu', enName: 'Tent Builder', color: '#E07A5F', cheerTr: 'Orman çadırını ustaca kurdun!' },
  { id: 'bird_watcher', fileName: 'stamp-bird-watcher.svg', trName: 'Kuş Gözlemcisi', enName: 'Bird Watcher', color: '#6BA3BE', cheerTr: 'Dürbünle mavi serçeyi sessizce selamladın!' },
  { id: 'rainbow_painter', fileName: 'stamp-rainbow-painter.svg', trName: 'Gökkuşağı Ressamı', enName: 'Rainbow Artist', color: '#F2CC8F', cheerTr: 'Gökyüzünü gökkuşağıyla süsledin!' },
  { id: 'color_wizard', fileName: 'stamp-color-wizard.svg', trName: 'Renk Sihirbazı', enName: 'Color Wizard', color: '#B8A1D9', cheerTr: 'İki rengi karıştırıp yeni bir renk keşfettin!' },
  { id: 'firefly_friend', fileName: 'stamp-firefly-friend.svg', trName: 'Ateşböceği Dostu', enName: 'Firefly Friend', color: '#F2CC8F', cheerTr: 'Ateşböceklerini doğaya özgürce uğurladın!' },
  { id: 'snow_sculptor', fileName: 'stamp-snow-sculptor.svg', trName: 'Kar Heykeltıraşı', enName: 'Snow Sculptor', color: '#6BA3BE', cheerTr: 'Pamuk kardan gülümseyen bir dost yaptın!' },
  { id: 'kite_flyer', fileName: 'stamp-kite-flyer.svg', trName: 'Uçurtma Kaptanı', enName: 'Kite Captain', color: '#E07A5F', cheerTr: 'Rüzgârla dans eden uçurtmayı bulutlara çıkardın!' },
  { id: 'forest_keeper', fileName: 'stamp-forest-keeper.svg', trName: 'Orman Koruyucusu', enName: 'Forest Keeper', color: '#81B29A', cheerTr: 'Doğayı temiz ve sevgiyle korudun!' },
]);

export const FESTIVAL_SCENES_2 = Object.freeze([
  { id: 'kite_hill', fileName: 'scene-kite-hill.svg', trName: 'Rüzgârlı Uçurtma Tepesi', enName: 'Breezy Kite Hill' },
  { id: 'passport_desk', fileName: 'scene-passport-desk.svg', trName: 'Kâşif Pasaportu Masası', enName: 'Explorer Passport Desk' },
]);

export const NATURE_RAINBOW_TALES_6 = Object.freeze([
  {
    id: 'camp_marshmallow_moon',
    fileName: 'cover-camp-marshmallow-moon.svg',
    titleTr: 'Ay Işığında Çadır & Marshmallow',
    titleEn: 'Moonlight Tent and Marshmallows',
    taglineTr: 'Bobo ile Pipo yıldızların altında çadır kurup tatlı marshmallow kızarttı!',
    valueTr: 'Doğa Sevgisi & Yardımlaşma',
    stageType: 'camp_night',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Çam ormanına geldik! Haydi kırmızı çadırımızı kuralım.', age34En: 'We reached the pine forest! Let us pitch our cozy tent.', age57Tr: 'Bobo ve Kirpi Pipo güneş batarken çamlık çayırda üçgen çadırlarını el ele kurdu.', age57En: 'As sunset glowed, Bobo and Pipo pitched their triangle tent together in the pine clearing.', interactiveActionTr: 'Çadırı Kur!', funnyTwistTr: 'Çadırın tepesindeki sarı bayrak rüzgârla neşeyle dalgalandı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'curious_lean', friendMotion: 'giggle_wiggle', age34Tr: 'Fener yandı! Bak, kozalaklar çadırın önünde bekliyor.', age34En: 'The lantern is on! Look, pinecones are by the tent.', age57Tr: 'Pipo kamp fenerini yakınca gökyüzünde pırıl pırıl yıldızlar ve gülümseyen Ay Dede belirdi.', age57En: 'When Pipo lit the camp lantern, bright stars and a smiling moon appeared overhead.', interactiveActionTr: 'Feneri Yak!', funnyTwistTr: 'Çadırın gölgesinde iki komik tavşan kulağı şekli çıktı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Çıtır çıtır kamp ateşi! Marshmallow pamuk gibi oldu!', age34En: 'Cozy campfire! The marshmallow is fluffy like a cloud!', age57Tr: 'İki dost sıcak ateşin etrafında oturup birbirine ormanın en neşeli bilmecelerini sordu.', age57En: 'Sitting by the warm fire, both friends shared happy forest riddles and giggles.', interactiveActionTr: 'Marshmallow Kızart!', funnyTwistTr: 'Pipo’nun burnuna minicik beyaz bir marshmallow lekesi bulaştı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızların altında kamp yapmak harika! İyi geceler orman.', age34En: 'Camping under the stars is wonderful! Good night forest.', age57Tr: 'Kamp günü huzurla bitti. Çadırda uyumadan önce ne yapalım?', age57En: 'Camp day ended peacefully. What shall we do inside the tent?', interactiveActionTr: 'Yıldızlara El Salla!', funnyTwistTr: 'Kayan bir yıldız çadırın üstünden geçip "İyi geceler!" dedi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Gölge Kuklası Oynayalım', replyTr: 'Fener ışığında tavşan ve kuş gölgeleri dans etti!', replyEn: 'Bunny and bird shadows danced in lantern light!' },
      { id: 'c2', labelTr: 'Cırcır Böceği Ninnisi Dinleyelim', replyTr: 'Cır-cır ninni eşliğinde tatlı rüyalar başladı!', replyEn: 'Sweet dreams began with the cricket lullaby!' },
    ],
  },
  {
    id: 'camp_firefly_dance',
    fileName: 'cover-camp-firefly-dance.svg',
    titleTr: 'Ateşböceklerinin Özgürlük Dansı',
    titleEn: 'Dance of the Free Fireflies',
    taglineTr: 'Bobo ile Lulu ateşböceklerine teşekkür edip onları gökyüzüne uğurladı!',
    valueTr: 'Canlılara Saygı',
    stageType: 'camp_day',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Büyüteçle yaprağa bak! Minicik uğur böceği gülümsüyor.', age34En: 'Look through the explorer glass! A tiny ladybug smiles.', age57Tr: 'Bobo ve Baykuş Lulu ormanda büyüteçle kozalakları, benekli mantarları ve yaprakları inceledi.', age57En: 'Bobo and Owl Lulu explored pinecones, spotted mushrooms, and leaves with their explorer glass.', interactiveActionTr: 'Büyüteçle Bak!', funnyTwistTr: 'Uğur böceği kanatlarını açıp Bobo’nun şapkasına kondu!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Akşam olunca minik ışıklar parladı! Ateşböcekleri geldi!', age34En: 'Tiny lights twinkled at dusk! The fireflies arrived!', age57Tr: 'Üç meraklı ateşböceği kamp fenerinin etrafında altın halkalar çizerek dans etmeye başladı.', age57En: 'Three curious fireflies danced in golden rings around the warm camp lantern.', interactiveActionTr: 'Işıkları İzle!', funnyTwistTr: 'Ateşböcekleri havada kocaman bir kalp şekli çizdi!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Onların evi koca orman! Haydi özgürce uçsunlar!', age34En: 'Their home is the big forest! Let them fly free!', age57Tr: 'Bobo kavanozun kapağını sevgiyle açık tuttu; ateşböcekleri pır-pır diye çam ağaçlarına yükseldi.', age57En: 'Bobo kept the jar open with love, and the fireflies floated happily back to the pines.', interactiveActionTr: 'Özgür Bırak!', funnyTwistTr: 'Giderken parlayan minik bir Ateşböceği Dostu pulu bıraktılar!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Doğadaki her canlıyı sevgiyle koruruz!', age34En: 'We care for every creature in nature!', age57Tr: 'Harika bir kâşif oldun! Doğa defterine hangi orman hazinesini çizelim?', age57En: 'You are a wonderful explorer! Which woodland find shall we sketch?', interactiveActionTr: 'Deftere Çiz!', funnyTwistTr: 'Lulu’nun fırçası defterde altın yıldızlar saçtı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Benekli Uğur Böceği', replyTr: 'Kırmızı benekli uğur böceği defterin en neşeli sayfası oldu!', replyEn: 'The spotted ladybug brightened your nature journal!' },
      { id: 'c2', labelTr: 'Parlayan Ateşböcekleri', replyTr: 'Sayfan yıldızlı gece gibi pırıl pırıl parladı!', replyEn: 'Your page glowed like a starry forest night!' },
    ],
  },
  {
    id: 'weather_rain_puddle',
    fileName: 'cover-weather-rain-puddle.svg',
    titleTr: 'Şemsiyeli Su Birikintisi Zıplaması',
    titleEn: 'Umbrella Puddle Hop',
    taglineTr: 'Yağmur yağınca Bobo ile Toto gökkuşağı şemsiyeyle şıp-şıp zıpladı!',
    valueTr: 'Her Havada Neşe',
    stageType: 'rainbow',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Şıp, şıp, şıp! Pamuk bulut tatlı yağmur damlaları gönderiyor.', age34En: 'Drip, drop! The fluffy cloud sends gentle raindrops.', age57Tr: 'Çayırda minik yağmur damlaları başlayınca Bobo hemen rengârenk gökkuşağı şemsiyesini açtı.', age57En: 'When gentle raindrops started on the meadow, Bobo popped open his rainbow umbrella.', interactiveActionTr: 'Şemsiyeyi Aç!', funnyTwistTr: 'Şemsiye açılınca üstünden komik bir ksilofon sesi çıktı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bir, iki, üç—şıp! Su birikintisinde halkalar oluştu!', age34En: 'One, two, three—splash! Ripples danced in the puddle!', age57Tr: 'Toto çizmeleriyle zıplayınca su damlaları parlayan küçük boncuklar gibi havaya sıçradı.', age57En: 'Toto hopped in his boots and shiny water droplets sparkled in the air!', interactiveActionTr: 'Şıp-Şıp Zıpla!', funnyTwistTr: 'Minik bir kurbağa da onlara katılıp "Vrak, harika!" dedi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Bak gökyüzüne! Güneş çıktı ve dev gökkuşağı açtı!', age34En: 'Look up! The sun came out and painted a giant rainbow!', age57Tr: 'Yağmur dinip güneş gülümseyince tepenin üstünde yedi renkli kocaman bir gökkuşağı parladı.', age57En: 'As the sun smiled through the rain, a huge rainbow arched across the hill.', interactiveActionTr: 'Gökkuşağını Karşıla!', funnyTwistTr: 'Gökkuşağının ucunda iki pamuk bulut alkış tuttu!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Yağmur da güneş de doğaya çok yakışıyor!', age34En: 'Both rain and sunshine make nature bloom!', age57Tr: 'Yağmur sonrası çayır mis gibi kokuyor. Şimdi hangi oyunu oynayalım?', age57En: 'The meadow smells fresh after the rain. What shall we play now?', interactiveActionTr: 'Gökkuşağını Selamla!', funnyTwistTr: 'Bütün çiçekler su içip neşeyle başlarını kaldırdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kâğıt Gemi Yüzdürelim', replyTr: 'Renkli kâğıt gemimiz su birikintisinde süzüldü!', replyEn: 'Our paper boat sailed happily across the puddle!' },
      { id: 'c2', labelTr: 'Gökkuşağı Renklerini Sayalım', replyTr: 'Kırmızı, turuncu, sarı, yeşil, mavi, mor—hepsi parlıyor!', replyEn: 'Red, orange, yellow, green, blue, purple—all shining!' },
    ],
  },
  {
    id: 'weather_color_magic',
    fileName: 'cover-weather-color-magic.svg',
    titleTr: 'Sarı ile Mavi Sarılınca Ne Oldu?',
    titleEn: 'When Yellow Hugged Blue',
    taglineTr: 'Renk laboratuvarında ana renkler sarılınca yepyeni renkler doğdu!',
    valueTr: 'Merak & Keşif',
    stageType: 'passport',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Masada üç sihirli boya kavanozu var: Kırmızı, Sarı ve Mavi!', age34En: 'Three magic paint jars sit on the desk: Red, Yellow, and Blue!', age57Tr: 'Ressam Baykuş Lulu ile Bobo gökkuşağı atölyesinde renk karıştırma deneyine başladı.', age57En: 'Artist Owl Lulu and Bobo began a playful color-mixing experiment in their studio.', interactiveActionTr: 'Sarı + Mavi Karıştır!', funnyTwistTr: 'İki kavanoz kucaklaşınca puf diye parlak Yaprak Yeşili doğdu!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Vay! Şimdi Kırmızı ile Sarı el ele tutuşsun!', age34En: 'Whoa! Now let Red and Yellow hold hands!', age57Tr: 'Kırmızı ve sarı damlalar birlikte dönünce mandalina gibi sıcacık Turuncu ortaya çıktı!', age57En: 'Red and yellow swirled together and blossomed into warm tangerine Orange!', interactiveActionTr: 'Kırmızı + Sarı Karıştır!', funnyTwistTr: 'Turuncu boya kavanozu kıkırdayıp minik güneşler çizdi!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Son deney: Kırmızı + Mavi! İşte masal rengi Mor!', age34En: 'Final mix: Red + Blue! Hello storybook Purple!', age57Tr: 'Altı renk kavanozu yan yana dizilince atölyede gerçek bir gökkuşağı şöleni oluştu.', age57En: 'With all six paint jars lined up, the studio glowed like a true rainbow!', interactiveActionTr: 'Kırmızı + Mavi Karıştır!', funnyTwistTr: 'Altı kavanoz birden do-re-mi-fa-sol-la diye şarkı söyledi!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Harika bir renk sihirbazısın!', age34En: 'You are an amazing color wizard!', age57Tr: 'Renk karışımının sırrını çözdün! Bu yeni renklerle ne boyayalım?', age57En: 'You unlocked color magic! What shall we paint with these new colors?', interactiveActionTr: 'Fırçanı Salla!', funnyTwistTr: 'Kâğıdın üstünde Renk Sihirbazı pasaport pulu belirdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Mor Bir Masal Şatosu', replyTr: 'Kırmızı ve mavi birleşip en tatlı masal şatosunu boyadı!', replyEn: 'Red and blue teamed up for the sweetest storybook castle!' },
      { id: 'c2', labelTr: 'Yeşil Orman & Turuncu Güneş', replyTr: 'Sıcacık ve capcanlı bir doğa tablosu oldu!', replyEn: 'A bright, cozy nature painting came to life!' },
    ],
  },
  {
    id: 'nature_snow_bunny',
    fileName: 'cover-nature-snow-bunny.svg',
    titleTr: 'Yumuşacık Kar Tavşanı Heykeli',
    titleEn: 'The Fluffy Snow Bunny',
    taglineTr: 'Kar yağınca Bobo ile Pipo atkılı, gülümseyen bir kar tavşanı yaptı!',
    valueTr: 'Yaratıcılık & Paylaşım',
    stageType: 'snow',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Lapa lapa kar yağıyor! Yumuşak atkımızı taktık.', age34En: 'Soft snowflakes are falling! Our cozy scarves are on.', age57Tr: 'Çayır bembeyaz kar taneleriyle örtülünce Bobo ve Pipo eldivenlerini giyip dışarı koştu.', age57En: 'When soft snow blanketed the meadow, Bobo and Pipo bundled up and ran outside.', interactiveActionTr: 'Kar Topu Yuvarla!', funnyTwistTr: 'Yuvarlanan kar topu kendi kendine gülümseyen kocaman bir göbeğe dönüştü!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'tool_action', friendMotion: 'giggle_wiggle', age34Tr: 'Kardan adama uzun iki kulak yaptık—işte Kar Tavşanı!', age34En: 'We added two long ears—meet our Snow Bunny!', age57Tr: 'Bobo kozalaklardan göz, Pipo ise kendi yeşil atkısını kar tavşanının boynuna sardı.', age57En: 'Bobo used pinecones for eyes and Pipo wrapped his cozy green scarf around the snow bunny!', interactiveActionTr: 'Atkıyı Sar!', funnyTwistTr: 'İki minik serçe gelip kar tavşanının kulağına tünedi!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Kar taneleri burnumuza kondu, hihihi!', age34En: 'Snowflakes landed on our noses, hehehe!', age57Tr: 'İki dost kar tavşanının etrafında el ele dönüp kış şarkısı söyledi.', age57En: 'Both friends spun happily around their snow bunny singing a cheerful winter song.', interactiveActionTr: 'Kar Dansı Yap!', funnyTwistTr: 'Gökyüzünden yıldız şeklinde dev bir kar tanesi süzüldü!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Oyun bitti, şimdi sıcak ıhlamur ve sohbet vakti!', age34En: 'Playtime done—time for a warm cozy drink!', age57Tr: 'Kar Heykeltıraşı pulunu kazandın! Kar tavşanına son dokunuş ne olsun?', age57En: 'You earned the Snow Sculptor stamp! What final touch shall we give the snow bunny?', interactiveActionTr: 'Heykeli Alkışla!', funnyTwistTr: 'Kar tavşanı kış güneşinde inci gibi parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Altın Yapraktan Papyon', replyTr: 'Çok şık bir kar tavşanı oldu!', replyEn: 'What a dapper snow bunny!' },
      { id: 'c2', labelTr: 'Kuşlar İçin Minik Yem Tabağı', replyTr: 'Serçeler neşeyle cıvıldayıp teşekkür etti!', replyEn: 'The sparrows chirped a happy thank you!' },
    ],
  },
  {
    id: 'nature_kite_breeze',
    fileName: 'cover-nature-kite-breeze.svg',
    titleTr: 'Gökkuşağı Uçurtmasının Rüzgâr Macerası',
    titleEn: 'The Rainbow Kite Adventure',
    taglineTr: 'Neşeli esintiyle uçurtma bulutlara kadar yükselip herkese el salladı!',
    valueTr: 'Sabır & Özgüven',
    stageType: 'kite',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Fiuuu! Rüzgâr tepede tatlı tatlı esiyor!', age34En: 'Whoosh! A playful breeze blows across the hill!', age57Tr: 'Bobo ve Toto rengârenk kuyruklu gökkuşağı uçurtmasını alıp rüzgârlı tepeye çıktı.', age57En: 'Bobo and Toto carried their rainbow-tailed kite up to the breezy hilltop.', interactiveActionTr: 'Rüzgârı Hisset!', funnyTwistTr: 'Rüzgâr Bobo’nun kulaklarını komikçe gıdıkladı!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Koşuyoruz... Bir, iki, üç! Uçurtma havalandı!', age34En: 'Running... One, two, three! The kite is flying!', age57Tr: 'İlk denemede uçurtma yere konsa da pes etmediler; ikinci denemede bulutlara yükseldi!', age57En: 'After one gentle dip, they tried again—and up, up it soared toward the clouds!', interactiveActionTr: 'Uçurtmayı Uçur!', funnyTwistTr: 'Uçurtmanın kurdeleli kuyruğu havada sekiz çizdi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bak Bobo, uçurtma bulutla selamlaşıyor!', age34En: 'Look Bobo, the kite is waving at the cloud!', age57Tr: 'Toto ipi tutarken iki renkli kelebek de uçurtmayla yarış yapıp onları güldürdü.', age57En: 'While Toto held the spool, two butterflies raced the kite and made everyone laugh.', interactiveActionTr: 'İpi Salla!', funnyTwistTr: 'Uçurtma gökyüzünde "Yaşasın!" der gibi takla attı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Denemekten vazgeçmeyince uçurtmamız göklere çıktı!', age34En: 'Trying again helped our kite reach the sky!', age57Tr: 'Uçurtma Kaptanı oldun! Doğa Pasaportundaki son pulu hangi macera için yapıştıralım?', age57En: 'You are a Kite Captain! Which adventure stamp shall we place next?', interactiveActionTr: 'Pulu Yapıştır!', funnyTwistTr: 'Pasaportun bütün pulları yıldız gibi parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Uçurtma Kaptanı Pulu', replyTr: 'Rüzgâr seni alkışladı, harika kaptan!', replyEn: 'The breeze cheered for you, awesome captain!' },
      { id: 'c2', labelTr: 'Orman Koruyucusu Pulu', replyTr: 'Bütün orman dostları sana teşekkür etti!', replyEn: 'All the forest friends thanked you!' },
    ],
  },
]);

export function getNatureRainbowTaleById(taleId) {
  return NATURE_RAINBOW_TALES_6.find((t) => t.id === taleId) || NATURE_RAINBOW_TALES_6[0];
}

let passportAudioCtx = null;

/**
 * Pasaport pulu kazanma tınısı (Web Audio API).
 */
export function playStampUnlockCue() {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!passportAudioCtx) passportAudioCtx = new Ctx();
  if (passportAudioCtx.state === 'suspended') passportAudioCtx.resume().catch(() => {});

  const now = passportAudioCtx.currentTime;
  [440, 554.37, 659.25, 880].forEach((hz, idx) => {
    const osc = passportAudioCtx.createOscillator();
    const gain = passportAudioCtx.createGain();
    const st = now + idx * 0.07;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.12, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(passportAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.3);
  });
  return true;
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.042 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 8 Doğa Pasaportu Pulu SVG üreticisi (220×220).
 * @param {'tent_builder'|'bird_watcher'|'rainbow_painter'|'color_wizard'|'firefly_friend'|'snow_sculptor'|'kite_flyer'|'forest_keeper'} stampId
 * @param {{ uid?: string }} [options]
 */
export function renderExplorerStampSvg(stampId = 'tent_builder', { uid = 'p27st' } = {}) {
  const st = EXPLORER_STAMPS_8.find((s) => s.id === stampId) || EXPLORER_STAMPS_8[0];
  const u = `${uid}_${st.id}`;
  let icon = '';
  if (stampId === 'tent_builder') {
    icon = `<path d="M110 66 L152 142 L68 142 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/><path d="M110 98 L128 142 L92 142 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3"/>`;
  } else if (stampId === 'bird_watcher') {
    icon = `<circle cx="92" cy="112" r="22" fill="${st.color}" stroke="#3D322C" stroke-width="3.6"/><circle cx="128" cy="112" r="22" fill="${st.color}" stroke="#3D322C" stroke-width="3.6"/><circle cx="92" cy="112" r="9" fill="#FFFDF7"/><circle cx="128" cy="112" r="9" fill="#FFFDF7"/>`;
  } else if (stampId === 'rainbow_painter') {
    icon = `<path d="M70 132 C74 84 146 84 150 132" fill="none" stroke="#E07A5F" stroke-width="10" stroke-linecap="round"/><path d="M84 132 C88 98 132 98 136 132" fill="none" stroke="#F2CC8F" stroke-width="10" stroke-linecap="round"/><path d="M98 132 C100 112 120 112 122 132" fill="none" stroke="#81B29A" stroke-width="10" stroke-linecap="round"/>`;
  } else if (stampId === 'color_wizard') {
    icon = `<circle cx="94" cy="108" r="22" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/><circle cx="126" cy="108" r="22" fill="#6BA3BE" opacity="0.82" stroke="#3D322C" stroke-width="3.2"/><circle cx="110" cy="128" r="20" fill="#B8A1D9" opacity="0.86" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (stampId === 'firefly_friend') {
    icon = `<circle cx="110" cy="108" r="26" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/><path d="M110 66 L110 76 M110 140 L110 150 M68 108 L78 108 M142 108 L152 108" stroke="#3D322C" stroke-width="4" stroke-linecap="round"/>`;
  } else if (stampId === 'snow_sculptor') {
    icon = `<circle cx="110" cy="128" r="24" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/><circle cx="110" cy="92" r="16" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/><path d="M94 106 L126 106" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>`;
  } else if (stampId === 'kite_flyer') {
    icon = `<path d="M110 62 L144 104 L110 146 L76 104 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8" stroke-linejoin="round"/><path d="M110 146 C104 162 122 164 114 176" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  } else {
    icon = `<path d="M110 66 C144 76 146 122 110 146 C74 122 76 76 110 66 Z" fill="${st.color}" stroke="#3D322C" stroke-width="3.8"/><path d="M110 86 L110 154" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${st.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="24" y="24" width="172" height="172" rx="28" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-dasharray="10 6"/>
    <rect x="38" y="38" width="144" height="144" rx="20" fill="#FFF8EC" stroke="${st.color}" stroke-width="4"/>
    ${icon}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Uçurtma Tepesi & Kâşif Pasaportu Masası Sahnesi SVG üreticisi (1280×720).
 * @param {'kite_hill'|'passport_desk'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderFestivalSceneSvg(sceneId = 'kite_hill', { uid = 'p27s' } = {}) {
  const u = `${uid}_${sceneId}`;
  if (sceneId === 'passport_desk') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="passport_desk">
      <defs>${paperFilter(u)}</defs>
      <g filter="url(#${u}_paper)">
        <rect width="1280" height="720" fill="#E6BE8A"/>
        <rect x="76" y="68" width="1128" height="584" rx="38" fill="#FFF8EC" stroke="#3D322C" stroke-width="4.8"/>
        <path d="M640 68 L640 652" stroke="#D8C2A7" stroke-width="4" stroke-dasharray="12 12"/>
        <rect x="132" y="132" width="448" height="456" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
        <rect x="700" y="132" width="448" height="456" rx="24" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.6"/>
      </g>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="kite_hill">
    <defs>
      ${paperFilter(u)}
      <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#B9DFF0"/><stop offset="100%" stop-color="#FFFDF7"/>
      </linearGradient>
    </defs>
    <g filter="url(#${u}_paper)">
      <rect width="1280" height="720" fill="url(#${u}_sky)"/>
      <!-- Soaring rainbow kite -->
      <path d="M880 120 L954 202 L880 286 L806 202 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M880 120 L954 202 L880 202 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M880 286 C832 346 924 410 830 490" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="856" cy="342" r="10" fill="#81B29A" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="888" cy="404" r="10" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M0 456 C360 364 920 388 1280 462 L1280 720 L0 720 Z" fill="#8DC2A6" stroke="#3D322C" stroke-width="4.4"/>
    </g>
  </svg>`;
}

/**
 * 6 Yeni Doğa & Gökkuşağı Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderNatureRainbowCoverSvg(taleId, { uid = 'p27c' } = {}) {
  const tale = getNatureRainbowTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    camp_night: { bg: '#E6E2F5', band: '#5C5B8B', star: '#F2CC8F' },
    camp_day: { bg: '#E7F5EC', band: '#81B29A', star: '#E39B5A' },
    rainbow: { bg: '#EBF7FC', band: '#6BA3BE', star: '#E07A5F' },
    passport: { bg: '#FFF2E0', band: '#E39B5A', star: '#B8A1D9' },
    snow: { bg: '#EDF6FB', band: '#6BA3BE', star: '#FFFDF7' },
    kite: { bg: '#FFF5E8', band: '#E07A5F', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.rainbow;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${c.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${c.band}" opacity="0.3"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${c.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_NATURE_PASSPORT_PACK27 = {
    EXPLORER_STAMPS_8,
    FESTIVAL_SCENES_2,
    NATURE_RAINBOW_TALES_6,
    getNatureRainbowTaleById,
    playStampUnlockCue,
    renderExplorerStampSvg,
    renderFestivalSceneSvg,
    renderNatureRainbowCoverSvg,
  };
}
