/**
 * Boya · Duy · Söyle — Studio Drop Paket 30: Küçük Bilim Bahçesi & 6 Yeni Hikâye (30/30 Final!)
 * Dosya: src/assets-pack/studio-drops/30-kucuk-bilim-bahcesi-ve-hikayeler/science-garden-and-tales.js
 *
 * - 4 Aşamalı Tohumdan Güneş Çiçeğine Büyüme Seti (220×220 SVG)
 * - 4 Eğlenceli Keşif & Bilim Aracı (220×220 SVG — Süzgeç, Mıknatıs, Gökkuşağı Prizması, Ahşap Terazi)
 * - 2 adet 16:9 Cam Sera & Keşif Masası Sahnesi (1280×720 SVG)
 * - 6 adet yepyeni 4-sahneli "Dinozor, Masal Treni & Bilim Bahçesi" Hikâyesi (`GRAND_DISCOVERY_TALES_6`) + 6 kapak SVG (320×220)
 */

export const PLANT_STAGES_4 = Object.freeze([
  { step: 1, id: 'seed', fileName: 'plant-01-seed.svg', trName: 'Minik Tohum', enName: 'Tiny Seed', cheerTr: 'Toprağa minicik tohumumuzu sevgiyle ektik!' },
  { step: 2, id: 'sprout', fileName: 'plant-02-sprout.svg', trName: 'Yeşil Filiz', enName: 'Green Sprout', cheerTr: 'Su ve güneşle iki taze yaprak başını uzattı!' },
  { step: 3, id: 'bud', fileName: 'plant-03-bud.svg', trName: 'Tatlı Tomurcuk', enName: 'Flower Bud', cheerTr: 'Tomurcuk açılmak üzere, az kaldı!' },
  { step: 4, id: 'sunflower', fileName: 'plant-04-sunflower.svg', trName: 'Güneş Çiçeği', enName: 'Happy Sunflower', cheerTr: 'Yaşasın! Kocaman gülümseyen güneş çiçeği açtı!' },
]);

export const SCIENCE_TOOLS_4 = Object.freeze([
  { id: 'watering_can', fileName: 'sci-watering-can.svg', trName: 'Bahçe Süzgeci', enName: 'Watering Can', actionTr: 'Sula!', cheerTr: 'Şıp-şıp! Toprak su içti, filiz büyümeye başladı!' },
  { id: 'magnet', fileName: 'sci-magnet.svg', trName: 'Sihirli Mıknatıs', enName: 'Magic Magnet', actionTr: 'Çek!', cheerTr: 'Tık! Mıknatıs metal yıldızları kendine çekti!' },
  { id: 'prism', fileName: 'sci-prism.svg', trName: 'Gökkuşağı Prizması', enName: 'Rainbow Prism', actionTr: 'Işık Tut!', cheerTr: 'Vay canına! Güneş ışığı prizmadan gökkuşağına bölündü!' },
  { id: 'balance_scale', fileName: 'sci-balance-scale.svg', trName: 'Ahşap Terazi', enName: 'Wooden Scale', actionTr: 'Dengele!', cheerTr: 'İki kefe tam dengede! Harika bir bilim gözlemi!' },
]);

export const SCIENCE_SCENES_2 = Object.freeze([
  { id: 'glass_greenhouse', fileName: 'sci-glass-greenhouse.svg', trName: 'Güneşli Cam Sera', enName: 'Sunny Greenhouse' },
  { id: 'discovery_bench', fileName: 'sci-discovery-bench.svg', trName: 'Ahşap Keşif Masası', enName: 'Discovery Bench' },
]);

