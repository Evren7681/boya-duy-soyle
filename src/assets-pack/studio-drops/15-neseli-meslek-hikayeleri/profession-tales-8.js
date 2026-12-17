/**
 * Boya · Duy · Söyle — Studio Drop Paket 15: 8 Yeni Neşeli Bobo & Dostları Meslek Hikâyesi
 * Dosya: src/assets-pack/studio-drops/15-neseli-meslek-hikayeleri/profession-tales-8.js
 *
 * Her hikâye:
 * - Bobo (Paket 13 meslek kostümüyle) + Kirpi Pipo / Baykuş Lulu / Kaplumbağa Toto iş birliği
 * - 4 komik, sıcak ve sürprizli sahne + Paket 14 canlı karakter hareketi (`boboMotion`, `friendMotion`)
 * - Her sahnede çocuğun dokunup yapacağı eğlenceli mini-eylem (`interactiveActionTr`)
 * - 2 komik çocuk seçimi (`choices`) + doğal çift dilli (TR/EN) neşeli kalıplar
 */

export const PROFESSION_TALES_8 = Object.freeze([
  {
    id: 'chef_bouncing_cake',
    professionId: 'chef_baker',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Pastacı Bobo’nun Zıplayan Çilekli Pastası',
    titleEn: 'Chef Bobo’s Bouncing Berry Cake',
    taglineTr: 'Fırındaki pasta kahkaha atıp zıplamaya başlarsa ne olur?',
    valueTr: 'Birlikte Üretme ve Neşe',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Bobo & Lulu',
        age34Tr: 'Pastacı Bobo kocaman bir çilekli pasta karıştırıyor! Çırp, çırp!',
        age34En: 'Chef Bobo mixes a berry cake! Mix, mix!',
        age57Tr: 'Sıcak Masal Fırını’nda Pastacı Bobo ile Baykuş Lulu doğum günü pastası yapıyor; derken Lulu yanlışlıkla kâseye bir kaşık “gülme tozu” döküyor!',
        age57En: 'Chef Bobo and Lulu bake a berry cake, and Lulu accidentally adds a spoon of giggle powder!',
        interactiveActionTr: 'Çırpıcıya dokun ve hamuru köpürt!',
        funnyTwistTr: 'Bloop! Hamur baloncuk çıkarıp şarkı mırıldandı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Lulu',
        age34Tr: 'Aaa! Pasta fırından çıkınca trambolin gibi zıpladı! Boing, boing!',
        age34En: 'Whoa! The cake jumps like a ball! Boing, boing!',
        age57Tr: 'Fırın kapağı açılır açılmaz pembe çilekli pasta “Boing! Boing!” diye mutfakta sekip durmaya başladı!',
        age57En: 'Pop! The strawberry cake bounces around the bakery going boing, boing!',
        interactiveActionTr: 'Zıplayan pastayı havada yakala!',
        funnyTwistTr: 'Pasta Bobo’nun aşçı şapkasının üstüne yumuşacık kondu!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'clap_dance',
        speaker: 'Bobo',
        age34Tr: 'Pastamız dans etmek istiyor! Hadi alkışlayalım!',
        age34En: 'Our cake wants to dance! Clap, clap!',
        age57Tr: 'Bobo kahkahayla güldü: “Meğer bu pasta sadece dans şarkısı duyunca duruyormuş!”',
        age57En: 'Bobo laughs: “This silly cake calms down when we sing a happy song!”',
        interactiveActionTr: 'Pastaya çilek süsü koy ve alkışla!',
        funnyTwistTr: 'Çilekleri takınca pasta pırıl pırıl gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Herkes',
        age34Tr: 'Yaşasın! Dünyanın en komik çilekli pastasını paylaştık!',
        age34En: 'Hooray! Yummy berry cake for everyone!',
        age57Tr: 'Bütün kasaba dostları masaya oturdu; her dilimde minik bir kıkırdama saklıymış!',
        age57En: 'Everyone shares a slice of the giggliest, yummiest berry cake ever!',
        interactiveActionTr: 'Kutlama dansını başlat!',
        funnyTwistTr: 'Bobo ve Lulu fırında alkışlarla dans etti!',
      },
    ],
    choices: [
      { id: 'more_berries', labelTr: 'Üstüne çilek ve yıldız serp!', labelEn: 'Add berries and stars!', replyTr: 'Vay canına! Pasta gökkuşağı gibi parladı!', replyEn: 'Sparkly berry cake! Delicious!' },
      { id: 'sing_cake', labelTr: 'Pastaya komik bir ninni söyle!', labelEn: 'Sing a silly song!', replyTr: 'Hihihi! Pasta müziği duyunca usulca tabağa oturdu!', replyEn: 'Hehe! The cake loves your song!' },
    ],
  },
  {
    id: 'vet_sneezing_pipo',
    professionId: 'vet_doctor',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Veteriner Bobo ve Hapşıran Kirpi Pipo',
    titleEn: 'Doctor Bobo & Sneezing Pipo',
    taglineTr: 'Pipo her “Hapşu!” dediğinde klinikte rengârenk çiçekler uçuşuyor!',
    valueTr: 'Şefkat ve İyileştirme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'Kirpi Pipo’nun burnu gıdıklandı… Haaap-şuuu!',
        age34En: 'Pipo has a tickly nose… Achoo!',
        age57Tr: 'Meraklı Kirpi Pipo çiçek koklarken burnuna polen kaçmış; kliniğe gelip kocaman bir “Haaap-şuuu!” dedi.',
        age57En: 'Curious Pipo sniffed a giant dandelion and let out a funny “Achoo!” at the clinic.',
        interactiveActionTr: 'Pipo’ya yumuşak mendil uzat!',
        funnyTwistTr: 'Hapşırıkla birlikte havaya 5 sarı karahindiba uçtu!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'idle_alive',
        speaker: 'Bobo',
        age34Tr: 'Veteriner Bobo stetoskopla dinliyor: Tık-tık, tık-tık!',
        age34En: 'Doctor Bobo listens: Lub-dub, lub-dub!',
        age57Tr: 'Bobo sıcak stetoskopunu Pipo’nun minik kalbine dokundurdu; kalbi neşeli bir davul gibi ritim tutuyordu!',
        age57En: 'Doctor Bobo listens with his magic stethoscope—Pipo’s heart beats like a happy drum!',
        interactiveActionTr: 'Stetoskopla kalp ritmini dinle!',
        funnyTwistTr: 'Stetoskop gıdıklayınca Pipo kıkır kıkır güldü!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Bobo',
        age34Tr: 'Bir kaşık ılık bal ve yıldızlı yara bandı! İşte geçti!',
        age34En: 'Warm honey tea and a star sticker! All better!',
        age57Tr: 'Ilık ıhlamur çayı ve burnuna minik bir yıldızlı cesaret bandı yapışınca hapşırık hemen uçup gitti.',
        age57En: 'With warm honey tea and a sparkly star badge, Pipo’s tickly sneeze vanished!',
        interactiveActionTr: 'Yıldızlı cesaret bandını yapıştır!',
        funnyTwistTr: 'Pipo’nun dikenleri neşeyle pırıldadı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Pipo & Bobo',
        age34Tr: 'Yaşasın! Pipo iyileşti, şimdi oyun zamanı!',
        age34En: 'Yay! Pipo feels great now!',
        age57Tr: 'Pipo “Teşekkürler Doktor Bobo!” deyip zıpladı; klinikte kimse korkmaz, herkes gülümsermiş!',
        age57En: '“Thank you, Doctor Bobo!” cheers Pipo. The cozy clinic is full of smiles!',
        interactiveActionTr: 'İyileşme alkışı yap!',
        funnyTwistTr: 'İki arkadaş sıcacık kucaklaştı!',
      },
    ],
    choices: [
      { id: 'star_bandage', labelTr: 'Yıldızlı yara bandı seç!', labelEn: 'Pick the star sticker!', replyTr: 'Parlak yıldız bandı Pipo’ya süper yakıştı!', replyEn: 'A bright star for brave Pipo!' },
      { id: 'honey_tea', labelTr: 'Ballı papatya çayı ikram et!', labelEn: 'Serve warm honey tea!', replyTr: 'Mmmm! Sıcak çay boğazını yumuşacık yaptı!', replyEn: 'Mmm! Warm tea feels so cozy!' },
    ],
  },
  {
    id: 'astronaut_cheese_moon',
    professionId: 'astronaut',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Astronot Bobo ve Peynir Ay’ı Arayan Toto',
    titleEn: 'Astronaut Bobo & Toto’s Cheese Moon',
    taglineTr: 'Kaplumbağa Toto Ay’ı dev bir ballı peynir sanırsa uzayda neler yaşanır?',
    valueTr: 'Merak ve Keşif',
    accent: '#B8A1D9',
    scenes: [
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: '3, 2, 1… Roket havalandı! Bobo ve Toto uzayda uçuyor!',
        age34En: '3, 2, 1… Blast off! Up to the stars!',
        age57Tr: 'Kaplumbağa Toto elinde minik bir kaşıkla geldi: “Bobo, Ay gerçekten ballı peynirden mi?” Astronot Bobo gülerek kaskını taktı: “Gidip bakalım!”',
        age57En: 'Toto brings a tiny spoon: “Is the Moon made of honey cheese?” Astronaut Bobo smiles: “Let us go check!”',
        interactiveActionTr: 'Roket düğmesine bas ve fırlat!',
        funnyTwistTr: 'Vuuuş! Pencereden kayan yıldızlar el salladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'joy_bounce',
        speaker: 'Bobo & Toto',
        age34Tr: 'Havada yüzüyoruz! Toto kabuğuyla havada takla attı!',
        age34En: 'We are floating! Wheee!',
        age57Tr: 'Uzay istasyonunda yerçekimi yokmuş! Toto bir anda havada balon gibi süzülüp yavaşça döndü.',
        age57En: 'Zero gravity! Toto floats gently like a happy green balloon and spins in slow motion!',
        interactiveActionTr: 'Süzülen yıldızları yakala!',
        funnyTwistTr: 'Toto’nun kaşığı bile havada vals yaptı!',
      },
      {
        boboMotion: 'curious_lean',
        friendMotion: 'giggle_wiggle',
        speaker: 'Bobo',
        age34Tr: 'Ay peynir değilmiş ama yumuşacık parlak kumluymuş!',
        age34En: 'The Moon is shiny and sparkly!',
        age57Tr: 'Ay yüzeyine konunca Toto gülümseyerek baktı: “Peynir değilmiş ama ay tozunda dev ayak izleri bırakmak çok eğlenceli!”',
        age57En: 'No cheese—but bouncing in sparkly moon dust and making giant footprints is even better!',
        interactiveActionTr: 'Ay’da dev bir zıplayış yap!',
        funnyTwistTr: 'Bobo zıplayınca bulut kadar yükseğe çıktı!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'clap_dance',
        speaker: 'Toto',
        age34Tr: 'Evimize dönelim, akşam sofrasında bu macerayı anlatalım!',
        age34En: 'Time to fly home, space heroes!',
        age57Tr: 'Bobo çantasından gerçek peynirli kraker çıkardı; uzay penceresinden Dünya’ya el sallayarak piknik yaptılar.',
        age57En: 'Bobo pulls out real cheese crackers from his pack—a space picnic waving at Earth!',
        interactiveActionTr: 'Dünya’ya el salla!',
        funnyTwistTr: 'Ay Dede onlara kocaman göz kırptı!',
      },
    ],
    choices: [
      { id: 'moon_bounce', labelTr: 'Ay’da dev zıplayış yarışı yap!', labelEn: 'Do a giant Moon bounce!', replyTr: 'Hoppala! Gökyüzüne kadar zıpladınız!', replyEn: 'Boing! Highest jump in space!' },
      { id: 'star_picnic', labelTr: 'Yıldızların altında kraker paylaş!', labelEn: 'Share a star picnic!', replyTr: 'Kıtır kıtır! Uzayda en tatlı piknik!', replyEn: 'Yum! Best picnic in the galaxy!' },
    ],
  },
  {
    id: 'firefighter_rainbow_hose',
    professionId: 'firefighter',
    workshopId: 'captain_deck',
    coStarFriendId: 'pipo',
    titleTr: 'İtfaiyeci Bobo’nun Gökkuşağı Hortumu',
    titleEn: 'Firefighter Bobo’s Rainbow Hose',
    taglineTr: 'Yüksek ağaçta gıdıklanan uçurtmayı köpük gökkuşağıyla kurtaralım!',
    valueTr: 'Cesaret ve Yardımlaşma',
    accent: '#E07A5F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Viiiuuu! Rüzgâr uçurtmayı yüksek ağaca çıkardı!',
        age34En: 'Whoosh! The kite is up in the tall tree!',
        age57Tr: 'Pipo’nun renkli uçurtması dev çınar ağacının en üst dalına takıldı; ama hiç korkmaya gerek yok, İtfaiyeci Bobo geldi!',
        age57En: 'Pipo’s colorful kite got stuck on the tallest branch—never fear, Firefighter Bobo is here!',
        interactiveActionTr: 'İtfaiye zilini çal: Dıngır dıngır!',
        funnyTwistTr: 'Ağaç dalları rüzgârla kıkırdayıp yaprak salladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Bobo',
        age34Tr: 'Sarı kaskım tamam! Gökkuşağı köpük hortumu hazır!',
        age34En: 'Yellow helmet on! Rainbow bubbles ready!',
        age57Tr: 'Bobo hortumu açınca sıradan su yerine yumuşacık gökkuşağı sabun baloncukları göğe yükseldi!',
        age57En: 'Bobo turns on his hose and gentle rainbow soap bubbles float right up to the kite!',
        interactiveActionTr: 'Hortuma dokun, gökkuşağı köpüğü püskürt!',
        funnyTwistTr: 'Köpükler uçurtmayı yastık gibi havalandırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Pipo',
        age34Tr: 'İşte iniyor! Uçurtma yumuşacık Pipo’nun eline kondu!',
        age34En: 'Hooray! The kite floats safely down!',
        age57Tr: 'Köpüklerin üstünde süzülen uçurtma hiç yırtılmadan usulca Pipo’nun patilerine indi.',
        age57En: 'Riding the rainbow bubbles, the kite glides gently right back into Pipo’s paws!',
        interactiveActionTr: 'Uçurtmayı yakala!',
        funnyTwistTr: 'Bir köpük Bobo’nun burnuna konup “pıt!” diye patladı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Teşekkürler Cesur İtfaiyeci Bobo!',
        age34En: 'Thank you, Brave Firefighter Bobo!',
        age57Tr: 'Gökyüzünde hem uçurtma hem de gerçek bir gökkuşağı açtı; birlikte başarmak harikaymış!',
        age57En: 'Both the kite and a real rainbow shine in the sky—teamwork saves the day!',
        interactiveActionTr: 'Kahraman alkışı yap!',
        funnyTwistTr: 'Bobo kaskını kaldırıp neşeyle selam verdi!',
      },
    ],
    choices: [
      { id: 'big_bubbles', labelTr: 'Dev gökkuşağı baloncukları yap!', labelEn: 'Make giant rainbow bubbles!', replyTr: 'Pıt, pıt! Her yer gökkuşağı rengi oldu!', replyEn: 'Pop, pop! Colorful bubbles everywhere!' },
      { id: 'fly_kite', labelTr: 'Uçurtmayı birlikte uçur!', labelEn: 'Fly the kite together!', replyTr: 'Vuuuş! Uçurtma bulutlara selam verdi!', replyEn: 'Whoosh! Up, up goes the kite!' },
    ],
  },
  {
    id: 'captain_giggle_island',
    professionId: 'captain',
    workshopId: 'captain_deck',
    coStarFriendId: 'toto',
    titleTr: 'Kaptan Bobo ve Kıkırdak Adası',
    titleEn: 'Captain Bobo & Giggle Island',
    taglineTr: 'Deniz kabuklarının şarkı mırıldandığı gizemli adaya yelken açıyoruz!',
    valueTr: 'Keşif ve Dinleme',
    accent: '#6BA3BE',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Bobo',
        age34Tr: 'Kaptan Bobo dürbünden baktı: İleride bir yunus zıplıyor!',
        age34En: 'Captain Bobo looks ahead: A jumping dolphin!',
        age57Tr: 'Gökkuşağı Denizi’nde Kaptan Bobo dürbününü uzattı; neşeli bir yunus gemilerine yol gösteriyordu.',
        age57En: 'On the Rainbow Sea, Captain Bobo spots a playful dolphin guiding their wooden ship!',
        interactiveActionTr: 'Dürbüne dokun ve adayı bul!',
        funnyTwistTr: 'Yunus havada takla atıp su damlalarıyla gülümsedi!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Dümeni sağa çevir, sola çevir! Dalgalar şarkı söylüyor!',
        age34En: 'Turn the wheel! The waves are singing!',
        age57Tr: 'Toto kaptan dümenini çevirdikçe gemi yumuşak dalgalarda beşik gibi sallanıyordu.',
        age57En: 'Toto steers the big wheel while gentle waves rock the boat in a happy rhythm.',
        interactiveActionTr: 'Gemi dümenini çevir!',
        funnyTwistTr: 'Yelken rüzgârla şişip “Pufff!” diye gülümsedi!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'giggle_wiggle',
        speaker: 'Bobo & Toto',
        age34Tr: 'Kıkırdak Adası’ndayız! Deniz kabuğu kulağımıza şarkı fısıldadı!',
        age34En: 'Giggle Island! The seashell sings a song!',
        age57Tr: 'Altın kumlu adada kulağa yaklaştırılan her deniz kabuğu komik bir melodi mırıldanıyormuş!',
        age57En: 'On Giggle Island, every seashell hums a silly, cheerful tune when you listen closely!',
        interactiveActionTr: 'Deniz kabuğunu dinle!',
        funnyTwistTr: 'Kabuktan çıkan melodi Toto’yu dansa kaldırdı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'En güzel hazine müzik ve dostlukmuş!',
        age34En: 'The best treasure is friendship!',
        age57Tr: 'Kaptan Bobo haritaya kalp çizdi: Kıkırdak Adası’nın hazinesi altın değil, kahkahaymış!',
        age57En: 'Captain Bobo draws a heart on the map: the real treasure is laughter with friends!',
        interactiveActionTr: 'Kaptan selamı ver!',
        funnyTwistTr: 'Yunus geminin yanında alkış tuttu!',
      },
    ],
    choices: [
      { id: 'follow_dolphin', labelTr: 'Neşeli yunusu takip et!', labelEn: 'Follow the happy dolphin!', replyTr: 'Yunus bizi doğrudan gökkuşağı koyuna götürdü!', replyEn: 'Straight to Rainbow Cove!' },
      { id: 'shell_song', labelTr: 'Deniz kabuğu korosu kur!', labelEn: 'Start a seashell choir!', replyTr: 'La la la! Bütün plaj şarkı söylüyor!', replyEn: 'La la la! Musical seashells!' },
    ],
  },
  {
    id: 'gardener_giant_sunflower',
    professionId: 'gardener',
    workshopId: 'warm_bakery',
    coStarFriendId: 'lulu',
    titleTr: 'Bahçıvan Bobo’nun Göğe Uzanan Ayçiçeği',
    titleEn: 'Gardener Bobo’s Giant Sunflower',
    taglineTr: 'Minik bir tohuma şarkı söylersen ne kadar büyüyebilir?',
    valueTr: 'Sabır ve Doğa Sevgisi',
    accent: '#81B29A',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Bobo',
        age34Tr: 'Bahçıvan Bobo toprağa minik bir tohum ekti. Şırıl şırıl su!',
        age34En: 'Gardener Bobo plants a tiny seed! Splash, water!',
        age57Tr: 'Bobo hasır şapkasını taktı, küçücük bir ayçiçeği tohumunu toprağa sevgiyle yerleştirdi.',
        age57En: 'Wearing his straw hat, Gardener Bobo tucks a tiny sunflower seed into the warm soil.',
        interactiveActionTr: 'Tohumu sula!',
        funnyTwistTr: 'Topraktan minicik bir yeşil filiz “Merhaba!” diye kafasını uzattı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Lulu',
        age34Tr: 'Şarkı söyledikçe çiçek büyüdü, büyüdü, bulutlara uzandı!',
        age34En: 'Sing a song! Grow, grow, tall flower!',
        age57Tr: 'Baykuş Lulu kanat çırpıp şarkı söyledikçe ayçiçeği “Büyüdü, büyüdü…” fırının çatısını bile geçti!',
        age57En: 'As Lulu sings, the sunflower grows taller and taller—right past the bakery roof!',
        interactiveActionTr: 'Çiçeğe güneş ışığı gönder!',
        funnyTwistTr: 'Ayçiçeğinin yaprakları neşeyle alkış çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'giggle_wiggle',
        speaker: 'Bobo & Lulu',
        age34Tr: 'Kocaman sarı çiçek açtı! Kelebekler dansa geldi!',
        age34En: 'A giant yellow flower! Butterflies are dancing!',
        age57Tr: 'Güneş gibi parlayan dev ayçiçeğinin yapraklarında mavi kelebekler ve uğur böcekleri piknik kurdu.',
        age57En: 'Butterflies and ladybugs gather for a joyful sunny picnic on the giant golden petals!',
        interactiveActionTr: 'Kelebekleri selamla!',
        funnyTwistTr: 'Bir kelebek Bobo’nun hasır şapkasına kondu!',
      },
      {
        boboMotion: 'warm_hug',
        friendMotion: 'joy_bounce',
        speaker: 'Bobo',
        age34Tr: 'Sabırla bakınca en küçük tohum bile mucize olur!',
        age34En: 'Little seeds grow with love and patience!',
        age57Tr: 'Bobo gülümsedi: “Su, güneş, sabır ve biraz da şarkı — doğanın en güzel tarifi!”',
        age57En: '“Water, sunshine, patience, and a song—nature’s best recipe!” smiles Bobo.',
        interactiveActionTr: 'Doğa kalbini parlat!',
        funnyTwistTr: 'Ayçiçeği güneşe bakıp kocaman gülümsedi!',
      },
    ],
    choices: [
      { id: 'sing_louder', labelTr: 'Tohuma neşeli bir şarkı söyle!', labelEn: 'Sing a happy song!', replyTr: 'Filiz müziği duyunca iki kat hızlı büyüdü!', replyEn: 'The sprout loves your music!' },
      { id: 'butterfly_party', labelTr: 'Kelebekleri bahçeye davet et!', labelEn: 'Invite the butterflies!', replyTr: 'Pır pır! Bahçe rengârenk kanatlarla doldu!', replyEn: 'Flutter, flutter! Colorful garden!' },
    ],
  },
  {
    id: 'musician_forest_band',
    professionId: 'musician',
    workshopId: 'cozy_clinic',
    coStarFriendId: 'pipo',
    titleTr: 'Şef Bobo ve Orman Ritim Orkestrası',
    titleEn: 'Conductor Bobo’s Forest Band',
    taglineTr: 'Tencere kapağı, yağmur damlası ve Toto’nun kabuğuyla en komik konser!',
    valueTr: 'İş Birliği ve Ritim',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'tool_action',
        friendMotion: 'curious_lean',
        speaker: 'Bobo',
        age34Tr: 'Şef Bobo bagetini salladı: Bir, iki, üç… Müzik başlasın!',
        age34En: 'Conductor Bobo waves the baton: One, two, three!',
        age57Tr: 'Konser başlamak üzereydi ama enstrüman sandığı kayıptı! Şef Bobo gülümsedi: “Etrafımızdaki her şey müzik yapabilir!”',
        age57En: 'Oh no, the instrument box is missing! Conductor Bobo grins: “Everything around us can make music!”',
        interactiveActionTr: 'Sihirli bageti salla!',
        funnyTwistTr: 'Bagetin ucundan altın müzik notaları fışkırdı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'joy_bounce',
        speaker: 'Pipo',
        age34Tr: 'Pipo tahta kaşıkla ritim tuttu: Tık-tak, tık-tak!',
        age34En: 'Pipo taps wooden spoons: Tap-tap, tap-tap!',
        age57Tr: 'Pipo iki tahta kaşıkla “Tık-tak!”, Toto kabuğuna yumuşacık vurup “Dum-dum!”, Lulu ise “Cik-cik!” korosunu başlattı.',
        age57En: 'Pipo taps spoons “Click-clack!”, Toto drums “Boom-boom!”, and Lulu sings the melody!',
        interactiveActionTr: 'Ritim tut: Alkış, alkış!',
        funnyTwistTr: 'Ağaçtaki sincaplar bile ritme uyup zıpladı!',
      },
      {
        boboMotion: 'giggle_wiggle',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Herkes aynı anda çalınca orman dans pistine döndü!',
        age34En: 'The whole forest is dancing!',
        age57Tr: 'Şef Bobo hızlanınca hepsi kıkırdayarak hızlandı, yavaşlayınca fısıltı gibi tatlı bir ninni çaldılar.',
        age57En: 'Fast and giggly, then slow and gentle—the funniest, sweetest forest concert ever!',
        interactiveActionTr: 'Konseri hızlandır!',
        funnyTwistTr: 'Rüzgâr çanı kendi kendine alkış melodisi çaldı!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Bobo',
        age34Tr: 'Bravo orkestra! Birlikte müzik yapmak harika!',
        age34En: 'Bravo, band! Music is better together!',
        age57Tr: 'Konser sonunda herkes eğilip selam verdi; en güzel orkestra birlikte gülen dostlarmış!',
        age57En: 'They take a big bow—the best orchestra is friends making music together!',
        interactiveActionTr: 'Büyük final selamı ver!',
        funnyTwistTr: 'Gökyüzünden renkli konfeti yıldızları yağdı!',
      },
    ],
    choices: [
      { id: 'fast_beat', labelTr: 'Hızlı ve zıplatan ritim çal!', labelEn: 'Play a fast bouncy beat!', replyTr: 'Hoppala! Herkes gülerek zıplıyor!', replyEn: 'Bouncy beat! Everyone is jumping!' },
      { id: 'soft_lullaby', labelTr: 'Yumuşacık yıldız melodisi çal!', labelEn: 'Play a gentle star tune!', replyTr: 'Pırıl pırıl, ne kadar huzurlu bir melodi!', replyEn: 'So calm and sparkly!' },
    ],
  },
  {
    id: 'architect_pillow_tower',
    professionId: 'architect',
    workshopId: 'star_station',
    coStarFriendId: 'toto',
    titleTr: 'Mimar Bobo’nun Bulut Köprüsü',
    titleEn: 'Inventor Bobo’s Cloud Bridge',
    taglineTr: 'Toto’yu Baykuş Lulu’nun ağaç evine çıkaracak en eğlenceli köprü!',
    valueTr: 'Azim ve Problem Çözme',
    accent: '#F2CC8F',
    scenes: [
      {
        boboMotion: 'curious_lean',
        friendMotion: 'curious_lean',
        speaker: 'Toto',
        age34Tr: 'Toto ağaç evine çıkmak istiyor ama merdiven çok yüksek!',
        age34En: 'Toto wants to visit the treehouse!',
        age57Tr: 'Baykuş Lulu resim sergisi açmış ama Kaplumbağa Toto yüksek ağaç evine çıkamıyor. Mimar Bobo plan rulosunu açtı!',
        age57En: 'Lulu’s art show is up in the treehouse, and Toto needs a clever way up. Inventor Bobo unrolls his blueprint!',
        interactiveActionTr: 'Plan rulosunu aç ve çiz!',
        funnyTwistTr: 'Plan kâğıdında yıldızlı bir kaydırak parladı!',
      },
      {
        boboMotion: 'tool_action',
        friendMotion: 'giggle_wiggle',
        speaker: 'Bobo',
        age34Tr: 'Blokları üst üste dizelim… Eyvah, sallandı! Tekrar deneyelim!',
        age34En: 'Stack the blocks… Oops, wobbly! Try again!',
        age57Tr: 'İlk kule biraz yamuk olup “Löp!” diye yumuşacık minderlere devrildi; Bobo ile Toto gülüp “Daha sağlamını yaparız!” dedi.',
        age57En: 'The first tower wobbles and tumbles onto soft pillows! Bobo and Toto laugh: “Let us try again!”',
        interactiveActionTr: 'Geniş taban bloğunu yerleştir!',
        funnyTwistTr: 'Altı geniş olunca köprü kaya gibi sağlam durdu!',
      },
      {
        boboMotion: 'joy_bounce',
        friendMotion: 'joy_bounce',
        speaker: 'Toto',
        age34Tr: 'Başardık! Gökkuşağı rampasından Toto rahatça çıktı!',
        age34En: 'We did it! Up goes happy Toto!',
        age57Tr: 'Yumuşak eğimli gökkuşağı rampası bitince Toto ağır ağır ama gururla yukarı çıktı; Lulu kapıda alkışlıyordu!',
        age57En: 'With a gentle rainbow ramp, Toto walks right up to the treehouse while Lulu cheers!',
        interactiveActionTr: 'Toto’yu rampadan yürüt!',
        funnyTwistTr: 'Köprüden geçerken her basamak “Do-Re-Mi!” diye ses çıkardı!',
      },
      {
        boboMotion: 'clap_dance',
        friendMotion: 'clap_dance',
        speaker: 'Herkes',
        age34Tr: 'Harika Mimar Bobo! Deneyince her şeyi başarırız!',
        age34En: 'Great job, Inventor Bobo! Try, try again!',
        age57Tr: 'Lulu’nun sergisini birlikte gezdiler; hata yapınca gülüp yeniden denemek en büyük mucit sırrıymış!',
        age57En: 'Laughing at wobbly tries and building again is the greatest inventor secret!',
        interactiveActionTr: 'Mucit alkışı yap!',
        funnyTwistTr: 'Toto aşağı inerken gökkuşağı kaydırağından kaydı!',
      },
    ],
    choices: [
      { id: 'musical_ramp', labelTr: 'Müzikli gökkuşağı rampası yap!', labelEn: 'Build a musical rainbow ramp!', replyTr: 'Do-Re-Mi! Her adımda şarkı çalan köprü!', replyEn: 'A singing rainbow bridge!' },
      { id: 'bubble_lift', labelTr: 'Yumuşak bulut asansörü kur!', labelEn: 'Build a soft cloud lift!', replyTr: 'Vuuuş! Bulut asansörü Toto’yu puf diye çıkardı!', replyEn: 'Floating up on a cozy cloud!' },
    ],
  },
]);

