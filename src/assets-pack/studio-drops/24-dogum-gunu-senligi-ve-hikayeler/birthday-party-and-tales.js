/**
 * Boya · Duy · Söyle — Studio Drop Paket 24: Doğum Günü & Arkadaşlık Şenliği + 6 Yeni Hikâye
 * Dosya: src/assets-pack/studio-drops/24-dogum-gunu-senligi-ve-hikayeler/birthday-party-and-tales.js
 *
 * - 8 Etkileşimli Parti & Kutlama Öğesi (240×240 SVG — mum üfle, balon patlat, hediye aç, pinyata salla!)
 * - 2 adet 16:9 Parti Bahçesi Sahnesi (Güneşli Doğum Günü Bahçesi & Fenerli Akşam Şenliği)
 * - 6 adet yepyeni 4-sahneli "Rutin, Oyun Parkı & Doğum Günü" hikâyesi (`PARTY_ROUTINE_TALES_6`) + 6 kapak SVG
 */

export const PARTY_ITEMS_8 = Object.freeze([
  { id: 'birthday_cake', fileName: 'party-birthday-cake.svg', trName: 'Mumlu Pasta', enName: 'Birthday Cake', actionTr: 'Mumu Üfle!', cheerTr: 'Püüüf! Dileğin yıldızlara uçtu, iyi ki doğdun!' },
  { id: 'balloon_bunch', fileName: 'party-balloon-bunch.svg', trName: 'Şenlik Balonları', enName: 'Party Balloons', actionTr: 'Balon Zıplat!', cheerTr: 'Pıt-pıt! Balonlardan renkli konfetiler saçıldı!' },
  { id: 'gift_box', fileName: 'party-gift-box.svg', trName: 'Sürpriz Hediye', enName: 'Surprise Gift', actionTr: 'Hediyeyi Aç!', cheerTr: 'Yaşasın! Kutudan sıcacık dostluk rozeti çıktı!' },
  { id: 'party_hat', fileName: 'party-hat.svg', trName: 'Ponpon Şapka', enName: 'Party Hat', actionTr: 'Şapka Tak!', cheerTr: 'Ponponlar zıplıyor, harika görünüyorsun!' },
  { id: 'confetti_popper', fileName: 'party-confetti-popper.svg', trName: 'Konfeti Borusu', enName: 'Confetti Popper', actionTr: 'Konfeti Patlat!', cheerTr: 'Paaat! Gökkuşağı kâğıtları yağıyor!' },
  { id: 'pinata_star', fileName: 'party-pinata-star.svg', trName: 'Yıldız Pinyata', enName: 'Star Pinata', actionTr: 'Pinyata Salla!', cheerTr: 'Şıngır! İçinden parlayan çıkartmalar yağdı!' },
  { id: 'lemonade_jug', fileName: 'party-lemonade-jug.svg', trName: 'Çilekli Limonata', enName: 'Berry Lemonade', actionTr: 'İkram Et!', cheerTr: 'Ferah ferah! Dostlarla paylaşmak çok güzel!' },
  { id: 'friendship_banner', fileName: 'party-friendship-banner.svg', trName: 'Dostluk Süsü', enName: 'Party Banner', actionTr: 'Bahçeyi Süsle!', cheerTr: 'Rengârenk süslerle bahçemiz şenlendi!' },
]);

export const PARTY_SCENES_2 = Object.freeze([
  { id: 'party_garden', fileName: 'party-garden-stage.svg', trName: 'Güneşli Doğum Günü Bahçesi', enName: 'Sunny Party Garden' },
  { id: 'party_evening', fileName: 'party-lantern-evening.svg', trName: 'Fenerli Akşam Şenliği', enName: 'Lantern Evening Party' },
]);