export const GRAND_DISCOVERY_TALES_6 = Object.freeze([
  {
    id: 'dino_egg_surprise',
    fileName: 'cover-dino-egg-surprise.svg',
    titleTr: 'Benekli Yumurtadan Çıkan Minik Pıtır',
    titleEn: 'Baby Dino from the Spotted Egg',
    taglineTr: 'Bobo ile Pipo dinozor vadisinde kıpırdayan benekli bir yumurta buldu!',
    valueTr: 'Şefkat & Dostluk',
    stageType: 'dino_valley',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'curious_lean', age34Tr: 'Bak Pipo! Eğrelti yapraklarının arasında benekli bir yumurta var!', age34En: 'Look Pipo! A spotted egg sits among the ferns!', age57Tr: 'Bobo ve Kirpi Pipo güneşli dinozor vadisinde dolaşırken tık-tık diye sallanan kocaman bir yumurta gördü.', age57En: 'Walking in Sunny Dino Valley, Bobo and Pipo spotted a big speckled egg gently wobbling.', interactiveActionTr: 'Yumurtaya Dinle!', funnyTwistTr: 'Yumurtanın içinden "Hihihi!" diye minicik bir kıkırtı geldi!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Çıt! Kabuk açıldı ve Minik Pıtır el salladı!', age34En: 'Pop! The shell opened and Baby Dino waved hello!', age57Tr: 'Yeşil, gülümseyen Minik Pıtır yumurtadan çıkıp Bobo’nun burnuna tatlı bir öpücük kondurdu.', age57En: 'Smiling green Baby Dino popped out and gave Bobo a cheerful greeting!', interactiveActionTr: 'Merhaba De!', funnyTwistTr: 'Pıtır sevinçten zıplayıp küçük bir takla attı!' },
      { speaker: 'Bobo', boboMotion: 'warm_hug', friendMotion: 'joy_bounce', age34Tr: 'Pıtır’a taze orman meyveleri ikram ettik!', age34En: 'We shared fresh forest berries with Baby Dino!', age57Tr: 'Pıtır meyveleri yiyip güçlenince Bobo ve Pipo ile eğreltilerin arasında saklambaç oynadı.', age57En: 'After enjoying sweet berries, Baby Dino played hide-and-seek among the ferns.', interactiveActionTr: 'Meyve İkram Et!', funnyTwistTr: 'Pıtır’ın kuyruğu yaprakların arasından sallanıp yerini ele verdi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'clap_dance', friendMotion: 'warm_hug', age34Tr: 'Hoş geldin Minik Pıtır, artık en yakın dostumuzsun!', age34En: 'Welcome Baby Dino, you are our new best friend!', age57Tr: 'Vadide harika bir dost kazandık. Şimdi Pıtır’a hangi oyunu öğretelim?', age57En: 'We made a wonderful new friend. Which game shall we teach Baby Dino?', interactiveActionTr: 'Kutlama Alkışı!', funnyTwistTr: 'Uzun Boyun Bronto da gelip hep birlikte alkış tuttu!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Fosil Fırçasıyla Hazine Avı', replyTr: 'Pıtır kumlardan sarmal bir deniz fosili buldu!', replyEn: 'Baby Dino brushed away sand to find a spiral fossil!' },
      { id: 'c2', labelTr: 'Vadide Zıplama Yarışı', replyTr: 'Pıt-pıt! Herkes kahkahayla bitiş çizgisine ulaştı!', replyEn: 'Hop-hop! Everyone crossed the finish line laughing!' },
    ],
  },
  {
    id: 'dino_leaf_picnic',
    fileName: 'cover-dino-leaf-picnic.svg',
    titleTr: 'Uzun Boyun Bronto’nun Yaprak Pikniği',
    titleEn: 'Gentle Bronto’s Leaf Picnic',
    taglineTr: 'Bronto uzun boynuyla en yüksek dallardan tüm dostlara yaprak topladı!',
    valueTr: 'Yardımlaşma & Paylaşım',
    stageType: 'dino_camp',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Ağaç tepesindeki tatlı yapraklara ulaşamıyoruz!', age34En: 'We cannot reach the sweet leaves at the treetop!', age57Tr: 'Bobo ve Toto dinozor vadisinde piknik örtüsünü serdi ama en taze meyveler yüksek daldaydı.', age57En: 'Bobo and Toto laid out their picnic blanket, but the freshest treats hung high above.', interactiveActionTr: 'Bronto’yu Çağır!', funnyTwistTr: 'Uzun Boyun Bronto gülümseyerek başını bulutların arasından uzattı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Teşekkürler Bronto! Sepetimiz taze yaprakla doldu!', age34En: 'Thank you Bronto! Our basket is full of fresh leaves!', age57Tr: 'Bronto nazikçe uzanıp hem yaprakları hem de bal rengi meyveleri sepete indirdi.', age57En: 'Bronto gently reached up and filled their basket with leaves and sweet berries.', interactiveActionTr: 'Sepeti Doldur!', funnyTwistTr: 'Stego ve Tiri de pikniğe katılıp neşeli bir şarkı söyledi!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Herkes paylaşarak yedi, çok lezzetli!', age34En: 'Everyone shared together, so yummy!', age57Tr: 'Büyük küçük tüm dinozorlar ve dostlar birlikte gülerken gökyüzünden Kanatlı Piter el salladı.', age57En: 'While all the dinos laughed together, Soaring Ptero waved from the sunny sky.', interactiveActionTr: 'Piter’e El Salla!', funnyTwistTr: 'Piter havada kalp şeklinde küçük bir dönüş yaptı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Birlikte olunca her zorluk kolaylaşır!', age34En: 'Together, every challenge becomes easy!', age57Tr: 'Muhteşem bir vadi pikniği oldu. Eve dönerken yanımıza hangi hatırayı alalım?', age57En: 'What a grand valley picnic! Which keepsake shall we bring home?', interactiveActionTr: 'Hatıra Seç!', funnyTwistTr: 'Bronto’nun ayak izi altın güneş ışığında parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bal Rengi Kehribar Taşı', replyTr: 'Güneş gibi parlayan sıcacık bir hatıra!', replyEn: 'A warm keepsake glowing like sunshine!' },
      { id: 'c2', labelTr: 'Eğrelti Yaprağı Çizimi', replyTr: 'Doğa defterimizin en güzel sayfası oldu!', replyEn: 'The loveliest page in our nature journal!' },
    ],
  },
  {
    id: 'train_music_express',
    fileName: 'cover-train-music-express.svg',
    titleTr: 'Çuf-Çuf! Müzikli Masal Treni Yola Çıktı',
    titleEn: 'Choo-Choo! The Musical Story Train',
    taglineTr: 'Altın bileti alan herkes rengârenk vagonlarla taş köprüden geçti!',
    valueTr: 'Birlikte Yolculuk',
    stageType: 'train_bridge',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'joy_bounce', age34Tr: 'Çın-çın! İstasyon zili çaldı, altın biletler hazır!', age34En: 'Ding-ding! Station bell rings, golden tickets ready!', age57Tr: 'Bobo makinist şapkasını taktı, Baykuş Lulu ise rengârenk altı vagonu tek tek lokomotife bağladı.', age57En: 'Bobo wore his conductor cap while Owl Lulu coupled all six colorful train cars.', interactiveActionTr: 'Düdüğü Çal!', funnyTwistTr: 'Lokomotifin bacasından kalp şeklinde bembeyaz bulut çıktı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Çuf-çuf! Çiçek ve müzik vagonu raylarda dans ediyor!', age34En: 'Choo-choo! The flower and music cars dance along!', age57Tr: 'Tren taş köprüden geçerken müzik vagonundan tatlı ksilofon notaları bütün çayırda yankılandı.', age57En: 'Crossing the stone bridge, cheerful xylophone notes floated from the music car.', interactiveActionTr: 'Köprüden Geç!', funnyTwistTr: 'Köprünün altındaki ördekler ritme uyup kanat çırptı!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Piknik vagonunda sıcak kurabiye molası!', age34En: 'Warm cookie break in the picnic car!', age57Tr: 'Güneşli liman istasyonunda durduklarında Pipo ve Toto da el sallayıp yolculuğa katıldı.', age57En: 'At Sunny Harbor Station, Pipo and Toto hopped aboard waving happily.', interactiveActionTr: 'Dostları Karşıla!', funnyTwistTr: 'Yıldızlı son vagonun feneri gökkuşağı gibi parladı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Ne keyifli bir tren yolculuğu oldu!', age34En: 'What a joyful train ride!', age57Tr: 'Masal treni yeni durağa hazır. Bir sonraki vagon hangisi olsun?', age57En: 'The Story Train is ready for the next stop. Which car shall we visit?', interactiveActionTr: 'Yeni Durağa Git!', funnyTwistTr: 'İstasyon zili neşeyle iki kez çınladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Müzik Vagonunda Konser', replyTr: 'Raylar üzerinde harika bir orman konseri başladı!', replyEn: 'A joyful forest concert rolled along the tracks!' },
      { id: 'c2', labelTr: 'Çiçek Vagonunda Bahçe Gezisi', replyTr: 'Papatya kokuları eşliğinde güneşli yolculuk!', replyEn: 'A sunny ride filled with daisy breezes!' },
    ],
  },
  {
    id: 'travel_balloon_clouds',
    fileName: 'cover-travel-balloon-clouds.svg',
    titleTr: 'Gökkuşağı Balonuyla Bulutlara Merhaba',
    titleEn: 'Hello Clouds by Rainbow Balloon',
    taglineTr: 'Bobo ile Pipo sıcak hava balonuna binip kasabayı kuşbakışı izledi!',
    valueTr: 'Hayal Gücü & Cesaret',
    stageType: 'harbor',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Kirpi Pipo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Fııış! Gökkuşağı balonumuz puf diye şişti!', age34En: 'Whoosh! Our rainbow balloon puffed right up!', age57Tr: 'Bobo ve Pipo hasır sepete bindi; renkli sıcak hava balonu yavaşça limandan yükseldi.', age57En: 'Bobo and Pipo stepped into the woven basket as the colorful balloon rose gently.', interactiveActionTr: 'Balonu Yükselt!', funnyTwistTr: 'Aşağıdaki yelkenli tekne oyuncak kadar minik göründü!' },
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Bak Pipo, pamuk bulut tam yanımızda gülümsüyor!', age34En: 'Look Pipo, a fluffy cloud smiles right beside us!', age57Tr: 'Gökyüzünde süzülürken pervaneli masal uçağı ve mavi kuşlar onlara selam verdi.', age57En: 'Drifting through the breeze, the storybook plane and bluebirds waved hello.', interactiveActionTr: 'Buluta El Salla!', funnyTwistTr: 'Bulut gülümseyip sepete iki minik gökkuşağı damlası bıraktı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Yukarıdan tüm kasabamız masal haritası gibi!', age34En: 'From up here our town looks like a storybook map!', age57Tr: 'Bobo dürbünüyle hem ağaç evli parkı hem de güneşli çiftliği bulup Pipo’ya gösterdi.', age57En: 'With binoculars, Bobo spotted the treehouse park and sunny farm below.', interactiveActionTr: 'Dürbünle Bak!', funnyTwistTr: 'Çayırda bekleyen Toto kocaman bir bez sallayıp "Hoş geldiniz!" dedi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Yumuşacık iniş yaptık! Gökyüzü harikaydı!', age34En: 'Soft landing! The sky was amazing!', age57Tr: 'Büyük gökyüzü gezisi tamamlandı. Şimdi hangi araçla eve dönelim?', age57En: 'Our sky adventure is complete. Which vehicle shall we take home?', interactiveActionTr: 'Eve Dönelim!', funnyTwistTr: 'Sepetli bisikletin zili zırr-zırr diye neşeyle çaldı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Zilli Sepetli Bisiklet', replyTr: 'Zırr-zırr! Park yolundan neşeyle eve vardık!', replyEn: 'Ring-ring! Riding happily home through the park!' },
      { id: 'c2', labelTr: 'Beyaz Yelkenli Tekne', replyTr: 'Rüzgârla denizde süzülerek kıyıya ulaştık!', replyEn: 'Gliding across the water with a gentle breeze!' },
    ],
  },
  {
    id: 'sci_sunflower_seed',
    fileName: 'cover-sci-sunflower-seed.svg',
    titleTr: 'Minicik Tohumun Büyük Güneş Çiçeği',
    titleEn: 'The Tiny Seed’s Big Sunflower',
    taglineTr: 'Bobo ile Toto bir tohumu sulayıp her gün büyümesini izledi!',
    valueTr: 'Sabır & Bilim Merakı',
    stageType: 'greenhouse',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'curious_lean', age34Tr: 'Güneşli seradayız! Minik tohumu yumuşak toprağa ektik.', age34En: 'In the sunny greenhouse! We planted a tiny seed.', age57Tr: 'Bobo ve Toto cam serada saksıyı hazırlayıp tohumu bahçe süzgeciyle nazikçe suladı.', age57En: 'Inside the glass greenhouse, Bobo and Toto watered their tiny seed with care.', interactiveActionTr: 'Tohumu Sula!', funnyTwistTr: 'Su damlaları toprakta "Teşekkürler!" der gibi parladı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Bak Bobo! Topraktan yeşil bir filiz çıktı!', age34En: 'Look Bobo! A green sprout peeked from the soil!', age57Tr: 'Birkaç güneşli gün sonra iki taze yaprak uzayıp tomurcuk oluşturmaya başladı.', age57En: 'After sunny days, two fresh leaves stretched upward into a round flower bud.', interactiveActionTr: 'Güneş Işığı Ver!', funnyTwistTr: 'Filiz güneşe doğru dönüp hafifçe esnedi!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Yaşasın! Kocaman sarı Güneş Çiçeği açtı!', age34En: 'Hooray! A big golden Sunflower bloomed!', age57Tr: 'Tomurcuk altın yapraklarını açınca tüm sera güneş gibi aydınlandı; minik bir arı selam verdi.', age57En: 'Golden petals unfolded across the greenhouse and a friendly bee buzzed hello.', interactiveActionTr: 'Çiçeği Alkışla!', funnyTwistTr: 'Güneş çiçeğinin ortasında gülümseyen bir yüz belirdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Sabırla bakınca minicik tohum kocaman çiçek olur!', age34En: 'With patience and care, tiny seeds bloom big!', age57Tr: 'Harika bir bahçe bilimcisiyiz! Şimdi keşif masasında hangi deneyi yapalım?', age57En: 'We are great garden scientists! Which experiment shall we try next?', interactiveActionTr: 'Yeni Deney Seç!', funnyTwistTr: 'Keşif defterine parlak bir çiçek rozeti eklendi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ahşap Terazide Kozalak Tartalım', replyTr: 'İki kefe tam dengede, süper gözlem!', replyEn: 'Both pans balanced perfectly—super observation!' },
      { id: 'c2', labelTr: 'Yeni Bir Papatya Tohumu Ekelim', replyTr: 'Seramız rengârenk çiçeklerle doluyor!', replyEn: 'Our greenhouse is blooming with colorful flowers!' },
    ],
  },
  {
    id: 'sci_prism_rainbow',
    fileName: 'cover-sci-prism-rainbow.svg',
    titleTr: 'Prizmadan Odaya Doğan Gökkuşağı',
    titleEn: 'Rainbow from the Magic Prism',
    taglineTr: 'Güneş ışığı cam prizmadan geçince keşif masası gökkuşağına boyandı!',
    valueTr: 'Bilim & Merak Sevinci',
    stageType: 'science_bench',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Keşif masasında parlayan üçgen cam prizma var!', age34En: 'A sparkling triangle prism sits on the discovery bench!', age57Tr: 'Bobo ve Baykuş Lulu pencereden giren güneş ışığını cam prizmaya tutmaya hazırlandı.', age57En: 'Bobo and Owl Lulu held the clear glass prism right in a beam of sunshine.', interactiveActionTr: 'Prizmaya Işık Tut!', funnyTwistTr: 'Duvarda bir anda yedi renkli pırıl pırıl bir gökkuşağı belirdi!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'clap_dance', age34Tr: 'Vay! Beyaz ışığın içinde bütün renkler saklıymış!', age34En: 'Whoa! Every rainbow color hides inside white sunlight!', age57Tr: 'Bobo prizmayı hafifçe çevirdikçe gökkuşağı masada kelebek gibi dans etmeye başladı.', age57En: 'As Bobo tilted the prism, the rainbow danced across the wooden desk like a butterfly.', interactiveActionTr: 'Gökkuşağını Dans Ettir!', funnyTwistTr: 'Mıknatıs da oyuna katılıp metal yıldızları tık-tık topladı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Bilim oyun gibi, her gün yeni bir sürpriz!', age34En: 'Science feels like a joyful game of surprises!', age57Tr: 'Bobo, Lulu, Pipo ve Toto keşif masasında hem terazi hem mıknatısla neşeli deneyler yaptı.', age57En: 'Bobo, Lulu, Pipo, and Toto tried balanced scales and magnets together with giggles.', interactiveActionTr: 'Mıknatısı Dene!', funnyTwistTr: 'Üç metal yıldız havada süzülüp mıknatısa gülümseyerek yapıştı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Merak eden çocuk dünyayı neşeyle keşfeder!', age34En: 'A curious heart discovers the world with joy!', age57Tr: '30 paketlik büyük Bobo dünyasının en parlak kâşifi sensin! Kutlamayı nasıl yapalım?', age57En: 'You are the brightest explorer in Bobo’s world! How shall we celebrate?', interactiveActionTr: 'Büyük Şenlik!', funnyTwistTr: 'Tüm dostlar gökkuşağı ışığında alkış tuttu!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Gökkuşağı Resmi Çizelim', replyTr: 'Prizmanın tüm renkleri tuvalde canlandı!', replyEn: 'Every prism color came alive on the canvas!' },
      { id: 'c2', labelTr: 'Tüm Dostlarla Büyük Alkış', replyTr: 'Yaşasın! Bobo ve dostları seni ayakta alkışladı!', replyEn: 'Hooray! Bobo and all friends cheered for you!' },
    ],
  },
]);

