/**
 * Boya · Duy · Söyle — Studio Drop Paket 21: Uzay Yolculuğu, 8 Gezegen & 6 Büyük Keşif Hikâyesi
 * Dosya: src/assets-pack/studio-drops/21-uzay-yolculugu-ve-hikayeler/space-explorer-and-tales.js
 *
 * - 8 gülümseyen resimli kitap gezegeni ve gök cismi (260×260 SVG, TR/EN eğlenceli bilgi + uzay tınısı)
 * - 2 adet 16:9 Sakin Alacakaranlık Uzay Sahnesi (Yıldız Tarlası & Ay Pikniği — korkutucu siyah yok!)
 * - 2 adet Uzay Aracı (Yıldız Roketi & Puf Ay Arabası)
 * - 6 adet 4-sahneli neşeli "Çiftlik, Okyanus & Uzay" keşif hikâyesi (`EXPLORER_TALES_6`) + 6 kapak SVG
 */

export const SOLAR_PLANETS_8 = Object.freeze([
  { id: 'sun', fileName: 'planet-sun.svg', trName: 'Sıcacık Güneş', enName: 'Warm Sun', factTr: 'Bütün gezegenlere sıcak ışık ve neşe verir!', freqHz: 523.25 },
  { id: 'earth', fileName: 'planet-earth.svg', trName: 'Mavi Yuvamız Dünya', enName: 'Blue Earth', factTr: 'Denizlerin, ağaçların ve bizim güzel evimiz!', freqHz: 587.33 },
  { id: 'moon', fileName: 'planet-moon.svg', trName: 'Ay Dede', enName: 'Cozy Moon', factTr: 'Geceleri penceremizden yumuşak ışıkla bakar!', freqHz: 659.25 },
  { id: 'mars', fileName: 'planet-mars.svg', trName: 'Kızıl Mars', enName: 'Red Mars', factTr: 'Kırmızı kumlarında zıpzıp yürümek çok eğlenceli!', freqHz: 440.0 },
  { id: 'saturn', fileName: 'planet-saturn.svg', trName: 'Halkalı Satürn', enName: 'Ringed Saturn', factTr: 'Etrafında ışıl ışıl buzdan hulahop halkası vardır!', freqHz: 783.99 },
  { id: 'jupiter', fileName: 'planet-jupiter.svg', trName: 'Dev Jüpiter', enName: 'Giant Jupiter', factTr: 'Çizgili pijamalı en büyük gezegen dostumuz!', freqHz: 329.63 },
  { id: 'neptune', fileName: 'planet-neptune.svg', trName: 'Mavi Neptün', enName: 'Blue Neptune', factTr: 'Masal gibi masmavi rüzgârların dans ettiği gezegen!', freqHz: 698.46 },
  { id: 'comet', fileName: 'planet-comet.svg', trName: 'Dilek Yıldızı', enName: 'Wish Comet', factTr: 'Kuyruğundan pırıltılar saçarak gökyüzünde uçar!', freqHz: 880.0 },
]);

export const SPACE_SCENES_2 = Object.freeze([
  { id: 'star_meadow', fileName: 'space-star-meadow.svg', trName: 'Yıldız Tarlası & Yörüngeler', enName: 'Starlight Orbits' },
  { id: 'moon_picnic', fileName: 'space-moon-picnic.svg', trName: 'Ay Yüzeyinde Zıplama', enName: 'Moon Bounce Picnic' },
]);

export const SPACE_GEAR_2 = Object.freeze([
  { id: 'star_rocket', fileName: 'gear-star-rocket.svg', trName: 'Yıldız Roketi', enName: 'Star Rocket', actionTr: '3-2-1 Fırlat!' },
  { id: 'moon_rover', fileName: 'gear-moon-rover.svg', trName: 'Puf Ay Arabası', enName: 'Moon Rover', actionTr: 'Zıp-zıp Sür!' },
]);