export const PARTY_ROUTINE_TALES_6 = Object.freeze([
  {
    id: 'routine_bubble_beard',
    fileName: 'cover-routine-bubble-beard.svg',
    titleTr: 'Köpük Sakallı Diş Fırçalama',
    titleEn: 'The Bubble-Beard Brushing Fun',
    taglineTr: 'Bobo ile Pipo diş fırçalarken köpükten komik sakal yaptı!',
    valueTr: 'Öz-Bakım & Neşe',
    stageType: 'bath',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'curious_lean', age34Tr: 'Günaydın! Köpüklü diş fırçamız göreve hazır.', age34En: 'Good morning! Our bubbly toothbrush is ready.', age57Tr: 'Bobo ve Kirpi Pipo güneşli banyoda ayna karşısına geçip diş fırçalama oyununu başlattı.', age57En: 'Bobo and Pipo stood before the sunny mirror to begin their toothbrushing game.', interactiveActionTr: 'Fırç-Fırç Fırçala!', funnyTwistTr: 'Pipo’nun çenesinde bulut gibi bembeyaz bir köpük sakal oluştu!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Pipo güldü: "Aynadaki dede kim Bobo? Hihihi!"', age34En: 'Pipo laughed: "Who is that bubble grandpa? Hehehe!"', age57Tr: 'Bobo da yanağına minik köpük bıyık yapınca ikisi birden aynaya bakıp kıkırdadı.', age57En: 'Bobo added a tiny bubble mustache and both friends giggled in the mirror!', interactiveActionTr: 'Ellerini Köpürt!', funnyTwistTr: 'Lavabodan üç parlak sabun baloncuğu uçup tavana kondu!' },
      { speaker: 'Bobo', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Yumuşacık havluyla kurulandık, dişlerimiz parlıyor!', age34En: 'We dried with a cozy towel—sparkly clean teeth!', age57Tr: 'Pırıl pırıl gülümsemeler ortaya çıkınca banyo köşesinde Pırıl Diş Yıldızı parladı!', age57En: 'Their bright smiles unlocked the shiny Sparkle Smile Star!', interactiveActionTr: 'Gülümse & Parla!', funnyTwistTr: 'Ayna kenarından altın gibi iki minik yıldız parladı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: 'Temiz olmak çok keyifli! Şimdi güneşli kahvaltı vakti.', age34En: 'Being clean is so fun! Now sunny breakfast time.', age57Tr: 'Sabah rutini kahkahayla tamamlandı. Kahvaltıda tabağına ne koyalım?', age57En: 'Morning routine complete with giggles. What shall we put on your breakfast plate?', interactiveActionTr: 'Kahvaltıya Koş!', funnyTwistTr: 'Güneş pencereden girip masaya sıcacık ışık serdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Ballı Muzlu Tost', replyTr: 'Mmm! Süper enerjiyle oyuna hazırsın!', replyEn: 'Mmm! Ready to play with happy energy!' },
      { id: 'c2', labelTr: 'Peynir & Kıtır Havuç', replyTr: 'Kıtır kıtır harika bir sabah seçimi!', replyEn: 'A crunchy wonderful morning pick!' },
    ],
  },
  {
    id: 'routine_tidy_race',
    fileName: 'cover-routine-tidy-race.svg',
    titleTr: 'Zıplayan Oyuncakların Saklambacı',
    titleEn: 'Hide-and-Seek of the Bouncy Toys',
    taglineTr: 'Odayı toplarken renkli toplar sepete basket gibi uçtu!',
    valueTr: 'Sorumluluk & Düzen',
    stageType: 'bedroom',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Oyun bitti, oda rengârenk oyuncaklarla dolu!', age34En: 'Playtime is done, toys are all around the room!', age57Tr: 'Bobo ve Toto gün boyu oynadıktan sonra odalarını toplamak için eğlenceli bir basket oyunu kurdu.', age57En: 'After playing all day, Bobo and Toto turned tidying up into a fun basket game!', interactiveActionTr: 'Topu Sepete At!', funnyTwistTr: 'Kırmızı top sepete girip "Yaşasın!" der gibi zıpladı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Mavi küp de yuvaya! Bir, iki, üç—harika gidiyoruz!', age34En: 'Blue block into the basket! One, two, three—great job!', age57Tr: 'Toto yastığın altında saklanan minik sarı bloğu bulunca ikisi de alkış tuttu.', age57En: 'Toto found a tiny yellow block hiding under the pillow and both cheered!', interactiveActionTr: 'Gizli Bloğu Bul!', funnyTwistTr: 'Oyuncak sepeti dolunca etrafında Düzenli Oda Yıldızı parladı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızlı pijamalar giyildi, gece lambası yandı.', age34En: 'Starry pajamas are on and the night lamp glows.', age57Tr: 'Oda tertemiz olunca gece lambasının yumuşak ışığı altında masal vakti geldi.', age57En: 'With the room tidy and cozy, story time began under the warm lamp glow.', interactiveActionTr: 'Gece Lambasını Yak!', funnyTwistTr: 'Tavanda yıldız ve ay gölgeleri tatlı tatlı dönmeye başladı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'sleepy_yawn', friendMotion: 'sleepy_yawn', age34Tr: 'Düzenli odada uyumak pamuk gibi rahat!', age34En: 'Sleeping in a tidy room feels soft as cotton!', age57Tr: 'Harika iş çıkardın! Şimdi uyku öncesi hangi sakin adımı seçelim?', age57En: 'Great job! Which calm bedtime step shall we pick now?', interactiveActionTr: 'İyi Geceler De!', funnyTwistTr: 'Bulut yastık puf diye kabarıp iyi geceler fısıldadı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Derin Nefes & Yıldız Sayma', replyTr: 'Bir, iki, üç yıldız... Tatlı rüyalar!', replyEn: 'One, two, three stars... Sweet dreams!' },
      { id: 'c2', labelTr: 'Kısa Bir Uyku Masalı', replyTr: 'Fener ışığında en huzurlu masal başlıyor!', replyEn: 'The coziest lantern story begins!' },
    ],
  },
  {
    id: 'play_triangle_hat',
    fileName: 'cover-play-triangle-hat.svg',
    titleTr: 'Üçgen Şapkalı Ağaç Ev',
    titleEn: 'The Triangle-Hat Treehouse',
    taglineTr: 'Kare, üçgen ve daire birleşip harika bir ağaç ev oldu!',
    valueTr: 'Şekilleri Keşfetmek',
    stageType: 'park',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Oyun parkındayız! Kare duvar, üçgen çatı oluyor!', age34En: 'At the play park! Square walls and a triangle roof!', age57Tr: 'Bobo ve Ressam Baykuş Lulu dev ahşap şekillerle ağaç evlerini süslemeye başladı.', age57En: 'Bobo and Owl Lulu decorated their treehouse using giant friendly wooden shapes!', interactiveActionTr: 'Üçgen Çatıyı Koy!', funnyTwistTr: 'Üçgen çatı gülümsedi: "Ben aynı zamanda parti şapkasıyım!"' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'clap_dance', age34Tr: 'Yuvarlak daire pencere oldu! Bak, güneş gibi!', age34En: 'The round circle became a sunny window!', age57Tr: 'Daire pencereden gökyüzüne bakınca parlak yıldız ve tatlı hilal de oyuna katıldı.', age57En: 'Peeking through the circle window, Star and Crescent joined the fun too!', interactiveActionTr: 'Daire Pencereyi Tak!', funnyTwistTr: 'Pencereden iki neşeli kelebek geçip alkış yaptı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Gökkuşağı kaydıraktan vııın diye kaydık!', age34En: 'Wheee! We zoomed down the rainbow slide!', age57Tr: 'Ağaç ev bitince ikisi de rengârenk kaydıraktan kahkahalarla kaydı!', age57En: 'Once the treehouse was done, both zoomed down the rainbow slide laughing!', interactiveActionTr: 'Kaydıraktan Kay!', funnyTwistTr: 'Kaydırağın sonunda kalp şeklinde yumuşak yastık onları karşıladı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Şekillerle her şeyi kurabiliriz!', age34En: 'With shapes we can build anything!', age57Tr: 'Ağaç ev şahane oldu. Kapısına hangi şekil arkadaşını asalım?', age57En: 'The treehouse looks awesome. Which shape friend shall we hang on the door?', interactiveActionTr: 'Kapıyı Süsle!', funnyTwistTr: 'Bütün şekil arkadaşları el sallayarak selam verdi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlak Yıldız Asalım', replyTr: 'Yıldız ağaç evin kapısında ışıl ışıl parladı!', replyEn: 'Star sparkled brightly on the treehouse door!' },
      { id: 'c2', labelTr: 'Sıcacık Kalp Asalım', replyTr: 'Dostluk kalbi herkesi sevgiyle karşılıyor!', replyEn: 'The warm heart welcomes every friend!' },
    ],
  },
  {
    id: 'play_counting_balloons',
    fileName: 'cover-play-counting-balloons.svg',
    titleTr: 'On Balonluk Uçuş Macerası',
    titleEn: 'The Ten-Balloon Float',
    taglineTr: '1’den 10’a sayarken balonlar Pipo’yu puf diye havalandırdı!',
    valueTr: '1–10 Sayma Keyfi',
    stageType: 'park',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Bir, iki, üç! Rengârenk sayı balonları hazır.', age34En: 'One, two, three! Colorful counting balloons are ready.', age57Tr: 'Bobo oyun masasında üstünde noktalar olan on tane neşeli balon şişirdi.', age57En: 'At the play table, Bobo inflated ten cheerful balloons covered in countable dots.', interactiveActionTr: '5’e Kadar Say!', funnyTwistTr: 'Her balona dokundukça do-re-mi gibi tatlı bir nota çaldı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Altı, yedi, sekiz! Balonlar Pipo’nun şapkasını kaldırdı!', age34En: 'Six, seven, eight! Balloons lifted Pipo’s hat!', age57Tr: 'Dokuz ve onuncu balon da eklenince Pipo’nun şapkası havada komikçe süzülmeye başladı!', age57En: 'When balloons nine and ten joined in, Pipo’s hat floated right into the air!', interactiveActionTr: '10’a Kadar Tamamla!', funnyTwistTr: 'Bobo zıplayıp şapkayı yakaladı ve ikisi birden kahkaha attı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Yaşasın! On balonu da hep birlikte saydık!', age34En: 'Hooray! We counted all ten balloons together!', age57Tr: 'Bobo ile Pipo her sayıyı alkışla kutladı; gökyüzü notalarla doldu.', age57En: 'Bobo and Pipo celebrated every number with claps and musical notes!', interactiveActionTr: 'Müzikli Sayma Yap!', funnyTwistTr: 'On balon birden gökkuşağı sırasına dizildi!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Saymak oyun gibi, çok eğlenceli!', age34En: 'Counting feels like a joyful game!', age57Tr: 'Süper saydın! En çok hangi sayı balonunun rengini sevdin?', age57En: 'Super counting! Which balloon color was your favorite?', interactiveActionTr: 'Balonları Selamla!', funnyTwistTr: 'Balonlar neşeyle sallanıp konfeti yağdırdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Beş Numaralı Lavanta Balon', replyTr: 'Beş noktalı lavanta balon sana özel parladı!', replyEn: 'The five-dot lavender balloon glowed for you!' },
      { id: 'c2', labelTr: 'On Numaralı Şenlik Balonu', replyTr: 'On üzerinden on! Harikasın!', replyEn: 'Ten out of ten! You are amazing!' },
    ],
  },
  {
    id: 'party_surprise_cake',
    fileName: 'cover-party-surprise-cake.svg',
    titleTr: 'Sürpriz Doğum Günü Pastası',
    titleEn: 'The Surprise Birthday Cake',
    taglineTr: 'Dostlar gizlice dev bir çilekli pasta hazırlayıp sürpriz yaptı!',
    valueTr: 'Arkadaşlık & Kutlama',
    stageType: 'party',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'joy_bounce', age34Tr: 'Şşşt! Bahçede sürpriz parti hazırlıyoruz!', age34En: 'Shhh! We are setting up a surprise garden party!', age57Tr: 'Bobo ve Toto, bahçeyi rengârenk bayraklarla süsleyip en sevimli dostluk pastasını hazırladı.', age57En: 'Bobo and Toto decorated the garden with banners and prepared the happiest berry cake.', interactiveActionTr: 'Bahçeyi Süsle!', funnyTwistTr: 'Toto’nun başına ponponlu parti şapkası konunca ponpon zıp zıp oynadı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Sürpriiiz! Bütün dostlar bahçeye geldi!', age34En: 'Surprise! All the friends arrived in the garden!', age57Tr: 'Kirpi Pipo ve Baykuş Lulu bahçeye adım atınca herkes hep bir ağızdan "Yaşasın!" dedi.', age57En: 'When Pipo and Lulu stepped into the garden, everyone cheered together!', interactiveActionTr: 'Konfeti Patlat!', funnyTwistTr: 'Konfetiler havada süzülüp çilekli limonatanın üstünde dans etti!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Bir dilek tut ve mumları püüüf diye üfle!', age34En: 'Make a wish and blow out the candles—poof!', age57Tr: 'Herkes gözlerini kapayıp güzel bir dilek tuttu; tek nefeste tüm mumlar neşeyle söndü!', age57En: 'Everyone made a happy wish and blew out the glowing candles together!', interactiveActionTr: 'Mumları Üfle!', funnyTwistTr: 'Mumların dumanı havada kocaman gülen bir kalp çizdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'En güzel hediye dostlarla gülmek!', age34En: 'The best gift is laughing with friends!', age57Tr: 'Parti harika geçti! Şimdi sürpriz hediye kutusundan ne çıksın istersin?', age57En: 'The party was wonderful! What should pop out of the gift box?', interactiveActionTr: 'Hediyeyi Aç!', funnyTwistTr: 'Kutudan rengârenk müzik notaları ve kucak dolusu sevgi çıktı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlayan Boya Kalemi Seti', replyTr: 'Yeni resimler çizmek için harika bir hediye!', replyEn: 'A wonderful gift for drawing new worlds!' },
      { id: 'c2', labelTr: 'Kocaman Bir Dostluk Sarılması', replyTr: 'Bobo ve tüm dostlar sana sımsıkı sarıldı!', replyEn: 'Bobo and all friends gave you a giant warm hug!' },
    ],
  },
  {
    id: 'party_star_pinata',
    fileName: 'cover-party-star-pinata.svg',
    titleTr: 'Yıldız Pinyatadan Yağan Çıkartmalar',
    titleEn: 'Stickers from the Star Piñata',
    taglineTr: 'Fenerli akşam şenliğinde pinyatadan ışıl ışıl çıkartmalar yağdı!',
    valueTr: 'Paylaşma Sevinci',
    stageType: 'party_evening',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'idle_alive', friendMotion: 'joy_bounce', age34Tr: 'Fenerler yandı! Ağaçta kocaman yıldız pinyata sallanıyor.', age34En: 'Lanterns glow! A big star piñata sways on the tree.', age57Tr: 'Akşam şenliğinde bahçe fenerleri yanınca Bobo ve Lulu parlayan yıldız pinyatayı astı.', age57En: 'As warm lanterns glowed at the evening party, Bobo and Lulu hung the shiny star piñata.', interactiveActionTr: 'Pinyatayı Salla!', funnyTwistTr: 'Pinyata sallandıkça içinden tatlı çıngırak sesleri geldi!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Bir, iki, üç—tık! Pinyata açıldı, yıldızlar yağıyor!', age34En: 'One, two, three—tap! The piñata opened with starry stickers!', age57Tr: 'Bobo yumuşak çubukla nazikçe dokununca pinyatadan şeker yerine parlayan dostluk çıkartmaları yağdı!', age57En: 'With one gentle tap, glowing friendship stickers rained down from the star piñata!', interactiveActionTr: 'Çıkartmaları Topla!', funnyTwistTr: 'Minik bir yıldız çıkartması tam Lulu’nun burnuna yapıştı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Herkes çıkartmasını dostuyla paylaştı!', age34En: 'Everyone shared their stickers with a friend!', age57Tr: 'Bobo, Lulu, Pipo ve Toto çıkartmalarını değiş tokuş edip albümlerine yapıştırdı.', age57En: 'Bobo, Lulu, Pipo, and Toto traded stickers and placed them in their album.', interactiveActionTr: 'Albüme Yapıştır!', funnyTwistTr: 'Bahçedeki bütün fenerler alkışla parlayıp gökyüzünü aydınlattı!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Ne güzel bir şenlik oldu, teşekkürler dostum!', age34En: 'What a joyful celebration, thank you friend!', age57Tr: 'Şenlik kahkahalarla bitti. Son olarak bahçede hangi kutlamayı yapalım?', age57En: 'The celebration ended happily. What final cheer shall we do?', interactiveActionTr: 'Şenliği Kutla!', funnyTwistTr: 'Gökten yumuşacık altın yıldız konfetileri yağdı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Birlikte Şarkı Söyleyelim', replyTr: 'La-la-la! Orman şenliği şarkısı gökyüzüne yükseldi!', replyEn: 'La-la-la! The forest celebration song rose to the stars!' },
      { id: 'c2', labelTr: 'Fenerlerle İyi Geceler Yürüyüşü', replyTr: 'Sıcak fener ışığında huzurlu bir akşam sonu!', replyEn: 'A peaceful lantern stroll to end the evening!' },
    ],
  },
]);