export function getGrandDiscoveryTaleById(taleId) {
  return GRAND_DISCOVERY_TALES_6.find((t) => t.id === taleId) || GRAND_DISCOVERY_TALES_6[0];
}

let sciAudioCtx = null;

/**
 * Bilim bahçesi büyüme & deney tınısı (Web Audio API).
 * @param {number} [baseHz]
 */
export function playScienceSparkCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!sciAudioCtx) sciAudioCtx = new Ctx();
  if (sciAudioCtx.state === 'suspended') sciAudioCtx.resume().catch(() => {});

  const now = sciAudioCtx.currentTime;
  [1, 1.25, 1.5, 2].forEach((m, idx) => {
    const osc = sciAudioCtx.createOscillator();
    const gain = sciAudioCtx.createGain();
    const st = now + idx * 0.065;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.11, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
    osc.connect(gain);
    gain.connect(sciAudioCtx.destination);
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
 * 4 Aşamalı Tohumdan Güneş Çiçeğine SVG üreticisi (220×220).
 * @param {'seed'|'sprout'|'bud'|'sunflower'} stageId
 * @param {{ uid?: string }} [options]
 */
export function renderPlantStageSvg(stageId = 'seed', { uid = 'p30p' } = {}) {
  const u = `${uid}_${stageId}`;
  const pot = `<path d="M68 144 L152 144 L142 184 L78 184 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
               <rect x="62" y="132" width="96" height="16" rx="6" fill="#E39B5A" stroke="#3D322C" stroke-width="3.6"/>`;
  let plant = '';
  if (stageId === 'seed') {
    plant = `<ellipse cx="110" cy="120" rx="14" ry="18" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.6"/>`;
  } else if (stageId === 'sprout') {
    plant = `<path d="M110 132 L110 92" stroke="#5E8C75" stroke-width="6" stroke-linecap="round"/>
             <ellipse cx="92" cy="96" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <ellipse cx="128" cy="96" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>`;
  } else if (stageId === 'bud') {
    plant = `<path d="M110 132 L110 74" stroke="#5E8C75" stroke-width="6" stroke-linecap="round"/>
             <ellipse cx="90" cy="108" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <ellipse cx="130" cy="108" rx="18" ry="10" fill="#81B29A" stroke="#3D322C" stroke-width="3.4"/>
             <circle cx="110" cy="68" r="20" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    plant = `<path d="M110 132 L110 82" stroke="#5E8C75" stroke-width="7" stroke-linecap="round"/>
             <g fill="#F2CC8F" stroke="#3D322C" stroke-width="3">
               <circle cx="110" cy="44" r="14"/><circle cx="136" cy="56" r="14"/><circle cx="142" cy="84" r="14"/>
               <circle cx="122" cy="104" r="14"/><circle cx="98" cy="104" r="14"/><circle cx="78" cy="84" r="14"/><circle cx="84" cy="56" r="14"/>
             </g>
             <circle cx="110" cy="76" r="24" fill="#8C5A3C" stroke="#3D322C" stroke-width="3.8"/>
             <circle cx="102" cy="74" r="3.4" fill="#FFFDF7"/><circle cx="118" cy="74" r="3.4" fill="#FFFDF7"/>
             <path d="M104 84 C108 88 112 88 116 84" fill="none" stroke="#FFFDF7" stroke-width="2.6" stroke-linecap="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="plant_${stageId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFFDF7" stroke="#EADBC7" stroke-width="3.8"/>
    ${plant}
    ${pot}
  </g>
</svg>`;
}

/**
 * 4 Keşif & Bilim Aracı SVG üreticisi (220×220).
 * @param {'watering_can'|'magnet'|'prism'|'balance_scale'} toolId
 * @param {{ uid?: string }} [options]
 */
export function renderScienceToolSvg(toolId = 'watering_can', { uid = 'p30t' } = {}) {
  const u = `${uid}_${toolId}`;
  let art = '';
  if (toolId === 'watering_can') {
    art = `<path d="M138 112 L176 86 L186 96 L146 130 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>
           <rect x="64" y="96" width="84" height="68" rx="16" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M64 106 C40 106 40 152 64 152" fill="none" stroke="#3D322C" stroke-width="5"/>`;
  } else if (toolId === 'magnet') {
    art = `<path d="M68 68 L68 124 C68 168 152 168 152 124 L152 68 L130 68 L130 124 C130 146 90 146 90 124 L90 68 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <rect x="68" y="68" width="22" height="22" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>
           <rect x="130" y="68" width="22" height="22" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.4"/>`;
  } else if (toolId === 'prism') {
    art = `<path d="M110 52 L166 156 L54 156 Z" fill="#EBF7FC" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
           <path d="M138 106 L186 94 M144 118 L188 114 M150 130 L186 136" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>
           <path d="M144 118 L188 114" stroke="#F2CC8F" stroke-width="6" stroke-linecap="round"/>
           <path d="M150 130 L186 136" stroke="#6BA3BE" stroke-width="6" stroke-linecap="round"/>`;
  } else {
    art = `<path d="M110 64 L110 166 M78 166 L142 166 M58 84 L162 84" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
           <path d="M46 128 C46 144 82 144 82 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
           <path d="M138 128 C138 144 174 144 174 128 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
           <path d="M64 84 L64 128 M156 84 L156 128" stroke="#3D322C" stroke-width="3"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="${toolId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <circle cx="110" cy="110" r="94" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Bilim Bahçesi & Sera Sahnesi SVG üreticisi (1280×720).
 * @param {'glass_greenhouse'|'discovery_bench'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderScienceSceneSvg(sceneId = 'glass_greenhouse', { uid = 'p30s' } = {}) {
  const isBench = sceneId === 'discovery_bench';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isBench ? '#FFF4E0' : '#D9F1F8'}"/>
      <stop offset="100%" stop-color="#FFFDF7"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_bg)"/>
    ${
      isBench
        ? '<rect x="110" y="454" width="1060" height="210" rx="28" fill="#E6BE8A" stroke="#3D322C" stroke-width="4.6"/>'
        : '<path d="M120 480 L120 240 C120 110 1160 110 1160 240 L1160 480 Z" fill="#FFFDF7" opacity="0.65" stroke="#6BA3BE" stroke-width="6"/><path d="M0 480 L1280 480 L1280 720 L0 720 Z" fill="#A6D1B5" stroke="#3D322C" stroke-width="4.4"/>'
    }
  </g>
</svg>`;
}

/**
 * 6 Yeni Bilim/Dino/Tren Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderGrandDiscoveryCoverSvg(taleId, { uid = 'p30c' } = {}) {
  const tale = getGrandDiscoveryTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    dino_valley: { bg: '#E7F5EC', band: '#81B29A', star: '#F2CC8F' },
    dino_camp: { bg: '#FFF2E0', band: '#E39B5A', star: '#81B29A' },
    train_bridge: { bg: '#FDECE8', band: '#E07A5F', star: '#F2CC8F' },
    harbor: { bg: '#EBF7FC', band: '#6BA3BE', star: '#E07A5F' },
    greenhouse: { bg: '#EEF7EE', band: '#81B29A', star: '#F2CC8F' },
    science_bench: { bg: '#F0EBF8', band: '#B8A1D9', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.greenhouse;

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
  window.BDS_SCIENCE_PACK30 = {
    PLANT_STAGES_4,
    SCIENCE_TOOLS_4,
    SCIENCE_SCENES_2,
    GRAND_DISCOVERY_TALES_6,
    getGrandDiscoveryTaleById,
    playScienceSparkCue,
    renderPlantStageSvg,
    renderScienceToolSvg,
    renderScienceSceneSvg,
    renderGrandDiscoveryCoverSvg,
  };
}
