/**
 * Boya · Duy · Söyle — Studio Drop Paket 18: Kadife Kukla Tiyatrosu & 6 Yeni Komik Şenlik Hikâyesi
 * Dosya: src/assets-pack/studio-drops/18-kukla-tiyatrosu-ve-hikayeler/puppet-theater-and-tales.js
 *
 * "Söyle" ayağının kalbi:
 * - 4 adet 16:9 Açılır Perdeli Kadife Kukla Tiyatrosu Sahnesi (Şeker Bulutu, Korsan Koyu, Karlı Şato, Dev Bahçe)
 * - 6 adet Masal Çarkı Sürpriz Nesnesi ("Kim + Nerede + Sürpriz Ne?" — çocuğun kendi masalını kurması için)
 * - 6 adet yepyeni 4-sahneli komik "Müzik, Mutfak & Kukla" hikâyesi + 6 kitap kapağı madalyonu SVG
 */

export const THEATER_BACKDROPS_4 = Object.freeze([
  { id: 'sugar_cloud', fileName: 'theater-sugar-cloud.svg', trName: 'Şeker Bulutu Diyarı', enName: 'Sugar Cloud Kingdom', promptTr: 'Yumuşacık pamuk bulutların üstünde sence neler uçuyor?' },
  { id: 'pirate_cove', fileName: 'theater-pirate-cove.svg', trName: 'Dostluk Korsan Koyu', enName: 'Friendly Pirate Cove', promptTr: 'Gökkuşağı yelkenli gemide hazine yerine ne saklı?' },
  { id: 'snow_castle', fileName: 'theater-snow-castle.svg', trName: 'Karlı Şeker Şatosu', enName: 'Cozy Snow Castle', promptTr: 'Kar şatosunun kapısını çalınca içeriden kim çıkıyor?' },
  { id: 'giant_garden', fileName: 'theater-giant-garden.svg', trName: 'Dev Çiçek Bahçesi', enName: 'Giant Flower Garden', promptTr: 'Dev papatyanın yaprağında hangi kahraman zıplıyor?' },
]);

export const STORY_SURPRISES_6 = Object.freeze([
  { id: 'flying_cake', fileName: 'prop-flying-cake.svg', trName: 'Uçan Çilekli Kek', enName: 'Flying Berry Cake', sparkTr: 'Bir anda kek kanatlanıp masanın üstünde uçmaya başladı!' },
  { id: 'talking_umbrella', fileName: 'prop-talking-umbrella.svg', trName: 'Konuşan Şemsiye', enName: 'Talking Umbrella', sparkTr: 'Şemsiye "Gıdıklanıyorum!" deyip yağmur yerine konfeti yağdırdı!' },
  { id: 'giant_bubble', fileName: 'prop-giant-bubble.svg', trName: 'Dev Sabun Köpüğü', enName: 'Giant Soap Bubble', sparkTr: 'Dev köpük herkesi hafifçe havaya kaldırıp kıkırdattı!' },
  { id: 'missing_sock', fileName: 'prop-missing-sock.svg', trName: 'Dans Eden Çorap', enName: 'Dancing Sock', sparkTr: 'Kayıp çizgili çorap sahneye fırlayıp kendi başına dans etti!' },
  { id: 'rainbow_train', fileName: 'prop-rainbow-train.svg', trName: 'Gökkuşağı Treni', enName: 'Rainbow Train', sparkTr: 'Çuf-çuf! Minik tren gökkuşağı raylarında şarkı söyleyerek geldi!' },
  { id: 'sleepy_dragon', fileName: 'prop-sleepy-dragon.svg', trName: 'Uykucu Ejderha', enName: 'Sleepy Dragon', sparkTr: 'Minik ejderha hapşırınca ateş değil renkli köpükler çıkardı!' },
]);