export const EXPLORER_TALES_6 = Object.freeze([
  {
    id: 'farm_counting_sheep',
    fileName: 'cover-farm-counting-sheep.svg',
    titleTr: 'Zıplayan Puf Koyunların Dansı',
    titleEn: 'Dance of the Bouncy Sheep',
    taglineTr: 'Koyunlar çitin üstünden atlarken Pipo’yla komik bir ritim tuttu!',
    valueTr: 'Neşeyle Saymak',
    realm: 'farm',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'curious_lean', age34Tr: 'Günaydın çiftlik! Puf koyunlar çayırda hop-hop zıplıyor.', age34En: 'Good morning farm! Fluffy sheep hop on the meadow.', age57Tr: 'Bobo ve Kirpi Pipo güneşli kırmızı ahıra varınca bulut gibi koyunların dans ettiğini gördü.', age57En: 'When Bobo and Pipo reached the sunny red barn, they saw fluffy sheep dancing!', interactiveActionTr: 'Koyunları Say: 1-2-3!', funnyTwistTr: 'Üçüncü koyun havada takla atıp Pipo’ya göz kırptı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Pipo yumuşak fırçayı aldı, koyunun yününü taradı!', age34En: 'Pipo picked the soft brush to comb the fluffy wool!', age57Tr: 'Pipo koyunun bulut yününü tararken fırçanın ucundan pamuk gibi bir bukle fırladı!', age57En: 'As Pipo brushed the cloud-soft wool, a silly fluffy curl popped right up!', interactiveActionTr: 'Yumuşak Fırçayla Tara!', funnyTwistTr: 'Koyunun başında komik bir yıldız saç modeli oluştu!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'Bobo saman balyası getirdi, koyunlar "Meee!" dedi.', age34En: 'Bobo brought golden hay, and the sheep cheered "Baaa!"', age57Tr: 'İki dost altın samanları paylaştırdı; ahırın yel değirmeni bile neşeyle dönmeye başladı.', age57En: 'The friends shared golden hay, and even the barn windmill spun happily!', interactiveActionTr: 'Saman İkram Et!', funnyTwistTr: 'Koyunlar teşekkür etmek için el ele verip çember dansı yaptı!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Hayvan dostlara iyi bakmak kalbimizi ısıtır!', age34En: 'Caring for animal friends warms our hearts!', age57Tr: 'Çiftlik sabahı kahkahalarla doldu. Şimdi hangi hayvan dostu ziyaret edelim?', age57En: 'The farm morning glowed with laughter. Which animal friend shall we visit next?', interactiveActionTr: 'Meee Diye Selamla!', funnyTwistTr: 'Bütün ahır hep bir ağızdan neşeli bir koro yaptı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Benekli İneğe Saman Ver', replyTr: 'Mööö! İnek sevinçle kulaklarını salladı!', replyEn: 'Mooo! The cow wiggled her ears happily!' },
      { id: 'c2', labelTr: 'Midilliye Kıtır Elma Ver', replyTr: 'İhaaa! Midilli kıtır elmaya bayıldı!', replyEn: 'Neigh! The pony loved the crunchy apple!' },
    ],
  },
  {
    id: 'farm_duck_parade',
    fileName: 'cover-farm-duck-parade.svg',
    titleTr: 'Şapkalı Ördeklerin Gölet Geçidi',
    titleEn: 'Parade of the Hat-Wearing Ducks',
    taglineTr: 'Nilüfer yaprağını şapka yapan ördekler Toto’yla yarıştı!',
    valueTr: 'Sabır & Keyifle İlerlemek',
    realm: 'farm',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Kaplumbağa Toto', boboMotion: 'idle_alive', friendMotion: 'joy_bounce', age34Tr: 'Vak-vak! Sarı ördekler gölette sıra olmuş yüzüyor.', age34En: 'Quack-quack! Yellow ducks swim in a happy line.', age57Tr: 'Bobo ve Toto elma bahçesinin yanındaki gölette nilüfer şapkalı üç ördek gördü!', age57En: 'At the orchard pond, Bobo and Toto spotted three ducks wearing lily-pad hats!', interactiveActionTr: 'Ördeklerle Vak-Vak De!', funnyTwistTr: 'En küçük ördek şapkasını rüzgârla havalandırıp tekrar kafasına kondurdu!' },
      { speaker: 'Bobo', boboMotion: 'giggle_wiggle', friendMotion: 'curious_lean', age34Tr: 'Ördekler Toto’yu görünce: "Sen de geçide katıl!" dedi.', age34En: 'The ducks smiled at Toto: "Join our parade!"', age57Tr: 'Toto yavaş ama çok düzenli yüzüyordu; ördekler onun neşeli ritmine bayıldı!', age57En: 'Toto swam slowly and steadily, and the ducks loved his calm rhythm!', interactiveActionTr: 'Suya Şıp-Şıp Dokun!', funnyTwistTr: 'Gölette rengârenk su halkaları kalp şekline dönüştü!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Elma ağacından kıtır elmalar düştü, piknik başladı!', age34En: 'Crunchy apples fell from the tree—picnic time!', age57Tr: 'Bobo ağaçtan düşen elmaları sepete topladı; gölet kenarında herkes şarkı söyledi.', age57En: 'Bobo gathered sweet apples in the basket while everyone sang by the pond.', interactiveActionTr: 'Elma Sepetini Salla!', funnyTwistTr: 'İki bal arısı da vızıldayarak şarkıya korodan katıldı!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'joy_bounce', age34Tr: 'Herkesin kendi hızı çok özeldir!', age34En: 'Everyone’s own pace is wonderfully special!', age57Tr: 'Gölet geçidi alkışlarla bitti. Sence ördeklere yeni şapka ne olsun?', age57En: 'The pond parade ended with cheers. What new hat should the ducks try?', interactiveActionTr: 'Geçidi Alkışla!', funnyTwistTr: 'Ördekler sırayla suya dalıp neşeli kabarcıklar çıkardı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Papatya Tacı Şapka', replyTr: 'Vak-vak! Çiçekli ördekler çok şık oldu!', replyEn: 'Quack! The daisy-crowned ducks look lovely!' },
      { id: 'c2', labelTr: 'Kâğıt Kaptan Şapkası', replyTr: 'Kaptan Ördekler gölette selam veriyor!', replyEn: 'Captain Ducks salute across the pond!' },
    ],
  },
  {
    id: 'ocean_giggle_whale',
    fileName: 'cover-ocean-giggle-whale.svg',
    titleTr: 'Köpük Üfleyen Şakacı Balina',
    titleEn: 'The Bubble-Blowing Whale',
    taglineTr: 'Mavi balina her güldüğünde gökkuşağı köpükleri yükseldi!',
    valueTr: 'Merakla Keşfetmek',
    realm: 'ocean',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'curious_lean', friendMotion: 'idle_alive', age34Tr: 'Blup-blup! Sarı denizaltıyla mercan resifine daldık.', age34En: 'Bloop-bloop! We dived to the coral reef in our submarine.', age57Tr: 'Bobo ve Baykuş Lulu mercan bahçesinde dev ama çok sevimli bir mavi balinayla tanıştı.', age57En: 'In the coral garden, Bobo and Lulu met a giant, smiling blue whale!', interactiveActionTr: 'Balinaya El Salla!', funnyTwistTr: 'Balina "Fışşş!" diye su püskürttü ve kocaman bir gökkuşağı köpüğü çıktı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'giggle_wiggle', friendMotion: 'joy_bounce', age34Tr: 'Köpüğün içinde minik palyaço balığı takla atıyor!', age34En: 'A tiny clownfish is flipping inside the bubble!', age57Tr: 'Lulu köpüklerin resmini çizerken dansçı ahtapot sekiz koluyla aynı anda selam verdi!', age57En: 'While Lulu sketched the bubbles, a dancing octopus waved with all eight arms!', interactiveActionTr: 'Köpükleri Patlat!', funnyTwistTr: 'Her patlayan köpükten tatlı bir sualtı melodisi duyuldu!' },
      { speaker: 'Bobo', boboMotion: 'tool_action', friendMotion: 'clap_dance', age34Tr: 'İncili istiridye açıldı! İçinde parlayan yıldız var.', age34En: 'The pearl shell opened! A shiny pearl glows inside.', age57Tr: 'Mavi balina onlara gizli hazine köşesini gösterdi; herkes incili kabuğa hayran kaldı.', age57En: 'The blue whale showed them the secret treasure cove with a glowing pearl!', interactiveActionTr: 'İstiridyeyi Aç!', funnyTwistTr: 'İnci parlayınca bütün denizyıldızları ışıl ışıl dans etti!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Okyanus ne kadar renkli ve dostça!', age34En: 'The ocean is so colorful and friendly!', age57Tr: 'Sualtı gezisi tamamlandı. Hazine sandığına hangi deniz hatırasını çizelim?', age57En: 'The ocean trip ended happily. Which sea treasure shall we draw?', interactiveActionTr: 'Fışşş Diye Veda Et!', funnyTwistTr: 'Mavi balina son kez kalp şeklinde dev bir kabarcık üfledi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Parlak İncili Kabuk', replyTr: 'Işıl ışıl inci defterimize eklendi!', replyEn: 'The glowing pearl is in our sketchbook!' },
      { id: 'c2', labelTr: 'Altın Pusula', replyTr: 'Yeni deniz maceralarına pusulamız hazır!', replyEn: 'Our compass is ready for new sea adventures!' },
    ],
  },
  {
    id: 'ocean_crab_band',
    fileName: 'cover-ocean-crab-band.svg',
    titleTr: 'Yengeçlerin Kabuk Orkestrası',
    titleEn: 'The Crabs’ Shell Orchestra',
    taglineTr: 'Yana yana yürüyen yengeçler deniz kabuğuyla konser verdi!',
    valueTr: 'Takım Ruhu',
    realm: 'ocean',
    coStarFriendId: 'pipo',
    scenes: [
      { speaker: 'Kirpi Pipo', boboMotion: 'curious_lean', friendMotion: 'clap_dance', age34Tr: 'Çıt-çıt! Kumsalda neşeli bir yengeç ritim tutuyor!', age34En: 'Click-clack! A happy crab taps a beat on the sand!', age57Tr: 'Bobo ve Pipo akşam lagününde deniz kabuğu borazanlarıyla prova yapan yengeçleri buldu.', age57En: 'In the glowing lagoon, Bobo and Pipo found crabs rehearsing with shell trumpets!', interactiveActionTr: 'Çıt-Çıt Ritim Tut!', funnyTwistTr: 'Yengeç yana doğru yürürken heyecandan kendi gölgesiyle çarpışıp güldü!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'joy_bounce', age34Tr: 'Fener denizanası sahneye yumuşak ışık verdi!', age34En: 'The lantern jellyfish lit up the stage softly!', age57Tr: 'Fener denizanaları yukarıda renkli lambalar gibi parladı; denizatı da melodiye katıldı!', age57En: 'Lantern jellies glowed overhead like warm lamps as a seahorse joined the tune!', interactiveActionTr: 'Kabuk Borazanı Çal!', funnyTwistTr: 'Tuuu sesi çıkınca kumdaki denizyıldızları yıldız gibi sıçradı!' },
      { speaker: 'Kirpi Pipo', boboMotion: 'giggle_wiggle', friendMotion: 'giggle_wiggle', age34Tr: 'Bobo ve Pipo yengeç yürüyüşü yapıp kahkaha attı!', age34En: 'Bobo and Pipo did the silly crab walk and giggled!', age57Tr: 'İki dost yana yana yengeç dansı yapınca bütün mercan resifi alkışla çınladı.', age57En: 'Both friends did the sideways crab dance and the whole coral reef cheered!', interactiveActionTr: 'Yengeç Dansı Yap!', funnyTwistTr: 'Bobo’nun kesesinden minik bir su kabarcığı fırlayıp şapka oldu!' },
      { speaker: 'Bobo & Pipo', boboMotion: 'warm_hug', friendMotion: 'clap_dance', age34Tr: 'Birlikte çalınca okyanus bile dans ediyor!', age34En: 'When we play together, even the ocean dances!', age57Tr: 'Sualtı konseri harika geçti. Şimdi hangi deniz dostuna alkış gönderelim?', age57En: 'The underwater concert was a hit. Which sea friend gets our biggest cheer?', interactiveActionTr: 'Büyük Alkış Gönder!', funnyTwistTr: 'Lagün yüzlerce minik ışıklı kabarcıkla parladı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Dansçı Ahtapota Alkış', replyTr: 'Ahtapot sekiz koluyla eğilip selam verdi!', replyEn: 'The octopus bowed with all eight arms!' },
      { id: 'c2', labelTr: 'Fener Denizanalarına Alkış', replyTr: 'Denizanaları gökkuşağı gibi parıldadı!', replyEn: 'The lantern jellies shimmered like a rainbow!' },
    ],
  },
  {
    id: 'space_saturn_hula',
    fileName: 'cover-space-saturn-hula.svg',
    titleTr: 'Satürn’ün Hulahop Halkası',
    titleEn: 'Saturn’s Hula-Hoop Ring',
    taglineTr: 'Yıldız roketiyle uçan Bobo, Satürn’le hulahop çevirdi!',
    valueTr: 'Cesaret & Hayal Etmek',
    realm: 'space',
    coStarFriendId: 'toto',
    scenes: [
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'joy_bounce', age34Tr: '3-2-1 Fırlat! Yıldız roketi gökyüzüne uçtu!', age34En: '3-2-1 Blast off! The star rocket soared into the sky!', age57Tr: 'Bobo ve Kaplumbağa Toto puf koltuklu yıldız roketine binip alacakaranlık uzayına uçtu.', age57En: 'Bobo and Toto hopped into their cozy star rocket and zoomed into twilight space!', interactiveActionTr: 'Roketi Fırlat: 3-2-1!', funnyTwistTr: 'Roketin arkasından duman yerine ışıl ışıl yıldız şekerleri çıktı!' },
      { speaker: 'Kaplumbağa Toto', boboMotion: 'curious_lean', friendMotion: 'giggle_wiggle', age34Tr: 'Bak Bobo! Satürn belinde parlak hulahop çeviriyor!', age34En: 'Look Bobo! Saturn is spinning a shiny hula hoop!', age57Tr: 'Halkalı Satürn onlara el sallayıp "Halkamda benimle dönmek ister misiniz?" diye sordu.', age57En: 'Ringed Saturn waved and asked if they wanted to twirl along the sparkly ring!', interactiveActionTr: 'Halkada Dön!', funnyTwistTr: 'Toto havada süzülüp yavaş çekimde komik bir takla attı!' },
      { speaker: 'Bobo', boboMotion: 'clap_dance', friendMotion: 'clap_dance', age34Tr: 'Kuyruklu dilek yıldızı yanlarından vınn geçti!', age34En: 'A wishing comet zoomed right past them!', age57Tr: 'Bobo, Toto ve Satürn birlikte gülerek Mavi Yuvamız Dünya’ya uzaktan el salladı.', age57En: 'Bobo, Toto, and Saturn laughed together and waved back to Blue Earth!', interactiveActionTr: 'Dünyaya El Salla!', funnyTwistTr: 'Kuyruklu yıldız havada kocaman gülen bir yüz çizdi!' },
      { speaker: 'Bobo & Toto', boboMotion: 'warm_hug', friendMotion: 'warm_hug', age34Tr: 'Uzay çok büyük ama dostlarla sıcacık!', age34En: 'Space is big, yet cozy with friends!', age57Tr: 'Uzay macerası neşeyle sürdü. Sırada hangi gezegene uğrayalım?', age57En: 'The space voyage was joyful. Which planet shall we visit next?', interactiveActionTr: 'Yıldız Dileği Tut!', funnyTwistTr: 'Roket pırıl pırıl parlayıp neşeli bir melodi çaldı!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Kızıl Mars’ta Zıplayalım', replyTr: 'Zıp-zıp! Kızıl kumlarda dev sıçrayışlar yapıyoruz!', replyEn: 'Boing! Giant happy jumps on Red Mars!' },
      { id: 'c2', labelTr: 'Mavi Yuvamız Dünya’ya Dönelim', replyTr: 'Yuvamıza tatlı bir iniş yaptık, hoş geldik!', replyEn: 'A gentle landing right back home on Earth!' },
    ],
  },
  {
    id: 'space_moon_cheese',
    fileName: 'cover-space-moon-cheese.svg',
    titleTr: 'Ay Dede’nin Sütlü Kurabiyesi',
    titleEn: 'Moon’s Cozy Milk & Cookies',
    taglineTr: 'Ay yüzeyinde zıplayan Bobo ve Lulu, Ay Dede’yle piknik yaptı!',
    valueTr: 'Huzurlu Akşam & Paylaşım',
    realm: 'space',
    coStarFriendId: 'lulu',
    scenes: [
      { speaker: 'Baykuş Lulu', boboMotion: 'idle_alive', friendMotion: 'curious_lean', age34Tr: 'Ay Dede’ye geldik! Burada adımlarımız pamuk gibi hafif.', age34En: 'We reached the Moon! Our steps feel light as cotton.', age57Tr: 'Bobo ve Baykuş Lulu puf tekerlekli ay arabasıyla Ay Dede’nin ışıklı tepesine çıktı.', age57En: 'Bobo and Lulu drove the fluffy moon rover up to Moon’s glowing hilltop.', interactiveActionTr: 'Ayda Zıpla!', funnyTwistTr: 'Bobo tek zıplayışta havada kelebek gibi yavaşça süzüldü!' },
      { speaker: 'Bobo', boboMotion: 'joy_bounce', friendMotion: 'giggle_wiggle', age34Tr: 'Ay Dede güldü: "Hoş geldiniz, sıcak süt ister misiniz?"', age34En: 'Moon smiled: "Welcome friends, would you like warm milk?"', age57Tr: 'Meğer Ay Dede’nin kraterlerinden birinde yıldız şeklinde puf kurabiyeler pişiyormuş!', age57En: 'Inside a cozy moon crater, star-shaped fluffy cookies were baking!', interactiveActionTr: 'Yıldız Kurabiye Al!', funnyTwistTr: 'Kurabiye havada uçup Lulu’nun kanadına kondu, ikisi de kıkırdadı!' },
      { speaker: 'Baykuş Lulu', boboMotion: 'sleepy_yawn', friendMotion: 'sleepy_yawn', age34Tr: 'Yıldızlar parladı, Bobo tatlı tatlı esnedi.', age34En: 'Stars twinkled, and Bobo let out a cozy yawn.', age57Tr: 'Sütlü kurabiye pikniği bitince gökyüzünde yumuşak bir ninni esintisi başladı.', age57En: 'After the cozy cookie picnic, a gentle lullaby breeze floated across the stars.', interactiveActionTr: 'Yıldızlara İyi Geceler De!', funnyTwistTr: 'Ay Dede üstlerine yıldız tozundan sıcacık bir battaniye örttü!' },
      { speaker: 'Bobo & Lulu', boboMotion: 'warm_hug', friendMotion: 'sleepy_yawn', age34Tr: 'İyi geceler Ay Dede, yarın yine keşfe çıkalım!', age34En: 'Goodnight Moon, let us explore again tomorrow!', age57Tr: 'Ay pikniği huzurla bitti. Yıldız battaniyeni hangi renkte seçersin?', age57En: 'The moon picnic ended peacefully. Which color star blanket do you pick?', interactiveActionTr: 'Ay’a El Salla!', funnyTwistTr: 'Ay Dede tatlı tatlı göz kırpıp iyi geceler diledi!' },
    ],
    choices: [
      { id: 'c1', labelTr: 'Lavanta Yıldızlı Battaniye', replyTr: 'Yumuşacık lavanta rüyalar seni sarıyor!', replyEn: 'Soft lavender dreams wrap around you!' },
      { id: 'c2', labelTr: 'Bal Sarısı Güneş Battaniyesi', replyTr: 'Sıcacık bal sarısı yıldızlar sabaha kadar parlasın!', replyEn: 'Warm honey stars glow until morning!' },
    ],
  },
]);