/**
 * ID ile meslek hikâyesi getirir.
 * @param {string} id
 */
export function getProfessionTaleById(id) {
  return PROFESSION_TALES_8.find((t) => t.id === id) || PROFESSION_TALES_8[0];
}

/**
 * 8 meslek hikâyesinin her biri için 320×240 kitap kapağı madalyonu SVG üretir (görsel içi metin yok).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderTaleIllustrationBadgeSvg(taleId, { uid = 'tcover' } = {}) {
  const tale = getProfessionTaleById(taleId);
  const u = `${uid}_${tale.id}`;

  let motif = '';
  switch (tale.id) {
    case 'chef_bouncing_cake':
      motif = `<path d="M108 156 C108 118 212 118 212 156 L202 190 L118 190 Z" fill="#E89A84"/><path d="M102 150 C118 128 140 142 160 128 C180 142 202 128 218 150 C200 164 120 164 102 150 Z" fill="#FFFDF7"/><circle cx="160" cy="108" r="16" fill="#E07A5F"/>`;
      break;
    case 'vet_sneezing_pipo':
      motif = `<path d="M112 168 C108 120 156 96 196 112 C220 122 228 152 216 176 C182 188 134 188 112 168 Z" fill="#8C6B54"/><path d="M180 128 C206 126 226 146 218 172 C200 182 180 176 174 158 Z" fill="#F4DFC1"/><circle cx="222" cy="158" r="5" fill="#3D322C"/><path d="M242 116 Q246 102 250 116 Q264 120 250 124 Q246 138 242 124 Q228 120 242 116 Z" fill="#F2CC8F"/>`;
      break;
    case 'astronaut_cheese_moon':
      motif = `<circle cx="160" cy="122" r="58" fill="#F2CC8F"/><circle cx="138" cy="104" r="12" fill="#E3B46C" stroke="none"/><circle cx="184" cy="136" r="9" fill="#E3B46C" stroke="none"/><path d="M72 86 Q76 74 80 86 Q92 90 80 94 Q76 106 72 94 Q60 90 72 86 Z" fill="#B8A1D9"/>`;
      break;
    case 'firefighter_rainbow_hose':
      motif = `<path d="M88 168 C98 96 222 96 232 168" fill="none" stroke="#E07A5F" stroke-width="14"/><path d="M104 168 C112 112 208 112 216 168" fill="none" stroke="#F2CC8F" stroke-width="13"/><path d="M120 168 C126 128 194 128 200 168" fill="none" stroke="#6BA3BE" stroke-width="12"/><path d="M160 64 L182 92 L160 120 L138 92 Z" fill="#81B29A"/>`;
      break;
    case 'captain_giggle_island':
      motif = `<path d="M88 144 L232 144 L208 180 L112 180 Z" fill="#FFFDF7"/><path d="M160 66 L122 144 L198 144 Z" fill="#6BA3BE"/><path d="M76 184 C120 172 200 194 244 182" fill="none" stroke="#6BA3BE" stroke-width="6"/>`;
      break;
    case 'gardener_giant_sunflower':
      motif = `<path d="M160 124 L160 194" fill="none" stroke="#81B29A" stroke-width="8"/><path d="M160 108 C132 62 188 62 160 108 C206 80 206 136 160 108 C188 154 132 154 160 108 C114 136 114 80 160 108 Z" fill="#F2CC8F"/><circle cx="160" cy="108" r="22" fill="#8C5B3C"/>`;
      break;
    case 'musician_forest_band':
      motif = `<path d="M126 160 L126 88 L200 72 L200 144" fill="none" stroke-width="7"/><path d="M126 102 L200 86" fill="none" stroke-width="7"/><circle cx="110" cy="164" r="18" fill="#B8A1D9"/><circle cx="184" cy="148" r="18" fill="#E07A5F"/>`;
      break;
    case 'architect_pillow_tower':
    default:
      motif = `<rect x="100" y="144" width="56" height="44" rx="8" fill="#E07A5F"/><rect x="164" y="144" width="56" height="44" rx="8" fill="#6BA3BE"/><rect x="128" y="102" width="64" height="42" rx="8" fill="#81B29A"/><path d="M132 102 L160 62 L188 102 Z" fill="#F2CC8F"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" role="img" aria-label="Hikâye Kapağı: ${tale.titleTr}" data-tale-id="${tale.id}">
    <defs>
      <filter id="${u}_paper" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="2" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.24  0 0 0 0 0.19  0 0 0 0 0.16  0 0 0 0.04 0" in="noise" result="tint"/>
        <feComposite in="tint" in2="SourceGraphic" operator="atop"/>
      </filter>
    </defs>
    <g filter="url(#${u}_paper)" stroke="#3D322C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="12" y="12" width="296" height="216" rx="28" fill="#FFFDF7"/>
      <rect x="24" y="24" width="272" height="192" rx="20" fill="${tale.accent}" fill-opacity="0.16" stroke="${tale.accent}" stroke-width="2.4" stroke-dasharray="8 6"/>
      ${motif}
    </g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_PROFESSION_TALES_PACK15 = {
    PROFESSION_TALES_8,
    getProfessionTaleById,
    renderTaleIllustrationBadgeSvg,
  };
}