export const CARNIVAL_TALES_6 = Object.freeze([
  {
    id: 'band_ticklish_drum',
    fileName: 'cover-band-ticklish-drum.svg',
    titleTr: 'Gıdıklanan Şeker Davul',
    titleEn: 'The Ticklish Sugar Drum',
    taglineTr: 'Pipo dikenleriyle çalınca davul kahkaha atmaya başladı!',
    valueTr: 'Birlikte Ritim Tutmak',
    backdropId: 'giant_garden',
    coStarFriendId: 'pipo',
    propId: 'giant_bubble',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'clap_dance',
        friendMotion: 'curious_lean',
        age34Tr: 'Orman konseri başlıyor! Bobo ksilofona tın-tın vurdu.',
        age34En: 'Forest concert begins! Bobo tapped the xylophone ting-ting.',
        age57Tr: 'Bobo ve Kirpi Pipo güneşli çayırda ilk orman konserlerini vermek için sahneye çıktı.',
        age57En: 'Bobo and Pipo stepped onto the sunny meadow stage for their very first forest concert.',
        interactiveActionTr: 'Davula Güm-Güm Vur!',
        funnyTwistTr: 'Pipo hafifçe dokununca davuldan "Hihihi!" diye kahkaha sesi çıktı!',
      },
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        age34Tr: 'Pipo şaşırdı: "Davul neden gülüyor Bobo?"',
        age34En: 'Pipo wondered: "Why is the drum giggling, Bobo?"',
        age57Tr: 'Meğer davulun üstüne minik bir tüy konmuş! Pipo her vurduğunda tüy davulu gıdıklıyormuş.',
        age57En: 'A tiny feather had landed on the drum, tickling it with every beat!',
        interactiveActionTr: 'Tüyü Üfle!',
        funnyTwistTr: 'Tüy uçup Bobo’nun burnuna konunca bu kez Bobo hapşırıp güldü!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'clap_dance',
        age34Tr: 'Tın-tın, güm-büm! İkisi birlikte harika şarkı çaldı.',
        age34En: 'Ting-ting, boom-bap! Together they played a happy song.',
        age57Tr: 'Bobo ksilofonla melodi çaldı, Pipo şeker davulla ritim tuttu; bütün kuşlar dansa katıldı!',
        age57En: 'Bobo played the melody while Pipo kept the beat, and all the forest birds danced along!',
        interactiveActionTr: 'Büyük Alkış Yap!',
        funnyTwistTr: 'Gökten renkli müzik notaları yağdı ve herkes el çırptı!',
      },
      {
        speaker: 'Bobo & Pipo',
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        age34Tr: 'Yaşasın orman grubu! Şimdi sıra senin şarkında.',
        age34En: 'Hooray for the forest band! Now it is your turn to play.',
        age57Tr: 'Konser alkışlarla bitti. Bobo "Sen bizimle hangi enstrümanı çalmak istersin?" diye sordu.',
        age57En: 'The concert ended with cheers. Bobo asked which instrument you want to play next!',
        interactiveActionTr: 'Final Şarkısını Çal!',
        funnyTwistTr: 'Şeker davul son kez neşeyle zıplayıp kalp çıkardı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ksilofonla Gökkuşağı Şarkısı', replyTr: 'Harika seçim! Tın-tın-tın notalar gökyüzüne uçtu!', replyEn: 'Great choice! Rainbow notes floated up!' },
      { id: 'c2', labelTr: 'Davulla Dans Ritmi', replyTr: 'Güm-büm! Bütün kasaba senin ritminle zıplıyor!', replyEn: 'Boom-bap! The whole town is dancing to your beat!' },
    ],
  },
  {
    id: 'band_lullaby_fireflies',
    fileName: 'cover-band-lullaby-fireflies.svg',
    titleTr: 'Ateşböceklerinin Ninnisi',
    titleEn: 'Lullaby of the Fireflies',
    taglineTr: 'Lulu flüt çalarken ateşböcekleri gökte kalp çizdi!',
    valueTr: 'Sakinleşme & Huzur',
    backdropId: 'sugar_cloud',
    coStarFriendId: 'lulu',
    propId: 'rainbow_train',
    scenes: [
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'curious_lean',
        friendMotion: 'idle_alive',
        age34Tr: 'Akşam oldu, fenerler yandı. Lulu orman flütünü aldı.',
        age34En: 'Evening arrived, lanterns glowed. Lulu picked up her forest flute.',
        age57Tr: 'Alacakaranlık çökünce Bobo ve Baykuş Lulu kasaba için yumuşak bir ninni sahnesi kurdu.',
        age57En: 'As twilight settled, Bobo and Lulu set up a gentle lullaby stage for the town.',
        interactiveActionTr: 'Fenerleri Yak!',
        funnyTwistTr: 'Üç meraklı ateşböceği flütün deliklerine bakıp ışıl ışıl parladı!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'clap_dance',
        age34Tr: 'Füü-lü-lü! Tatlı müzik duyulunca ateşböcekleri dans etti.',
        age34En: 'Toot-loo-loo! Fireflies danced to the gentle tune.',
        age57Tr: 'Lulu yumuşak notalar üfledikçe ateşböcekleri havada kocaman ışıklı bir kalp çizdi.',
        age57En: 'As Lulu blew soft notes, the fireflies drew a glowing heart in the twilight sky.',
        interactiveActionTr: 'Derin Nefes Al!',
        funnyTwistTr: 'Hilal ay bile gülümseyip yumuşacık göz kırptı!',
      },
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'sleepy_yawn',
        friendMotion: 'sleepy_yawn',
        age34Tr: 'Bobo tatlı tatlı esnedi: "Bu ninni çok huzurlu!"',
        age34En: 'Bobo yawned softly: "This lullaby is so peaceful!"',
        age57Tr: 'Rüzgâr çanları da ninniye katılınca Bobo’nun göz kapakları pamuk gibi ağırlaştı.',
        age57En: 'When the wind chimes joined in, Bobo’s eyelids grew soft as cotton clouds.',
        interactiveActionTr: 'Yıldızlara İyi Geceler De!',
        funnyTwistTr: 'Minik bir ateşböceği Bobo’nun başucunda gece lambası oldu!',
      },
      {
        speaker: 'Bobo & Lulu',
        boboMotion: 'warm_hug',
        friendMotion: 'sleepy_yawn',
        age34Tr: 'Tatlı rüyalar dostum, yarın yine oynayacağız.',
        age34En: 'Sweet dreams friend, we will play again tomorrow.',
        age57Tr: 'Ninni tamamlandı. Şimdi sessizce hangi tatlı rüyayı seçmek istersin?',
        age57En: 'The lullaby is complete. Which cozy dream would you like to pick tonight?',
        interactiveActionTr: 'Ninniyi Bitir!',
        funnyTwistTr: 'Gökyüzünden pırıl pırıl uyku yıldızları yağdı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bulutlarda Salıncak Rüyası', replyTr: 'Yumuşacık bulut salıncağı seni bekliyor, iyi geceler!', replyEn: 'A fluffy cloud swing awaits you, goodnight!' },
      { id: 'c2', labelTr: 'Yıldız Treni Rüyası', replyTr: 'Çuf-çuf! Sessiz yıldız treni tatlı rüyalara doğru gidiyor.', replyEn: 'Choo-choo! The quiet star train glides into sweet dreams.' },
    ],
  },
  {
    id: 'kitchen_lemon_giggle',
    fileName: 'cover-kitchen-lemon-giggle.svg',
    titleTr: 'Ekşi Limonlu Kahkaha Keki',
    titleEn: 'The Sour Lemon Giggle Cake',
    taglineTr: 'Toto bal yerine limon sıkınca herkesin yüzü buruştu!',
    valueTr: 'Hatalara Gülümsemek',
    backdropId: 'giant_garden',
    coStarFriendId: 'toto',
    propId: 'flying_cake',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'tool_action',
        friendMotion: 'idle_alive',
        age34Tr: 'Mutfakta kek yapıyoruz! Un, çilek ve kocaman kâse hazır.',
        age34En: 'Baking a cake! Flour, berries, and a big bowl are ready.',
        age57Tr: 'Bobo ile Kaplumbağa Toto, kasaba pikniği için dünyanın en kabarık kekini pişirmeye karar verdi.',
        age57En: 'Bobo and Toto decided to bake the fluffiest cake in town for the garden picnic.',
        interactiveActionTr: 'Hamuru Karıştır!',
        funnyTwistTr: 'Kâsedeki hamur "Pof!" diye sıçrayıp Toto’nun burnuna beyaz bıyık yaptı!',
      },
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        age34Tr: 'Eyvah! Toto bal yerine kocaman sarı limon sıktı!',
        age34En: 'Oops! Toto squeezed a big yellow lemon instead of honey!',
        age57Tr: 'Toto tadına bakınca gözleri kısıldı, yanakları büzüldü: "Brrr! Çok ekşi ama çok komik!"',
        age57En: 'When Toto tasted it, his cheeks scrunched right up: "Brrr! So sour and so funny!"',
        interactiveActionTr: 'Ekşi Yüz Yap!',
        funnyTwistTr: 'Bobo da tadına bakınca ikisi birden kahkahaya boğuldu!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'joy_bounce',
        friendMotion: 'clap_dance',
        age34Tr: 'Üstüne tatlı çilek ve bal ekleyelim! Şimdi harika oldu!',
        age34En: 'Let us add sweet berries and honey! Now it is yummy!',
        age57Tr: 'Bobo "Limon + bal + çilek harika bir takım!" dedi. Fırından mis gibi limonlu çilekli kek çıktı!',
        age57En: 'Bobo smiled: "Lemon, honey, and berries make a great team!" Out came a delicious sunny cake!',
        interactiveActionTr: 'Fırının Kapağını Aç!',
        funnyTwistTr: 'Kek o kadar hafif oldu ki masanın üstünde puf puf zıpladı!',
      },
      {
        speaker: 'Bobo & Toto',
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        age34Tr: 'Küçük hatalar bazen en nefis sürpriz olur!',
        age34En: 'Little oopsies sometimes make the yummiest surprises!',
        age57Tr: 'İki dost güle güle keklerini paylaştı. Şimdi senin dilimini nasıl süsleyelim?',
        age57En: 'The two friends shared their giggle cake. How shall we decorate your slice?',
        interactiveActionTr: 'Krema Sık!',
        funnyTwistTr: 'Kremadan minik bir gülümseyen güneş çizildi!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Bol Çilekli Süsle', replyTr: 'Kıpkırmızı tatlı çilekler eklendi, afiyet olsun!', replyEn: 'Sweet red strawberries added, enjoy!' },
      { id: 'c2', labelTr: 'Bir Damla Daha Ekşi Limon!', replyTr: 'Hihihi! Cesur ekşi şef sensin!', replyEn: 'Hehehe! You are the brave sour chef!' },
    ],
  },
  {
    id: 'kitchen_picnic_sharing',
    fileName: 'cover-kitchen-picnic-sharing.svg',
    titleTr: 'Dev Piknik Sepeti Sürprizi',
    titleEn: 'The Giant Picnic Basket Surprise',
    taglineTr: 'Rüzgâr örtüyü uçurdu ama dostlar paylaşarak şölen kurdu!',
    valueTr: 'Paylaşmak & Yardımlaşmak',
    backdropId: 'pirate_cove',
    coStarFriendId: 'pipo',
    propId: 'talking_umbrella',
    scenes: [
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        age34Tr: 'Bahçede piknik var! Sepet meyve ve peynirle dolu.',
        age34En: 'Garden picnic time! The basket is full of fruit and cheese.',
        age57Tr: 'Bobo ve Kirpi Pipo kareli piknik örtüsünü çiçekli çayıra serip lezzetli ikramları dizdi.',
        age57En: 'Bobo and Pipo spread the checkered blanket on the meadow and arranged all the treats.',
        interactiveActionTr: 'Piknik Sepetini Aç!',
        funnyTwistTr: 'Sepetten tatlı bir kelebek uçup çileklerin etrafında dans etti!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        age34Tr: 'Vuuu! Şakacı rüzgâr örtünün ucunu havalandırdı!',
        age34En: 'Whoosh! A playful breeze lifted the blanket corner!',
        age57Tr: 'Şakacı bahar rüzgârı örtüyü yelken gibi şişirince muzlar yuvarlanmaya başladı!',
        age57En: 'A playful spring breeze puffed the blanket like a sail and sent bananas rolling!',
        interactiveActionTr: 'Örtüyü Tut!',
        funnyTwistTr: 'Pipo gökkuşağı şemsiyesini açıp rüzgârı nazikçe yakaladı!',
      },
      {
        speaker: 'Kirpi Pipo',
        boboMotion: 'clap_dance',
        friendMotion: 'tool_action',
        age34Tr: 'Herkes el ele verdi, meyvelerden neşeli bir kule yaptık!',
        age34En: 'Everyone helped and built a happy fruit tower!',
        age57Tr: 'Bobo, Pipo ve gelen kelebekler el ele verip meyve şişlerinden rengârenk bir şölen kurdu.',
        age57En: 'Bobo, Pipo, and friendly butterflies teamed up to build a colorful fruit feast!',
        interactiveActionTr: 'Meyveleri Paylaş!',
        funnyTwistTr: 'Her paylaşılan çilekte havada sıcacık kalpler parladı!',
      },
      {
        speaker: 'Bobo & Pipo',
        boboMotion: 'warm_hug',
        friendMotion: 'warm_hug',
        age34Tr: 'Paylaşınca her lokma iki kat lezzetli!',
        age34En: 'Sharing makes every bite twice as yummy!',
        age57Tr: 'Piknik kahkahalarla bitti. Sepete yarın için hangi sağlıklı lezzeti koyalım?',
        age57En: 'The picnic ended in laughter. Which healthy treat shall we pack for tomorrow?',
        interactiveActionTr: 'Sepeti Kapat!',
        funnyTwistTr: 'Sepet "Teşekkürler!" der gibi neşeyle zıpladı!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kıtır Havuç & Peynir', replyTr: 'Kıtır kıtır enerji dolu harika seçim!', replyEn: 'Crunchy and full of energy, great pick!' },
      { id: 'c2', labelTr: 'Muz & Yaban Mersini', replyTr: 'Renkli ve tatlı meyve şöleni hazır!', replyEn: 'A colorful sweet fruit feast is ready!' },
    ],
  },
  {
    id: 'theater_flying_sock',
    fileName: 'cover-theater-flying-sock.svg',
    titleTr: 'Kayıp Çorabın Sahne Gösterisi',
    titleEn: 'The Dancing Sock Show',
    taglineTr: 'Kadife perde açılınca Bobo’nun çizgili çorabı kukla oldu!',
    valueTr: 'Hayal Gücü & Özgüven',
    backdropId: 'sugar_cloud',
    coStarFriendId: 'lulu',
    propId: 'missing_sock',
    scenes: [
      {
        speaker: 'Bobo',
        boboMotion: 'curious_lean',
        friendMotion: 'idle_alive',
        age34Tr: 'Perde açılıyor! Ama Bobo’nun çizgili çorabının teki yok!',
        age34En: 'Curtains up! Wait, Bobo’s striped sock is missing!',
        age57Tr: 'Kadife kukla tiyatrosunda büyük gösteri başlamak üzereydi ama Bobo tek çorabını bulamıyordu.',
        age57En: 'The big puppet theater show was about to start, yet Bobo could not find his other striped sock!',
        interactiveActionTr: 'Kadife Perdeyi Aç!',
        funnyTwistTr: 'Sahne arkasından çizgili çorap "Merhaba seyirciler!" diye zıplayıp çıktı!',
      },
      {
        speaker: 'Baykuş Lulu',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'clap_dance',
        age34Tr: 'Meğer Lulu çoraba düğme göz yapıp sevimli kukla yapmış!',
        age34En: 'Lulu turned the sock into a cute smiling puppet!',
        age57Tr: 'Baykuş Lulu çorabı eline geçirip komik sesle konuşunca Bobo gülmekten yere oturdu.',
        age57En: 'Owl Lulu slipped the sock onto her wing and did a silly voice that made Bobo burst out laughing!',
        interactiveActionTr: 'Kuklayı Konuştur!',
        funnyTwistTr: 'Çorap kukla "Ben Kaptan Çizgi, gökkuşağı arıyorum!" dedi!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        age34Tr: 'Bobo da diğer çorabı kukla yaptı! İkisi birlikte dans etti.',
        age34En: 'Bobo made a puppet too! Both socks danced together.',
        age57Tr: 'Bobo hemen hayal gücünü kullandı, bulut dekorunu seçti ve iki çorap kukla uzaya uçtu!',
        age57En: 'Bobo used his imagination, picked the cloud backdrop, and the two sock puppets flew to the stars!',
        interactiveActionTr: 'Sahne Işıklarını Parlat!',
        funnyTwistTr: 'Seyirciler o kadar güldü ki sahneye kağıt yıldızlar yağdı!',
      },
      {
        speaker: 'Bobo & Lulu',
        boboMotion: 'warm_hug',
        friendMotion: 'clap_dance',
        age34Tr: 'Harika gösteri! Şimdi kendi masalını anlatma sırası sende.',
        age34En: 'Wonderful show! Now it is your turn to tell a story.',
        age57Tr: 'Kukla gösterisi büyük alkış aldı. Sence Kaptan Çizgi şimdi nereye yolculuk yapsın?',
        age57En: 'The puppet show earned big cheers. Where should Captain Stripe travel next?',
        interactiveActionTr: 'Selam Ver!',
        funnyTwistTr: 'Çorap kukla havada takla atıp eğilerek selam verdi!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Şeker Bulutu Diyarına', replyTr: 'Pamuk bulutların üstünde yeni masal başlıyor!', replyEn: 'A new tale begins upon the fluffy clouds!' },
      { id: 'c2', labelTr: 'Dostluk Korsan Koyuna', replyTr: 'Yelkenler fora! Kahkaha hazinesini bulmaya gidiyoruz!', replyEn: 'Set sail! Off to find the treasure of giggles!' },
    ],
  },
  {
    id: 'theater_sleepy_dragon',
    fileName: 'cover-theater-sleepy-dragon.svg',
    titleTr: 'Uykucu Ejderhanın Köpük Hapşırığı',
    titleEn: 'The Sleepy Dragon’s Bubble Sneeze',
    taglineTr: 'Minik ejderha hapşırınca ateş değil sabun köpüğü çıkardı!',
    valueTr: 'Önyargısız Dostluk',
    backdropId: 'snow_castle',
    coStarFriendId: 'toto',
    propId: 'sleepy_dragon',
    scenes: [
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'curious_lean',
        friendMotion: 'curious_lean',
        age34Tr: 'Karlı şatoda minik bir ejderha burnunu kaşıyor!',
        age34En: 'In the snowy castle, a tiny dragon is wiggling its nose!',
        age57Tr: 'Bobo ve Toto karlı şato dekorunun önünde uyuklayan puf yanaklı minik bir ejderha gördü.',
        age57En: 'In front of the snowy castle backdrop, Bobo and Toto spotted a puffy-cheeked little dragon.',
        interactiveActionTr: 'Ejderhaya Merhaba De!',
        funnyTwistTr: 'Minik ejderha "Hapşuuu!" dedi ve etrafa rengârenk sabun köpükleri saçıldı!',
      },
      {
        speaker: 'Bobo',
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        age34Tr: 'Köpükler çok komik! Bobo ile Toto köpük yakalıyor.',
        age34En: 'Bubbles are so funny! Bobo and Toto pop the bubbles.',
        age57Tr: 'Meğer bu dost canlısı ejderha soğuk havada ateş değil mis kokulu çilekli köpük hapşırıyormuş!',
        age57En: 'Turns out this friendly dragon does not breathe fire—it sneezes sweet strawberry bubbles!',
        interactiveActionTr: 'Köpükleri Patlat!',
        funnyTwistTr: 'Dev bir köpük Toto’nun şapkasını havaya uçurup nazikçe geri kondurdu!',
      },
      {
        speaker: 'Kaplumbağa Toto',
        boboMotion: 'warm_hug',
        friendMotion: 'warm_hug',
        age34Tr: 'Bobo ejderhaya yumuşak atkı örttü. Artık üşümüyor!',
        age34En: 'Bobo wrapped a cozy scarf on the dragon. So warm now!',
        age57Tr: 'Bobo minik ejderhaya sıcak süt ikram edip atkı sarınca ejderha mırıldanarak gülümsedi.',
        age57En: 'Bobo offered warm milk and a cozy scarf, and the little dragon purred with joy!',
        interactiveActionTr: 'Atkıyı Sar!',
        funnyTwistTr: 'Ejderha teşekkür etmek için havada kocaman kalp şeklinde köpük üfledi!',
      },
      {
        speaker: 'Bobo & Toto',
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        age34Tr: 'Yeni dostumuzla en güzel oyun başladı!',
        age34En: 'The happiest playtime began with our new friend!',
        age57Tr: 'Tiyatro perdesi kahkahalarla kapandı. Minik ejderhaya nasıl bir isim vermek istersin?',
        age57En: 'The theater curtain closed to cheers. What name would you give the little dragon?',
        interactiveActionTr: 'Alkışla!',
        funnyTwistTr: 'Bütün salon rengârenk köpüklerle doldu!',
      },
    ],
    choices: [
      { id: 'c1', labelTr: 'Adı "Köpük" Olsun!', replyTr: 'Köpük kulaklarını sallayıp sana kocaman sarıldı!', replyEn: 'Bubbles wiggled its ears and gave you a big hug!' },
      { id: 'c2', labelTr: 'Adı "Pufcuk" Olsun!', replyTr: 'Pufcuk sevincinden bir sürü yıldız köpüğü üfledi!', replyEn: 'Puff blew a sky full of starry bubbles!' },
    ],
  },
]);