export function getExplorerTaleById(taleId) {
  return EXPLORER_TALES_6.find((t) => t.id === taleId) || EXPLORER_TALES_6[0];
}

let spaceAudioCtx = null;

/**
 * Yumuşak uzay çanı & yıldız arpeji (Web Audio API).
 * @param {number} [baseHz]
 */
export function playSpaceChimeCue(baseHz = 523.25) {
  if (typeof window === 'undefined') return false;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return false;
  if (!spaceAudioCtx) spaceAudioCtx = new Ctx();
  if (spaceAudioCtx.state === 'suspended') spaceAudioCtx.resume().catch(() => {});

  const now = spaceAudioCtx.currentTime;
  [1, 1.25, 1.5].forEach((m, i) => {
    const osc = spaceAudioCtx.createOscillator();
    const gain = spaceAudioCtx.createGain();
    const st = now + i * 0.08;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseHz * m, st);
    gain.gain.setValueAtTime(0.001, st);
    gain.gain.linearRampToValueAtTime(0.11, st + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, st + 0.45);
    osc.connect(gain);
    gain.connect(spaceAudioCtx.destination);
    osc.start(st);
    osc.stop(st + 0.48);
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
 * 8 Gülümseyen Gezegen & Gök Cismi SVG üreticisi (260×260).
 * @param {'sun'|'earth'|'moon'|'mars'|'saturn'|'jupiter'|'neptune'|'comet'} planetId
 * @param {{ uid?: string }} [options]
 */
export function renderPlanetSvg(planetId = 'saturn', { uid = 'p21p' } = {}) {
  const u = `${uid}_${planetId}`;
  const face = `<circle cx="116" cy="126" r="4.8" fill="#3D322C"/><circle cx="144" cy="126" r="4.8" fill="#3D322C"/>
    <path d="M122 138 C128 146 134 146 140 138" fill="none" stroke="#3D322C" stroke-width="3.2" stroke-linecap="round"/>`;
  let art = '';

  if (planetId === 'sun') {
    art = `<g stroke="#F2CC8F" stroke-width="9" stroke-linecap="round">
             <path d="M130 42 L130 62 M130 198 L130 218 M42 130 L62 130 M198 130 L218 130 M68 68 L82 82 M178 178 L192 192 M192 68 L178 82 M82 178 L68 192"/>
           </g>
           <circle cx="130" cy="130" r="56" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2"/>${face}`;
  } else if (planetId === 'earth') {
    art = `<circle cx="130" cy="130" r="62" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 114 C98 92 128 96 122 124 C116 142 94 148 84 114 Z M148 134 C166 118 186 132 176 158 C164 176 140 162 148 134 Z" fill="#81B29A" stroke="#3D322C" stroke-width="3"/>${face}`;
  } else if (planetId === 'moon') {
    art = `<circle cx="130" cy="130" r="60" fill="#F6E9CE" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="100" cy="100" r="10" fill="#E6D2AE" stroke="#3D322C" stroke-width="2.4"/>
           <circle cx="164" cy="152" r="12" fill="#E6D2AE" stroke="#3D322C" stroke-width="2.4"/>${face}`;
  } else if (planetId === 'mars') {
    art = `<circle cx="130" cy="130" r="58" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="158" cy="104" r="10" fill="#C9644A" opacity="0.7"/>
           <circle cx="102" cy="154" r="12" fill="#C9644A" opacity="0.7"/>${face}`;
  } else if (planetId === 'saturn') {
    art = `<ellipse cx="130" cy="136" rx="96" ry="28" transform="rotate(-14 130 136)" fill="none" stroke="#F2CC8F" stroke-width="16"/>
           <ellipse cx="130" cy="136" rx="96" ry="28" transform="rotate(-14 130 136)" fill="none" stroke="#3D322C" stroke-width="3.6"/>
           <circle cx="130" cy="130" r="50" fill="#E6B27B" stroke="#3D322C" stroke-width="4.2"/>${face}`;
  } else if (planetId === 'jupiter') {
    art = `<circle cx="130" cy="130" r="66" fill="#E9B886" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M70 108 C110 100 150 100 190 108 M68 154 C110 162 150 162 192 154" fill="none" stroke="#E07A5F" stroke-width="10" stroke-linecap="round" opacity="0.65"/>${face}`;
  } else if (planetId === 'neptune') {
    art = `<circle cx="130" cy="130" r="58" fill="#5D8BB0" stroke="#3D322C" stroke-width="4.2"/>
           <path d="M84 152 C112 144 148 160 176 148" fill="none" stroke="#B7DCEB" stroke-width="7" stroke-linecap="round"/>${face}`;
  } else {
    art = `<path d="M56 178 C92 162 126 142 158 112" fill="none" stroke="#F2CC8F" stroke-width="20" stroke-linecap="round"/>
           <path d="M158 70 L170 102 L204 106 L178 128 L186 162 L158 142 L130 162 L138 128 L112 106 L146 102 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="260" height="260" role="img" aria-label="${planetId}">
  <defs>
    ${paperFilter(u)}
    <radialGradient id="${u}_bg" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#6B6491"/><stop offset="100%" stop-color="#4A446B"/>
    </radialGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <path d="M130 18 C198 18 242 62 242 130 C242 198 198 242 130 242 C62 242 18 198 18 130 C18 62 62 18 130 18 Z" fill="url(#${u}_bg)" stroke="#9C87C2" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 2 adet 16:9 Alacakaranlık Uzay Sahnesi SVG üreticisi (1280×720 — korkutucu siyah yok!).
 * @param {'star_meadow'|'moon_picnic'} sceneId
 * @param {{ uid?: string }} [options]
 */
export function renderSpaceSceneSvg(sceneId = 'star_meadow', { uid = 'p21s' } = {}) {
  const u = `${uid}_${sceneId}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${sceneId}">
  <defs>
    ${paperFilter(u)}
    <linearGradient id="${u}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4B567C"/><stop offset="55%" stop-color="#6E6599"/><stop offset="100%" stop-color="#9C87C2"/>
    </linearGradient>
  </defs>
  <g filter="url(#${u}_paper)">
    <rect width="1280" height="720" fill="url(#${u}_sky)"/>
    <!-- Gentle orbital paths -->
    <ellipse cx="640" cy="360" rx="540" ry="210" fill="none" stroke="#F6F0E6" stroke-width="3" stroke-dasharray="10 14" opacity="0.35"/>
    <ellipse cx="640" cy="360" rx="360" ry="138" fill="none" stroke="#F2CC8F" stroke-width="3" stroke-dasharray="8 12" opacity="0.4"/>
    <!-- Twinkling stars -->
    <g fill="#F2CC8F">
      <path d="M180 120 Q184 106 188 120 Q202 124 188 128 Q184 142 180 128 Q166 124 180 120 Z"/>
      <path d="M1060 144 Q1064 130 1068 144 Q1082 148 1068 152 Q1064 166 1060 152 Q1046 148 1060 144 Z"/>
      <circle cx="420" cy="96" r="5"/><circle cx="880" cy="108" r="6"/><circle cx="290" cy="240" r="4"/>
    </g>
    ${
      sceneId === 'moon_picnic'
        ? `<path d="M0 510 C320 434 960 434 1280 510 L1280 720 L0 720 Z" fill="#F6E9CE" stroke="#3D322C" stroke-width="4.5"/>
           <ellipse cx="260" cy="586" rx="68" ry="22" fill="#E3D0AB" stroke="#3D322C" stroke-width="3"/>
           <ellipse cx="980" cy="596" rx="82" ry="26" fill="#E3D0AB" stroke="#3D322C" stroke-width="3"/>
           <circle cx="1040" cy="170" r="56" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
           <path d="M1012 158 C1028 140 1054 146 1050 172 C1042 188 1018 184 1012 158 Z" fill="#81B29A"/>`
        : `<circle cx="220" cy="510" r="78" fill="#E07A5F" stroke="#3D322C" stroke-width="4.2"/>
           <circle cx="1060" cy="480" r="92" fill="#6BA3BE" stroke="#3D322C" stroke-width="4.2"/>
           <ellipse cx="1060" cy="488" rx="146" ry="32" transform="rotate(-14 1060 488)" fill="none" stroke="#F2CC8F" stroke-width="14"/>
           <path d="M140 620 C420 564 860 564 1140 620 L1280 720 L0 720 Z" fill="#FFFDF7" opacity="0.22"/>`
    }
  </g>
</svg>`;
}

/**
 * 2 Uzay Aracı SVG üreticisi (280×280).
 * @param {'star_rocket'|'moon_rover'} gearId
 * @param {{ uid?: string }} [options]
 */
export function renderSpaceGearSvg(gearId = 'star_rocket', { uid = 'p21g' } = {}) {
  const u = `${uid}_${gearId}`;
  const art =
    gearId === 'star_rocket'
      ? `<path d="M98 182 L64 218 L104 212 Z M182 182 L216 218 L176 212 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="4" stroke-linejoin="round"/>
         <path d="M140 48 C176 82 186 142 178 206 L102 206 C94 142 104 82 140 48 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M112 94 C128 84 152 84 168 94 C160 72 150 56 140 48 C130 56 120 72 112 94 Z" fill="#E07A5F" stroke="#3D322C" stroke-width="3.6"/>
         <circle cx="140" cy="134" r="24" fill="#6BA3BE" stroke="#3D322C" stroke-width="4"/>
         <path d="M118 206 C126 238 154 238 162 206 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="3.6"/>`
      : `<path d="M74 142 L206 142 L216 184 L64 184 Z" fill="#F2CC8F" stroke="#3D322C" stroke-width="4.2" stroke-linejoin="round"/>
         <path d="M94 142 C102 98 178 98 186 142 Z" fill="#B7DCEB" stroke="#3D322C" stroke-width="4"/>
         <circle cx="96" cy="196" r="22" fill="#E07A5F" stroke="#3D322C" stroke-width="4"/>
         <circle cx="184" cy="196" r="22" fill="#81B29A" stroke="#3D322C" stroke-width="4"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" width="280" height="280" role="img" aria-label="${gearId}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <path d="M140 20 C214 20 260 66 260 140 C260 214 214 260 140 260 C66 260 20 214 20 140 C20 66 66 20 140 20 Z" fill="#5D5682" stroke="#9C87C2" stroke-width="4"/>
    ${art}
  </g>
</svg>`;
}

/**
 * 6 Büyük Keşif Hikâyesi Kitap Kapağı SVG üreticisi (320×220).
 * @param {string} taleId
 * @param {{ uid?: string }} [options]
 */
export function renderExplorerTaleCoverSvg(taleId, { uid = 'p21c' } = {}) {
  const tale = getExplorerTaleById(taleId);
  const u = `${uid}_${tale.id}`;
  const colors =
    tale.realm === 'farm'
      ? { bg: '#FFF4E0', band: '#81B29A', star: '#E07A5F' }
      : tale.realm === 'ocean'
        ? { bg: '#E3F3FA', band: '#6BA3BE', star: '#F2CC8F' }
        : { bg: '#EAE4F6', band: '#6E6599', star: '#F2CC8F' };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" width="320" height="220" role="img" aria-label="${tale.id}">
  <defs>${paperFilter(u)}</defs>
  <g filter="url(#${u}_paper)">
    <rect x="8" y="8" width="304" height="204" rx="28" fill="${colors.bg}" stroke="#3D322C" stroke-width="4.2"/>
    <path d="M8 142 C104 120 216 168 312 138 L312 184 C312 200 300 212 284 212 L36 212 C20 212 8 200 8 184 Z" fill="${colors.band}" opacity="0.32"/>
    <path d="M160 36 C204 36 226 68 226 108 C226 150 198 180 160 180 C122 180 94 150 94 108 C94 68 116 36 160 36 Z" fill="#FFFDF7" stroke="#3D322C" stroke-width="4"/>
    <path d="M160 56 L172 86 L204 88 L178 108 L188 140 L160 120 L132 140 L142 108 L116 88 L148 86 Z" fill="${colors.star}" stroke="#3D322C" stroke-width="3.4" stroke-linejoin="round"/>
    <circle cx="56" cy="54" r="10" fill="${colors.band}" stroke="#3D322C" stroke-width="2.8"/>
    <circle cx="264" cy="54" r="10" fill="${colors.star}" stroke="#3D322C" stroke-width="2.8"/>
  </g>
</svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_SPACE_EXPLORER_PACK21 = {
    SOLAR_PLANETS_8,
    SPACE_SCENES_2,
    SPACE_GEAR_2,
    EXPLORER_TALES_6,
    getExplorerTaleById,
    playSpaceChimeCue,
    renderPlanetSvg,
    renderSpaceSceneSvg,
    renderSpaceGearSvg,
    renderExplorerTaleCoverSvg,
  };
}