export function getPartyRoutineTaleById(taleId) {
  return PARTY_ROUTINE_TALES_6.find((t) => t.id === taleId) || PARTY_ROUTINE_TALES_6[0];
}

let partyAudioCtx = null;

/**
 * Parti & kutlama fanfarı (Web Audio API).
 */
export function playPartyFanfareCue() {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!partyAudioCtx) partyAudioCtx = new Ctx();
  if (partyAudioCtx.state === 'suspended') partyAudioCtx.resume().catch(() => {});

  const now = partyAudioCtx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((hz, idx) => {
    const osc = partyAudioCtx.createOscillator();
    const gain = partyAudioCtx.createGain();
    const st = now + idx * 0.08;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.13, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.32);
    osc.connect(gain);
    gain.connect(partyAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.35);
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
 * 8 Parti & Kutlama Öğesi SVG üreticisi (240×240).
 * @param {'birthday_cake'|'balloon_bunch'|'gift_box'|'party_hat'|'confetti_popper'|'pinata_star'|'lemonade_jug'|'friendship_banner'} itemId
 * @param {{ uid?: string, candlesLit?: boolean }} [options]
 */
export function renderPartyItemSvg(itemId = 'birthday_cake', { uid = 'p24p', candlesLit = true } = {}) {
  const u = `${uid}_${itemId}`;
  let art = '';
  switch (itemId) {
    case 'birthday_cake':
      art = `<path d="M58 134 L182 134 L178 190 C176 198 64 198 62 190 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M56 134 C72 152 94 134 112 148 C130 132 152 152 184 134 C178 112 62 112 56 134 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
             <path d="M96 86 L106 86 L106 118 L96 118 Z M134 86 L144 86 L144 118 L134 118 Z" fill="#6BA3BE" stroke="#3D322C" stroke-width="3"/>
             ${candlesLit ? '<path d="M101 62 C108 72 108 82 101 86 C94 82 94 72 101 62 Z M139 62 C146 72 146 82 139 86 C132 82 132 72 139 62 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>' : ''}`;
      break;
    case 'balloon_bunch':
      art = `<path d="M90 134 L118 198 M152 130 L122 198 M120 118 L120 198" stroke="#3D322C" stroke-width="3"/>
             <ellipse cx="86" cy="100" rx="28" ry="34" fill="#E07A5F" stroke="#3D322C" stroke-width="3.8"/>
             <ellipse cx="154" cy="96" rx="28" ry="34" fill="#6BA3BE" stroke="#3D322C" stroke-width="3.8"/>
             <ellipse cx="120" cy="82" rx="30" ry="36" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>`;
      break;
    case 'gift_box':
      art = `<rect x="64" y="102" width="112" height="88" rx="12" fill="#81B29A" stroke="#3D322C" stroke-width="4.2"/>
             <rect x="56" y="84" width="128" height="24" rx="8" fill="#6FA38A" stroke="#3D322C" stroke-width="4"/>
             <rect x="108" y="84" width="24" height="106" fill="#E07A5F" stroke="#3D322C" stroke-width="3.4"/>
             <path d="M120 84 C98 54 74 68 94 84 M120 84 C142 54 166 68 146 84" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>`;
      break;
    case 'party_hat':
      art = `<path d="M120 56 L176 184 C150 194 90 194 64 184 Z" fill="#B8A1D9" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="120" cy="52" r="14" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>
             <circle cx="106" cy="128" r="8" fill="#FFFDF7"/><circle cx="136" cy="152" r="8" fill="#F2CC8F"/>`;
      break;
    case 'confetti_popper':
      art = `<path d="M68 182 L106 106 L160 156 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <circle cx="144" cy="78" r="9" fill="#F2CC8F" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="176" cy="100" r="8" fill="#6BA3BE" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="118" cy="68" r="7" fill="#81B29A" stroke="#3D322C" stroke-width="2.6"/>
             <circle cx="184" cy="68" r="8" fill="#B8A1D9" stroke="#3D322C" stroke-width="2.6"/>`;
      break;
    case 'pinata_star':
      art = `<path d="M120 34 L120 62" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M120 58 L138 102 L186 106 L150 138 L160 186 L120 160 L80 186 L90 138 L54 106 L102 102 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
             <path d="M84 114 L156 114 M78 136 L162 136" stroke="#E07A5F" stroke-width="6"/>`;
      break;
    case 'lemonade_jug':
      art = `<path d="M86 84 L154 84 L164 186 C164 194 76 194 76 186 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2"/>
             <path d="M82 126 L158 126 L162 184 L78 184 Z" fill="#F2CC8F"/>
             <circle cx="110" cy="156" r="10" fill="#E07A5F" stroke="#3D322C" stroke-width="2.6"/>
             <path d="M156 106 C184 106 184 156 160 156" fill="none" stroke="#3D322C" stroke-width="4.5" stroke-linecap="round"/>`;
      break;
    default:
      art = `<path d="M40 94 C94 128 146 128 200 94" fill="none" stroke="#3D322C" stroke-width="3.6"/>
             <path d="M56 104 L88 114 L68 148 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <path d="M104 116 L136 116 L120 154 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
             <path d="M152 114 L184 104 L172 148 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="${itemId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M120 18 C182 18 222 58 222 120 C222 182 182 222 120 222 C58 222 18 182 18 120 C18 58 58 18 120 18 Z" fill="#FFF8EC" stroke="#EADBC7" stroke-width="3.8"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Parti Bahçesi Sahnesi SVG üreticisi (1280×720).
 * @param {'party_garden'|'party_evening'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderPartySceneSvg(sceneId = 'party_garden', { uid = 'p24s' } = {}) {
  const isEvening = sceneId === 'party_evening';
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${isEvening ? '#6B6094' : '#BDE1EF'}"/>
      <stop offset="100%" stop-color="${isEvening ? '#B8A1D9' : '#FFFDF7'}"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <path d="M0 436 C320 384 960 384 1280 436 L1280 720 L0 720 Z" fill="${isEvening ? '#6B9982' : '#8DC2A6'}" stroke="#3D322C" stroke-width="4.2"/>
    <!-- Festive bunting across top -->
    <path d="M60 110 C420 210 860 210 1220 110" fill="none" stroke="#3D322C" stroke-width="4"/>
    <g stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round">
      <path d="M180 144 L244 158 L206 206 Z" fill="#E07A5F"/>
      <path d="M360 174 L424 182 L390 232 Z" fill="#F2CC8F"/>
      <path d="M590 186 L656 186 L623 238 Z" fill="#6BA3BE"/>
      <path d="M840 182 L904 174 L876 232 Z" fill="#B8A1D9"/>
      <path d="M1030 158 L1094 144 L1072 206 Z" fill="#E07A5F"/>
    </g>
    <!-- Party table center -->
    <path d="M350 538 L930 538 L956 684 L324 684 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.4" stroke-linejoin="round"/>
    <path d="M350 538 L930 538 L938 584 L342 584 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.8"/>
  </g>
</svg>`;
}

/**
 * 6 Yeni Rutin/Oyun/Parti Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderPartyRoutineCoverSvg(taleId, { uid = 'p24c' } = {}) {
  const tale = getPartyRoutineTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const map = {
    bath: { bg: '#E6F5FA', band: '#6BA3BE', star: '#F2CC8F' },
    bedroom: { bg: '#EFE7F8', band: '#B8A1D9', star: '#F2CC8F' },
    park: { bg: '#E7F5EC', band: '#81B29A', star: '#E07A5F' },
    party: { bg: '#FFF2E0', band: '#E07A5F', star: '#F2CC8F' },
    party_evening: { bg: '#EAE3F6', band: '#6B6094', star: '#F2CC8F' },
  };
  const c = map[tale.stageType] || map.party;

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
  window.BDS_PARTY_PACK24 = {
    PARTY_ITEMS_8,
    PARTY_SCENES_2,
    PARTY_ROUTINE_TALES_6,
    getPartyRoutineTaleById,
    playPartyFanfareCue,
    renderPartyItemSvg,
    renderPartySceneSvg,
    renderPartyRoutineCoverSvg,
  };
}