export function getCarnivalTaleById(taleId) {
  return CARNIVAL_TALES_6.find((t) => t.id === taleId) || CARNIVAL_TALES_6[0];
}

function paperFilter(uid) {
  return `<filter id="${uid}_paper" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.045 0" in="noise" result="tint"/>
    <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
  </filter>`;
}

/**
 * 4 adet 16:9 Kadife Perdeli Kukla Tiyatrosu Sahnesi SVG üreticisi (1280×720).
 * @param {'sugar_cloud'|'pirate_cove'|'snow_castle'|'giant_garden'} backdropId
 * @param {{ uid?: string, curtainsOpen?: boolean }} [options]
 */
export function renderPuppetStageSvg(backdropId = 'sugar_cloud', { uid = 'p18b', curtainsOpen = true } = {}) {
  const u = `${uid}_${backdropId}`;
  let scene = '';

  if (backdropId === 'sugar_cloud') {
    scene = `
      <rect width="1280" height="720" fill="#E8EEF9"/>
      <path d="M160 510 C180 410 340 390 420 448 C490 368 680 374 740 446 C840 388 1030 406 1090 510 L1140 640 L140 640 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
      <path d="M296 420 C360 220 920 220 984 420" fill="none" stroke="#E07A5F" stroke-width="24" stroke-linecap="round" opacity="0.55"/>
      <path d="M324 426 C384 252 896 252 956 426" fill="none" stroke="#F2CC8F" stroke-width="22" stroke-linecap="round" opacity="0.65"/>
      <path d="M352 432 C408 284 872 284 928 432" fill="none" stroke="#81B29A" stroke-width="20" stroke-linecap="round" opacity="0.65"/>
      <path d="M380 438 C432 316 848 316 900 438" fill="none" stroke="#B8A1D9" stroke-width="18" stroke-linecap="round" opacity="0.65"/>`;
  } else if (backdropId === 'pirate_cove') {
    scene = `
      <rect width="1280" height="720" fill="#CBE7F4"/>
      <path d="M100 448 C340 416 560 468 820 434 C980 412 1120 444 1180 456 L1180 650 L100 650 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
      <path d="M760 426 C790 370 960 360 1018 426 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M888 380 L888 262" stroke="#8C5A3C" stroke-width="10" stroke-linecap="round"/>
      <path d="M890 264 C832 246 804 282 818 308 M890 264 C946 244 974 282 958 310" fill="none" stroke="#81B29A" stroke-width="16" stroke-linecap="round"/>
      <path d="M274 446 C310 492 496 492 530 446 Z" fill="#C97A3D" stroke="#3D322C" stroke-width="4"/>
      <path d="M402 446 L402 276 L504 374 L402 396 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6" stroke-linejoin="round"/>`;
  } else if (backdropId === 'snow_castle') {
    scene = `
      <rect width="1280" height="720" fill="#D5D0EA"/>
      <path d="M100 470 C360 410 920 410 1180 470 L1180 650 L100 650 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
      <path d="M460 446 L460 278 L544 278 L544 446 Z M736 446 L736 278 L820 278 L820 446 Z M544 446 L544 246 L736 246 L736 446 Z" fill="#F6F0E6" stroke="#3D322C" stroke-width="4"/>
      <path d="M452 278 L502 184 L552 278 Z M728 278 L778 184 L828 278 Z M582 246 L640 144 L698 246 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M606 446 L606 368 C606 336 674 336 674 368 L674 446 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    scene = `
      <rect width="1280" height="720" fill="#DEF2E6"/>
      <path d="M100 470 C400 414 880 414 1180 470 L1180 650 L100 650 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>
      <path d="M312 468 L312 296 M968 468 L968 296" stroke="#5B8C72" stroke-width="14" stroke-linecap="round"/>
      <path d="M312 246 C348 246 364 282 340 310 C316 336 276 318 278 282 C280 256 294 246 312 246 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M968 246 C1004 246 1020 282 996 310 C972 336 932 318 934 282 C936 256 950 246 968 246 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>`;
  }

  const leftCurtain = curtainsOpen
    ? `<path d="M0 0 L248 0 C228 190 190 360 120 590 L0 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>
       <path d="M66 0 C58 180 44 360 28 590 M142 0 C128 180 102 360 76 590" fill="none" stroke="#9F3F2E" stroke-width="4" opacity="0.65"/>
       <path d="M126 394 C160 404 184 402 204 388" fill="none" stroke="#F2CC8F" stroke-width="11" stroke-linecap="round"/>`
    : `<path d="M0 0 L640 0 L640 590 L0 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>`;

  const rightCurtain = curtainsOpen
    ? `<path d="M1280 0 L1032 0 C1052 190 1090 360 1160 590 L1280 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>
       <path d="M1214 0 C1222 180 1236 360 1252 590 M1138 0 C1152 180 1178 360 1204 590" fill="none" stroke="#9F3F2E" stroke-width="4" opacity="0.65"/>
       <path d="M1154 394 C1120 404 1096 402 1076 388" fill="none" stroke="#F2CC8F" stroke-width="11" stroke-linecap="round"/>`
    : `<path d="M640 0 L1280 0 L1280 590 L640 590 Z" fill="#C95944" stroke="#3D322C" stroke-width="4.5"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="theater_${backdropId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    ${scene}
    <!-- Velvet curtains & valance -->
    ${leftCurtain}
    ${rightCurtain}
    <path d="M0 0 L1280 0 L1280 86 C1160 124 1040 124 960 86 C860 128 740 128 640 86 C540 128 420 128 320 86 C220 124 120 124 0 86 Z" fill="#B54936" stroke="#3D322C" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Wooden puppet stage lip & glowing warm footlights -->
    <path d="M0 584 L1280 584 L1280 720 L0 720 Z" fill="#C98A51" stroke="#3D322C" stroke-width="5"/>
    <path d="M0 584 L1280 584 L1280 616 L0 616 Z" fill="#E3B37A" stroke="#3D322C" stroke-width="4"/>
    <g fill="#F2CC8F" stroke="#3D322C" stroke-width="3">
      <circle cx="280" cy="600" r="14"/><circle cx="460" cy="600" r="14"/><circle cx="640" cy="600" r="14"/><circle cx="820" cy="600" r="14"/><circle cx="1000" cy="600" r="14"/>
    </g>
  </g>
</svg>`;
}

/**
 * 6 Masal Çarkı Sürpriz Nesnesi SVG üreticisi (240×240).
 * @param {'flying_cake'|'talking_umbrella'|'giant_bubble'|'missing_sock'|'rainbow_train'|'sleepy_dragon'} propId
 * @param {{ uid?: string }} [options]
 */
export function renderStorySurpriseSvg(propId = 'flying_cake', { uid = 'p18p' } = {}) {
  const u = `${uid}_${propId}`;
  let art = '';

  if (propId === 'flying_cake') {
    art = `
      <path d="M50 116 C30 88 54 70 82 94 L82 132 C64 134 56 126 50 116 Z M190 116 C210 88 186 70 158 94 L158 132 C176 134 184 126 190 116 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M76 116 L164 116 L160 176 C158 184 82 184 80 176 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4"/>
      <path d="M74 116 C86 134 104 118 120 132 C136 118 154 134 166 116 C160 100 80 100 74 116 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
      <circle cx="120" cy="92" r="12" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2"/>`;
  } else if (propId === 'talking_umbrella') {
    art = `
      <path d="M46 132 C56 68 184 68 194 132 C176 122 158 122 144 132 C130 122 110 122 96 132 C82 122 64 122 46 132 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 132 C104 78 136 78 144 132" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2"/>
      <path d="M120 128 L120 190 C120 206 142 206 142 190" fill="none" stroke="#8C5A3C" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="108" cy="104" r="3.8" fill="#3D322C"/><circle cx="132" cy="104" r="3.8" fill="#3D322C"/>
      <path d="M114 114 C118 120 122 120 126 114" fill="none" stroke="#3D322C" stroke-width="3" stroke-linecap="round"/>`;
  } else if (propId === 'giant_bubble') {
    art = `
      <path d="M120 48 C166 48 194 78 194 120 C194 162 166 192 120 192 C74 192 46 162 46 120 C46 78 74 48 120 48 Z" fill="#DDF0F9" stroke="#6BA3BE" stroke-width="4"/>
      <path d="M120 48 C166 48 194 78 194 120 C194 162 166 192 120 192 C74 192 46 162 46 120 C46 78 74 48 120 48 Z" fill="none" stroke="#3D322C" stroke-width="3.6"/>
      <path d="M78 88 C90 70 112 64 128 68" fill="none" stroke="#FFFDF7" stroke-width="9" stroke-linecap="round"/>
      <circle cx="164" cy="154" r="14" fill="#B8A1D9" opacity="0.45"/>`;
  } else if (propId === 'missing_sock') {
    art = `
      <path d="M98 54 L144 54 L144 134 C166 138 188 156 178 180 C168 202 124 194 102 174 C92 164 96 144 98 130 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
      <path d="M98 76 L144 76 M98 98 L144 98 M98 120 L144 120" stroke="#E07A5F" stroke-width="8"/>
      <circle cx="114" cy="150" r="4.5" fill="#3D322C"/><circle cx="136" cy="154" r="4.5" fill="#3D322C"/>
      <path d="M116 168 C124 176 132 176 138 168" fill="none" stroke="#3D322C" stroke-width="3.4" stroke-linecap="round"/>`;
  } else if (propId === 'rainbow_train') {
    art = `
      <path d="M58 112 L144 112 L144 168 L58 168 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M144 82 L188 82 L188 168 L144 168 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 80 L102 80 L98 112 L80 112 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
      <circle cx="84" cy="176" r="15" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
      <circle cx="126" cy="176" r="15" fill="#81B29A" stroke="#3D322C" stroke-width="3.8"/>
      <circle cx="168" cy="176" r="15" fill="#B8A1D9" stroke="#3D322C" stroke-width="3.8"/>`;
  } else {
    art = `
      <path d="M76 156 C62 112 96 76 134 86 C168 94 184 134 168 172 C154 198 88 198 76 156 Z" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
      <path d="M158 122 C188 100 202 128 176 150 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.4"/>
      <path d="M98 122 C104 128 112 128 116 122 M132 122 C138 128 146 128 150 122" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="62" cy="118" r="12" fill="#DDF0F9" stroke="#3D322C" stroke-width="3"/>
      <circle cx="46" cy="96" r="8" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.6"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${propId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F6E8D4"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="url(#${u}_bg)" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Yeni Şenlik Hikâyesi Kitap Kapağı Madalyonu SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderCarnivalTaleCoverSvg(taleId, { uid = 'p18c' } = {}) {
  const tale = getCarnivalTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const palettes = {
    band_ticklish_drum: { bg: '#FFF0DC', band: '#E07A5F', accent: '#F2CC8F' },
    band_lullaby_fireflies: { bg: '#EAE3F5', band: '#6B6094', accent: '#F2CC8F' },
    kitchen_lemon_giggle: { bg: '#FFF7D8', band: '#F2CC8F', accent: '#81B29A' },
    kitchen_picnic_sharing: { bg: '#E6F3EC', band: '#81B29A', accent: '#E07A5F' },
    theater_flying_sock: { bg: '#FCEAE4', band: '#C95944', accent: '#F2CC8F' },
    theater_sleepy_dragon: { bg: '#E6F0F7', band: '#6BA3BE', accent: '#B8A1D9' },
  };
  const p = palettes[tale.id] || palettes.band_ticklish_drum;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${p.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 144 C96 122 224 166 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${p.band}" opacity="0.28"/>
    <!-- Storybook crest emblem (no text inside art!) -->
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 54 L170 84 L202 86 L176 106 L186 138 L160 118 L134 138 L144 106 L118 86 L150 84 Z" fill="${p.accent}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
    <circle cx="58" cy="54" r="10" fill="${p.band}" stroke="#3D322C" stroke-width="2.8"/>
    <circle cx="262" cy="54" r="10" fill="${p.accent}" stroke="#3D322C" stroke-width="2.8"/>
    <path d="M48 170 C74 156 96 178 122 164 M198 164 C224 178 246 156 272 170" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PUPPET_THEATER_PACK18 = {
    THEATER_BACKDROPS_4,
    STORY_SURPRISES_6,
    CARNIVAL_TALES_6,
    getCarnivalTaleById,
    renderPuppetStageSvg,
    renderStorySurpriseSvg,
    renderCarnivalTaleCoverSvg,
  };
}
