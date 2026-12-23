// OTOMATİK ÜRETİLDİ: node tools/paket-cevir.mjs (paket.js'in ertelenen parçası: masal motoru, sofra ve hatıra kartları, teraryum sahnesi). Elle değiştirme.

// ---- paket-3-etkilesimli-masallar/playable-tales-20.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 3: 20 Oynanabilir Etkileşimli Masal Veri Seti
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/playable-tales-20.js
 *
 * - 4 kategoride 20 tam oynanabilir çift dilli masal:
 *     1. Paylaşma & Dostluk (5)
 *     2. Cesaret, Sabır & Keşif (5)
 *     3. Doğa, Sorumluluk & Nezaket (5)
 *     4. Sakin Uyku Masalları (5, isBedtime: true, sure.js gün batımı/gece uyumlu)
 * - Her masalda:
 *     - 3 etkileşimli sayfa (pages)
 *     - 3 dokunulabilir sıcak nokta (hotspots: xPct, yPct, trLabel, enChunk, reactionTr, boboPose)
 *     - 2 seçenekli çocuk kararı (choices) -> dallanan sıcak Umi yanıtı
 *     - Magic Loop kahraman kancası (storyRole, preferredWordEn, heroIntroTr, heroIntroEn)
 *     - yas-uyum.js yaş metinleri (age34 vs age57)
 *     - agac.js İyilik Ağacı yaprak ödülü (valueId, valueTr, valueEn, leafColor)
 *     - Gelecekteki seslendirme için audioPrefix + voiceDirection
 */

const TALE_CATEGORIES = Object.freeze([
  { id: 'friendship', trName: 'Paylaşma & Dostluk', enName: 'Sharing & Friendship', count: 5 },
  { id: 'courage', trName: 'Cesaret, Sabır & Keşif', enName: 'Courage, Patience & Discovery', count: 5 },
  { id: 'nature', trName: 'Doğa, Sorumluluk & Nezaket', enName: 'Nature, Care & Kindness', count: 5 },
  { id: 'bedtime', trName: 'Sakin Uyku Masalları', enName: 'Calm Bedtime Tales', count: 5 },
]);

/**
 * 20 özgün, tam oynanabilir masal.
 */
const PLAYABLE_TALES_20 = Object.freeze([
  // ==================== 1. PAYLAŞMA & DOSTLUK (5) ====================
  {
    id: 'bobo_shares_apples',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Umi’nin Kırmızı Elması',
    titleEn: 'Umi Shares Her Red Apple',
    valueId: 'paylasma',
    valueTr: 'Paylaşma',
    valueEn: 'Sharing',
    leafColor: '#F07468',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'cat',
    heroIntroTr: 'Bak! Senin boyadığın dostun da elma pikniğine geldi!',
    heroIntroEn: 'Look! Your painted friend came to the apple picnic!',
    audioPrefix: 'tale_01_apples',
    voiceDirection: 'sıcak, meraklı, neşeli masal tonu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Umi ağaçta parlak bir elma gördü. Kırmızı elma!',
        age34En: 'Umi sees a red apple! Yum!',
        age57Tr: 'Güneşli çayırda Umi dalda kıpkırmızı bir elma buldu, tam ısıracaktı ki dostu geldi.',
        age57En: 'In the sunny meadow, Umi finds a bright red apple just as her friend arrives.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'İki arkadaş, bir elma! Ne yapalım?',
        age34En: 'Two friends, one apple! What can we do?',
        age57Tr: 'Sepette yalnızca bir elma vardı. Umi gülümseyerek düşündü: Elmayı paylaşsak mı?',
        age57En: 'There is only one apple in the basket. Umi wonders: shall we share it together?',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Elmayı paylaştılar! İkisi de çok mutlu!',
        age34En: 'They share the apple! Both are happy!',
        age57Tr: 'Elmayı ortadan bölüp paylaştılar; paylaşılan elma dünyadaki en tatlı elmaymış!',
        age57En: 'They split the apple in two — a shared apple tastes twice as sweet!',
      },
    ],
    hotspots: [
      { id: 'apple_tree', xPct: 14, yPct: 38, trLabel: 'Elma Ağacı', enChunk: 'Red apple on the tree!', reactionTr: 'Kıtır kıtır parlak bir elma sallandı!', boboPose: 'surprised' },
      { id: 'picnic_mat', xPct: 45, yPct: 84, trLabel: 'Piknik Örtüsü', enChunk: 'Let us sit together!', reactionTr: 'Piknik örtüsü açıldı, herkese yer var!', boboPose: 'idle_wave' },
      { id: 'meadow_sun', xPct: 84, yPct: 20, trLabel: 'Güneş', enChunk: 'Hello, warm sun!', reactionTr: 'Güneş sıcacık gülümsedi!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'split', labelTr: 'Elmayı ikiye bölüp paylaşalım', labelEn: 'Share the apple together', replyTr: 'Harika fikir! Paylaşınca neşe ikiye katlanır!', replyEn: 'Let us share! Sharing doubles our joy!', boboPose: 'celebrate_dance' },
      { id: 'pick_more', labelTr: 'Ağaçtan bir elma daha toplayalım', labelEn: 'Pick one more apple', replyTr: 'Birlikte uzandık ve taptaze bir elma daha topladık!', replyEn: 'We reached together and picked another red apple!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'lion_and_tiny_mouse',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Aslan ile Minik Fare',
    titleEn: 'The Lion and the Tiny Mouse',
    valueId: 'yardimseverlik',
    valueTr: 'Yardımseverlik',
    valueEn: 'Helping Others',
    leafColor: '#F8C957',
    sceneId: 'whispering_forest',
    storyRole: 'hero',
    preferredWordEn: 'elephant',
    heroIntroTr: 'Senin boyadığın kahraman da ormana yardıma koştu!',
    heroIntroEn: 'Your painted hero ran into the forest to help!',
    audioPrefix: 'tale_02_lion_mouse',
    voiceDirection: 'yumuşak, güven verici, sevgi dolu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Ormanda minik bir fare uyuyan aslanı gördü.',
        age34En: 'A tiny mouse sees a big sleepy lion.',
        age57Tr: 'Fısıldayan ormanda minik fare yanlışlıkla koca aslanın patisine bastı ama aslan ona nazik davrandı.',
        age57En: 'In the whispering forest, a tiny mouse wakes a big lion, and the lion is gentle and kind.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Aslan dallara takıldı! Minik fare yardıma geldi.',
        age34En: 'Oh no, twigs! The tiny mouse comes to help!',
        age57Tr: 'Ertesi gün aslanın patisi sarmaşığa dolandı. Minik fare hiç korkmadan hemen yardıma koştu!',
        age57En: 'The next day, vines tangle around the lion. The tiny mouse rushes right over to help!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Minik dostlar büyük işler başarır! Teşekkürler!',
        age34En: 'Little friends can be big helpers! Thank you!',
        age57Tr: 'Aslan kurtuldu ve minik fareye kocaman sarıldı: Küçücük bir dost bile kocaman bir kalp taşır.',
        age57En: 'The lion is free and hugs the mouse: even the smallest friend has the biggest heart.',
      },
    ],
    hotspots: [
      { id: 'oak_hollow', xPct: 12, yPct: 52, trLabel: 'Ağaç Kovuğu', enChunk: 'Peek-a-boo, little mouse!', reactionTr: 'Ağaç kovuğundan minik bıyıklar göründü!', boboPose: 'curious_peek' },
      { id: 'forest_lantern', xPct: 22, yPct: 48, trLabel: 'Orman Feneri', enChunk: 'Warm golden light!', reactionTr: 'Fener parladı, orman patikası aydınlandı!', boboPose: 'surprised' },
      { id: 'mushroom_home', xPct: 86, yPct: 60, trLabel: 'Mantar Ev', enChunk: 'A cozy mushroom house!', reactionTr: 'Mantar evin kapısından neşeli bir selam geldi!', boboPose: 'idle_wave' },
    ],
    choices: [
      { id: 'untangle', labelTr: 'Sarmaşığı nazikçe çözelim', labelEn: 'Untangle the vines gently', replyTr: 'Yavaşça ve sevgiyle çözdük! Harika yardımcısın!', replyEn: 'We untangled it gently! You are a great helper!', boboPose: 'proud_clap' },
      { id: 'call_friend', labelTr: 'Boyadığımız dostu da çağıralım', labelEn: 'Call our painted friend too', replyTr: 'Birlikte çekince sarmaşık hemen açıldı!', replyEn: 'Together we are even stronger!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'lost_blue_scarf',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Kayıp Mavi Atkı',
    titleEn: 'The Lost Blue Scarf',
    valueId: 'empati',
    valueTr: 'Empati',
    valueEn: 'Empathy',
    leafColor: '#68B5E8',
    sceneId: 'rainbow_village',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Boyadığın arkadaşın atkıyı aramaya eşlik ediyor!',
    heroIntroEn: 'Your painted friend is helping search for the scarf!',
    audioPrefix: 'tale_03_scarf',
    voiceDirection: 'şefkatli, dinleyen, sakin',
    pages: [
      {
        boboPose: 'thinking',
        age34Tr: 'Küçük kirpi üzgün. Mavi atkısı kaybolmuş!',
        age34En: 'Little hedgehog is sad. Where is the blue scarf?',
        age57Tr: 'Kasaba meydanında rüzgâr esince küçük kirpinin en sevdiği mavi atkısı uçup gitmiş.',
        age57En: 'A playful breeze carried away little hedgehog’s favorite blue scarf in the village square.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Umi kirpiye sarıldı: Birlikte bulacağız!',
        age34En: 'Umi hugs him: We will find it together!',
        age57Tr: 'Umi önce kirpinin üzüntüsünü dinledi, sonra elinden tuttu: Üzülme, her yere birlikte bakalım.',
        age57En: 'Umi listens with care and holds his paw: Do not worry, we will search together.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'İşte mavi atkı! Kirpi yeniden gülümsedi!',
        age34En: 'Here is the blue scarf! Hedgehog smiles again!',
        age57Tr: 'Mavi atkıyı bayrak ipinde sallanırken buldular! Kirpi sıcacık gülümsedi.',
        age57En: 'They spot the blue scarf dancing on the bunting! Hedgehog smiles a warm smile.',
      },
    ],
    hotspots: [
      { id: 'flags', xPct: 48, yPct: 54, trLabel: 'Renkli Bayraklar', enChunk: 'Blue scarf in the wind!', reactionTr: 'Bayrakların arasında yumuşacık mavi atkı sallanıyor!', boboPose: 'surprised' },
      { id: 'cottage', xPct: 16, yPct: 58, trLabel: 'Atölye Evi', enChunk: 'Knock knock on the door!', reactionTr: 'Pencereden sıcak bir gülümseme uzandı!', boboPose: 'idle_wave' },
      { id: 'rainbow_arc', xPct: 50, yPct: 24, trLabel: 'Gökkuşağı', enChunk: 'Look at the bright rainbow!', reactionTr: 'Gökkuşağı renkleriyle meydanı ısıttı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'hug_first', labelTr: 'Önce kirpiye sıcacık sarılalım', labelEn: 'Give a warm hug first', replyTr: 'Sarılmak üzüntüyü hemen küçülttü!', replyEn: 'A warm hug makes sad feelings smaller!', boboPose: 'gentle_help' },
      { id: 'lend_scarf', labelTr: 'Bulana kadar sarı fularımızı ödünç verelim', labelEn: 'Lend our warm scarf', replyTr: 'Ne düşünceli bir kalp! Kirpi hemen ısındı!', replyEn: 'How thoughtful! Hedgehog feels warm now!', boboPose: 'proud_clap' },
    ],
  },
  {
    id: 'two_little_bridges',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'İki Küçük Köprü',
    titleEn: 'Two Little Bridges',
    valueId: 'is_birligi',
    valueTr: 'İş Birliği',
    valueEn: 'Teamwork',
    leafColor: '#7FB685',
    sceneId: 'ocean_cove',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın araç da koyda yardıma hazır!',
    heroIntroEn: 'Your painted vehicle is ready to help in the cove!',
    audioPrefix: 'tale_04_bridges',
    voiceDirection: 'ritmik, enerjik, iş birliği coşkulu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Koyun karşı kıyısında minik fener bekliyor.',
        age34En: 'The little lighthouse waits across the cove.',
        age57Tr: 'Umi ve dostları karşı adadaki deniz fenerine boya kalemleri götürmek istedi ama dalgalar yüksekti.',
        age57En: 'Umi and friends want to bring crayons to the lighthouse island, but the waves are splashing.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Tek başımıza zor, ama birlikte kolay!',
        age34En: 'Hard alone, easy together!',
        age57Tr: 'Biri yelkeni tuttu, biri haritaya baktı, biri de kürekleri ritimle çekti: Bir, iki, üç!',
        age57En: 'One holds the sail, one reads the map, one rows in rhythm: One, two, three!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Başardık! Deniz feneri ışıl ışıl yandı!',
        age34En: 'We did it! The lighthouse shines bright!',
        age57Tr: 'El ele çalışınca adaya güvenle ulaştılar ve deniz feneri gökyüzüne altın ışık saçtı!',
        age57En: 'Working as a team, they reach the island safely and the lighthouse glows gold!',
      },
    ],
    hotspots: [
      { id: 'lighthouse', xPct: 87, yPct: 38, trLabel: 'Deniz Feneri', enChunk: 'Shine, little lighthouse!', reactionTr: 'Deniz feneri sarı ışığıyla göz kırptı!', boboPose: 'surprised' },
      { id: 'sea_star', xPct: 16, yPct: 90, trLabel: 'Deniz Yıldızı', enChunk: 'Hello, orange starfish!', reactionTr: 'Kumdaki deniz yıldızı neşeyle selam verdi!', boboPose: 'idle_wave' },
      { id: 'waves', xPct: 48, yPct: 72, trLabel: 'Mavi Dalgalar', enChunk: 'Splash, splash, blue water!', reactionTr: 'Mavi dalgalar şarkı gibi şırıldadı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'sail_team', labelTr: 'Yelkeni birlikte açalım', labelEn: 'Open the sail together', replyTr: 'Rüzgâr yelkenimizi doldurdu, uçuyoruz!', replyEn: 'The breeze fills our sail! Teamwork rocks!', boboPose: 'celebrate_dance' },
      { id: 'row_song', labelTr: 'Şarkı söyleyerek kürek çekelim', labelEn: 'Sing a rowing song', replyTr: 'Bir, iki, çek! Şarkıyla yol hemencecik bitti!', replyEn: 'Row, row, row together! That was fun!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'picnic_for_everyone',
    category: 'friendship',
    isBedtime: false,
    titleTr: 'Herkese Yeten Piknik',
    titleEn: 'A Picnic for Everyone',
    valueId: 'comertlik',
    valueTr: 'Cömertlik',
    valueEn: 'Generosity',
    leafColor: '#F59B56',
    sceneId: 'sunny_meadow',
    storyRole: 'hero',
    preferredWordEn: 'cat',
    heroIntroTr: 'Senin boyadığın dost da piknik sepetini getirdi!',
    heroIntroEn: 'Your painted friend brought a picnic basket too!',
    audioPrefix: 'tale_05_picnic',
    voiceDirection: 'neşeli, davetkâr, sıcak',
    pages: [
      {
        boboPose: 'idle_wave',
        age34Tr: 'Umi çayıra büyük bir piknik örtüsü serdi.',
        age34En: 'Umi spreads a big picnic blanket.',
        age57Tr: 'Umi rengârenk piknik örtüsünü serdi; sepetinde çıtır havuçlar, elmalar ve limonata vardı.',
        age57En: 'Umi lays out a colorful blanket with crunchy carrots, sweet apples, and cool lemonade.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Kuşlar, tavşan ve arkadaşlarımız geldi! Hoş geldiniz!',
        age34En: 'Birds and friends arrive! Welcome!',
        age57Tr: 'Her gelen arkadaş kendi küçük hediyesini ortaya koyunca sofra kocaman bir şölene dönüştü.',
        age57En: 'Every friend places a small treat in the middle until the blanket becomes a grand feast.',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Herkes doydu, herkes güldü! Ne güzel bir gün!',
        age34En: 'Everyone is happy! What a lovely day!',
        age57Tr: 'Gönülden paylaşınca küçük bir sepet bile bütün kasabaya yetermiş!',
        age57En: 'When we give from the heart, even one small basket is enough for everyone!',
      },
    ],
    hotspots: [
      { id: 'flowers', xPct: 84, yPct: 86, trLabel: 'Çayır Çiçekleri', enChunk: 'Pretty meadow flowers!', reactionTr: 'Papatyalar ve gelincikler mis gibi koktu!', boboPose: 'curious_peek' },
      { id: 'blanket', xPct: 46, yPct: 86, trLabel: 'Piknik Sofrası', enChunk: 'Come and join us!', reactionTr: 'Örtüde herkes için yumuşak bir yer açıldı!', boboPose: 'idle_wave' },
      { id: 'clouds', xPct: 18, yPct: 18, trLabel: 'Pamuk Bulut', enChunk: 'Fluffy white cloud!', reactionTr: 'Pamuk bulut gökyüzünde tavşana benzedi!', boboPose: 'surprised' },
    ],
    choices: [
      { id: 'bird_crumbs', labelTr: 'Kuşlar için de küçük meyve ayıralım', labelEn: 'Save fruit for the birds', replyTr: 'Cik cik! Kuşlar sevinçle şarkı söyledi!', replyEn: 'Tweet tweet! The birds sing thank you!', boboPose: 'proud_clap' },
      { id: 'thank_song', labelTr: 'Birlikte teşekkür alkışı yapalım', labelEn: 'Clap a thank-you rhythm', replyTr: 'Şak şak şak! Herkes birbirine teşekkür etti!', replyEn: 'Clap, clap! Thank you, friends!', boboPose: 'celebrate_dance' },
    ],
  },

  // ==================== 2. CESARET, SABIR & KEŞİF (5) ====================
  {
    id: 'rainbow_wall_studio',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Gökkuşağı Duvarı',
    titleEn: 'The Rainbow Wall',
    valueId: 'azim',
    valueTr: 'Sabır ve Azim',
    valueEn: 'Perseverance',
    leafColor: '#A68CE0',
    sceneId: 'rainbow_village',
    storyRole: 'hero',
    preferredWordEn: 'butterfly',
    heroIntroTr: 'Senin boyadığın eser duvar resmine ilham oldu!',
    heroIntroEn: 'Your painted art inspires the rainbow wall!',
    audioPrefix: 'tale_06_rainbow_wall',
    voiceDirection: 'cesaretlendirici, sıcak, gururlu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Umi büyük duvara gökkuşağı çizmek istedi.',
        age34En: 'Umi wants to paint a big rainbow.',
        age57Tr: 'Umi kasaba duvarına kocaman bir gökkuşağı boyamak istedi ama ilk çizgisi biraz yamuk oldu.',
        age57En: 'Umi wants to paint a giant rainbow on the village wall, but her first line turns wiggly.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Olsun! Denemek çok güzel! Bir daha çizelim!',
        age34En: 'That is okay! Let us try again!',
        age57Tr: 'Umi derin bir nefes aldı: Hata yapınca vazgeçmem, yamuk çizgiyi de kelebek yoluna çeviririm!',
        age57En: 'Umi takes a calm breath: Mistakes help us learn — I can turn a wiggly line into a butterfly path!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Yaşasın! Harika bir gökkuşağı oldu!',
        age34En: 'Hooray! What a wonderful rainbow!',
        age57Tr: 'Sabırla boyamaya devam edince bütün kasabanın hayran kaldığı bir gökkuşağı ortaya çıktı!',
        age57En: 'By keeping at it with patience, Umi creates a rainbow the whole village cheers for!',
      },
    ],
    hotspots: [
      { id: 'wall_canvas', xPct: 84, yPct: 60, trLabel: 'Resim Duvarı', enChunk: 'Paint a bright stripe!', reactionTr: 'Duvara sıcacık sarı ve mercan rengi eklendi!', boboPose: 'happy_jump' },
      { id: 'rainbow_sky', xPct: 50, yPct: 26, trLabel: 'Büyük Gökkuşağı', enChunk: 'Red, yellow, green, blue!', reactionTr: 'Tüm renkler sırayla parıldadı!', boboPose: 'proud_clap' },
      { id: 'studio_roof', xPct: 16, yPct: 48, trLabel: 'Atölye Çatısı', enChunk: 'Paint brushes are ready!', reactionTr: 'Fırçalar neşeyle dans etmeye başladı!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'keep_trying', labelTr: 'Gülümseyip tekrar deneyelim', labelEn: 'Smile and try again', replyTr: 'Her denemede fırçamız daha da ustalaşıyor!', replyEn: 'Every try makes us stronger artists!', boboPose: 'proud_clap' },
      { id: 'add_sparkles', labelTr: 'Üstüne altın yıldızlar ekleyelim', labelEn: 'Add golden sparkles', replyTr: 'Işıl ışıl yıldızlar resmi sihirli yaptı!', replyEn: 'Golden stars make the painting magical!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'tiny_seed_waits',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Bekleyen Minik Tohum',
    titleEn: 'The Patient Little Seed',
    valueId: 'sabir',
    valueTr: 'Sabır',
    valueEn: 'Patience',
    leafColor: '#7FB685',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'sunflower',
    heroIntroTr: 'Boyadığın doğa dostu bahçeyi izliyor!',
    heroIntroEn: 'Your painted nature friend watches the garden!',
    audioPrefix: 'tale_07_seed',
    voiceDirection: 'sakin, merhametli, doğa ritminde',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Umi toprağa minik bir tohum ekti. Su verdi.',
        age34En: 'Umi plants a tiny seed. Splash, splash!',
        age57Tr: 'Umi toprağa küçücük bir ayçiçeği tohumu ekti ve her sabah hemen açmasını bekledi.',
        age57En: 'Umi plants a tiny sunflower seed and checks every morning hoping it will bloom right away.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Henüz çıkmadı… Biraz daha sabır, minik tohum!',
        age34En: 'Not yet… Wait with patience, little seed!',
        age57Tr: 'Toprağın altında tohum köklerini uzatıyordu. Umi ona her gün su ve tatlı sözler verdi.',
        age57En: 'Under the soil, the seed was busy growing roots. Umi gave it water and kind words each day.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Bak! Kocaman sarı bir çiçek açtı!',
        age34En: 'Look! A big yellow flower bloomed!',
        age57Tr: 'Bir sabah güneşle birlikte upuzun, sapsarı bir ayçiçeği açtı: Sabırla büyüyen her şey çok güzeldir!',
        age57En: 'One sunny morning, a tall golden sunflower blooms: good things grow with patience!',
      },
    ],
    hotspots: [
      { id: 'sun_rays', xPct: 84, yPct: 19, trLabel: 'Güneş Işığı', enChunk: 'Warm sunshine helps it grow!', reactionTr: 'Sıcacık güneş ışınları toprağı okşadı!', boboPose: 'happy_jump' },
      { id: 'garden_soil', xPct: 48, yPct: 82, trLabel: 'Bahçe Toprağı', enChunk: 'Grow, little seed, grow!', reactionTr: 'Topraktan minicik yeşil bir filiz başını uzattı!', boboPose: 'surprised' },
      { id: 'tree_shade', xPct: 14, yPct: 44, trLabel: 'Yeşil Yapraklar', enChunk: 'Green leaves rustle softly!', reactionTr: 'Yapraklar rüzgârda alkış tutar gibi hışırdadı!', boboPose: 'proud_clap' },
    ],
    choices: [
      { id: 'water_gently', labelTr: 'Yavaşça su verip bekleyelim', labelEn: 'Water gently and wait', replyTr: 'Şırıl şırıl! Minik tohum çok mutlu oldu!', replyEn: 'Splash, splash! The little seed loves water!', boboPose: 'gentle_help' },
      { id: 'sing_grow', labelTr: 'Tohuma büyüme şarkısı söyleyelim', labelEn: 'Sing a growing song', replyTr: 'Tatlı sesini duyan filiz güneşle birlikte uzadı!', replyEn: 'The little sprout stretches toward the sun!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'brave_little_boat',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Cesur Küçük Yelkenli',
    titleEn: 'The Brave Little Sailboat',
    valueId: 'cesaret',
    valueTr: 'Cesaret',
    valueEn: 'Courage',
    leafColor: '#68B5E8',
    sceneId: 'ocean_cove',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın tekne deniz macerasına katılıyor!',
    heroIntroEn: 'Your painted boat joins the ocean adventure!',
    audioPrefix: 'tale_08_boat',
    voiceDirection: 'cesur, neşeli, güven dolu',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Küçük yelkenli ilk kez mavi denize açılıyor!',
        age34En: 'The little boat sails on the blue sea!',
        age57Tr: 'Küçük yelkenli kıyıdan ilk kez ayrılacağı için biraz heyecanlıydı; dalgalar gözüne büyük göründü.',
        age57En: 'The little sailboat feels butterflies before its first voyage; the waves look big at first.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Derin nefes al! Yapabilirsin küçük yelkenli!',
        age34En: 'Take a deep breath! You can do it!',
        age57Tr: 'Umi fener ışığını gösterdi: Korkmak çok normal, adım adım ilerleyince deniz dostumuz olur!',
        age57En: 'Umi points to the lighthouse: Feeling shy is okay — one gentle wave at a time!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Yelkenli süzüldü! Çok cesursun!',
        age34En: 'The boat glides smoothly! So brave!',
        age57Tr: 'Küçük yelkenli rüzgârla dans ederek koyu dolaştı ve gururla kıyıya selam verdi!',
        age57En: 'The little sailboat dances with the breeze across the cove and waves proudly!',
      },
    ],
    hotspots: [
      { id: 'cove_sun', xPct: 19, yPct: 21, trLabel: 'Parlak Güneş', enChunk: 'Bright sun over the sea!', reactionTr: 'Denizin üstünde altın pırıltılar dans etti!', boboPose: 'happy_jump' },
      { id: 'lighthouse_beam', xPct: 87, yPct: 30, trLabel: 'Fener Işığı', enChunk: 'Follow the gentle light!', reactionTr: 'Fener ışığı güvenli yolu gösterdi!', boboPose: 'proud_clap' },
      { id: 'sea_breeze', xPct: 52, yPct: 68, trLabel: 'Deniz Meltemi', enChunk: 'Whoosh goes the wind!', reactionTr: 'Yumuşacık meltem yelkeni şişirdi!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'deep_breath', labelTr: 'Önce birlikte derin bir nefes alalım', labelEn: 'Take a brave breath together', replyTr: 'Huuuh… Kalbimiz sakinleşti, artık hazırız!', replyEn: 'Breathe in, breathe out… Now we feel brave!', boboPose: 'gentle_help' },
      { id: 'wave_fish', labelTr: 'Denizdeki balıklara merhaba diyelim', labelEn: 'Wave hello to the fish', replyTr: 'Küçük balıklar teknemizin yanında neşeyle yüzdü!', replyEn: 'Little fish swim right beside our boat!', boboPose: 'happy_jump' },
    ],
  },
  {
    id: 'honest_acorn',
    category: 'courage',
    isBedtime: false,
    titleTr: 'Dürüst Palamut',
    titleEn: 'The Honest Acorn',
    valueId: 'durustluk',
    valueTr: 'Dürüstlük',
    valueEn: 'Honesty',
    leafColor: '#A8744F',
    sceneId: 'whispering_forest',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Senin boyadığın orman dostun da gerçeği alkışlıyor!',
    heroIntroEn: 'Your painted forest friend cheers for honesty!',
    audioPrefix: 'tale_09_acorn',
    voiceDirection: 'içten, sıcak, güven veren',
    pages: [
      {
        boboPose: 'surprised',
        age34Tr: 'Eyvah! Sincabın palamut sepeti devrildi!',
        age34En: 'Oops! The acorn basket tipped over!',
        age57Tr: 'Ormanda top oynarken Umi’nin topu yanlışlıkla sincabın özenle topladığı palamut sepetini devirdi.',
        age57En: 'While playing ball in the forest, Umi accidentally tips over the squirrel’s acorn basket.',
      },
      {
        boboPose: 'thinking',
        age34Tr: 'Doğruyu söyleyelim ve birlikte toplayalım!',
        age34En: 'Let us tell the truth and pick them up!',
        age57Tr: 'Umi saklanmak yerine sincabın yanına gitti: Özür dilerim, topum çarptı. Hepsini birlikte toplayalım!',
        age57En: 'Instead of hiding, Umi tells the truth: I am sorry, my ball bumped it. Let me help!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Doğruyu söylemek çok cesurca! Teşekkürler!',
        age34En: 'Telling the truth is so brave! Thank you!',
        age57Tr: 'Sincap gülümseyip Umi’ye sarıldı: Doğruyu söylediğin için sana daha da çok güveniyorum!',
        age57En: 'Squirrel smiles and hugs Umi: Telling the truth makes our friendship even stronger!',
      },
    ],
    hotspots: [
      { id: 'acorn_trail', xPct: 48, yPct: 84, trLabel: 'Palamut Patikası', enChunk: 'One, two, three acorns!', reactionTr: 'Yuvarlanan palamutlar sepete neşeyle zıpladı!', boboPose: 'happy_jump' },
      { id: 'big_oak', xPct: 12, yPct: 36, trLabel: 'Meşe Ağacı', enChunk: 'Tall oak tree!', reactionTr: 'Meşe ağacı yapraklarını gururla salladı!', boboPose: 'proud_clap' },
      { id: 'mushroom_door', xPct: 86, yPct: 68, trLabel: 'Sincabın Kapısı', enChunk: 'I am sorry, my friend!', reactionTr: 'Sincap gülümseyerek kapıyı açtı!', boboPose: 'gentle_help' },
    ],
    choices: [
      { id: 'say_sorry', labelTr: 'Doğruyu söyleyip hemen yardım edelim', labelEn: 'Tell the truth and help', replyTr: 'Dürüst olmak en büyük cesarettir! Harikasın!', replyEn: 'Being honest is the bravest choice!', boboPose: 'proud_clap' },
      { id: 'collect_fast', labelTr: 'En parlak palamutları birlikte bulalım', labelEn: 'Find the shiny acorns together', replyTr: 'Sepet eskisinden bile dolu oldu!', replyEn: 'The basket is even fuller than before!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'rocket_to_kindness_star',
    category: 'courage',
    isBedtime: false,
    titleTr: 'İyilik Yıldızına Yolculuk',
    titleEn: 'Rocket to the Kindness Star',
    valueId: 'merak',
    valueTr: 'Merak ve Keşif',
    valueEn: 'Curiosity',
    leafColor: '#F8C957',
    sceneId: 'cloud_observatory',
    storyRole: 'vehicle',
    preferredWordEn: 'rocket',
    heroIntroTr: 'Senin boyadığın roket bulutların üstüne uçmaya hazır!',
    heroIntroEn: 'Your painted rocket is ready to fly above the clouds!',
    audioPrefix: 'tale_10_rocket',
    voiceDirection: 'heyecanlı, hayal gücü yüksek, neşeli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Umi teleskoptan parlak bir yıldız gördü!',
        age34En: 'Umi sees a shiny star through the telescope!',
        age57Tr: 'Bulut gözlemevinde Umi gökyüzünde altın gibi parlayan İyilik Yıldızını keşfetti.',
        age57En: 'At the cloud observatory, Umi spots the glowing Kindness Star twinkling in the sky.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Üç, iki, bir… Havalanıyoruz! Vuuu!',
        age34En: 'Three, two, one… Blast off! Zoom!',
        age57Tr: 'Umi ve senin boyadığın uzay dostu bulutların arasından süzülerek yıldızlara merhaba dedi!',
        age57En: 'Umi and your painted space friend zoom softly through the clouds to wave at the stars!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Yıldız parladı! Merak etmek çok eğlenceli!',
        age34En: 'The star shines! Exploring is so much fun!',
        age57Tr: 'İyilik Yıldızı onlara bir sır fısıldadı: Ne zaman yeni bir şey merak etsen gökyüzünde yeni bir ışık yanar!',
        age57En: 'The Kindness Star whispers: Every curious question lights up a brand-new star!',
      },
    ],
    hotspots: [
      { id: 'telescope', xPct: 19, yPct: 70, trLabel: 'Sarı Teleskop', enChunk: 'Look through the telescope!', reactionTr: 'Teleskopta kıpır kıpır yıldızlar parladı!', boboPose: 'curious_peek' },
      { id: 'crescent', xPct: 72, yPct: 26, trLabel: 'Hilal Ay', enChunk: 'Hello, smiling moon!', reactionTr: 'Hilal ay yumuşacık göz kırptı!', boboPose: 'idle_wave' },
      { id: 'fluffy_cloud', xPct: 50, yPct: 78, trLabel: 'Yumuşak Bulut', enChunk: 'Soft fluffy clouds!', reactionTr: 'Bulutlar pamuk yastık gibi kabardı!', boboPose: 'happy_jump' },
    ],
    choices: [
      { id: 'count_stars', labelTr: 'Yıldızları İngilizce sayalım (1-2-3!)', labelEn: 'Count the stars together', replyTr: 'One, two, three, four, five! Parıl parıl yıldızlar!', replyEn: 'One, two, three, four, five shining stars!', boboPose: 'proud_clap' },
      { id: 'send_wave', labelTr: 'Dünyaya yukarıdan el sallayalım', labelEn: 'Wave hello to Earth', replyTr: 'Merhaba güzel dünyamız! Evimiz çok güzel görünüyor!', replyEn: 'Hello, beautiful Earth down below!', boboPose: 'idle_wave' },
    ],
  },

  // ==================== 3. DOĞA, SORUMLULUK & NEZAKET (5) ====================
  {
    id: 'thank_you_garden',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Teşekkür Bahçesi',
    titleEn: 'The Thank-You Garden',
    valueId: 'nezaket',
    valueTr: 'Nezaket ve Şükran',
    valueEn: 'Gratitude',
    leafColor: '#E77AA4',
    sceneId: 'sunny_meadow',
    storyRole: 'companion',
    preferredWordEn: 'bird',
    heroIntroTr: 'Boyadığın arkadaşın da teşekkür sözleriyle çiçek açtırıyor!',
    heroIntroEn: 'Your painted friend blooms flowers with kind words!',
    audioPrefix: 'tale_11_thankyou',
    voiceDirection: 'nazik, yumuşak, gülümseyen',
    pages: [
      {
        boboPose: 'idle_wave',
        age34Tr: 'Umi çiçeğe dedi ki: Teşekkür ederim!',
        age34En: 'Umi says: Thank you, little flower!',
        age57Tr: 'Bu sihirli bahçede ne zaman “Lütfen” ya da “Teşekkür ederim” desen yeni bir çiçek açarmış.',
        age57En: 'In this magic garden, whenever someone says “Please” or “Thank you”, a brand-new flower blooms.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Lütfen güneş, ısıt bizi! Teşekkürler!',
        age34En: 'Please shine, sun! Thank you!',
        age57Tr: 'Umi güneşe, yağmura, kuşlara ve arkadaşlarına tek tek teşekkür edince bahçe renk cümbüşüne döndü!',
        age57En: 'Umi thanks the sun, the rain, the birds, and her friends — and the whole meadow bursts with color!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Güzel sözler kalpleri çiçek gibi açar!',
        age34En: 'Kind words bloom like flowers!',
        age57Tr: 'Nazik sözler hem söyleyenin hem duyanın kalbini sıcacık yapar!',
        age57En: 'Polite and kind words make every heart feel warm and sunny!',
      },
    ],
    hotspots: [
      { id: 'pink_flower', xPct: 22, yPct: 88, trLabel: 'Pembe Çiçek', enChunk: 'Thank you so much!', reactionTr: 'Pembe çiçek yapraklarını neşeyle açtı!', boboPose: 'happy_jump' },
      { id: 'apple_bough', xPct: 14, yPct: 38, trLabel: 'Elma Dalı', enChunk: 'Please share an apple!', reactionTr: 'Ağaç nazikçe bir elma uzattı!', boboPose: 'gentle_help' },
      { id: 'warm_sun', xPct: 84, yPct: 20, trLabel: 'Güneş', enChunk: 'Thank you, sunny sky!', reactionTr: 'Güneş sıcacık ışınlarıyla gülümsedi!', boboPose: 'proud_clap' },
    ],
    choices: [
      { id: 'say_thanks', labelTr: 'Bahçeye yüksek sesle “Thank you!” diyelim', labelEn: 'Say Thank you to the garden', replyTr: 'Thank you! Bak, üç yeni çiçek birden açtı!', replyEn: 'Thank you! Look, three new flowers bloomed!', boboPose: 'celebrate_dance' },
      { id: 'give_flower', labelTr: 'Bir çiçeği sevdiğimiz birine hediye edelim', labelEn: 'Gift a flower to a friend', replyTr: 'Ne nazik bir hediye! Herkesin yüzü güldü!', replyEn: 'What a kind gift! Everyone is smiling!', boboPose: 'idle_wave' },
    ],
  },
  {
    id: 'tidy_treehouse',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Düzenli Ağaç Ev',
    titleEn: 'The Tidy Treehouse',
    valueId: 'sorumluluk',
    valueTr: 'Sorumluluk',
    valueEn: 'Responsibility',
    leafColor: '#F59B56',
    sceneId: 'rainbow_village',
    storyRole: 'companion',
    preferredWordEn: 'train',
    heroIntroTr: 'Boyadığın oyuncak dostun da yerini bulmaya hazır!',
    heroIntroEn: 'Your painted toy friend is ready to hop back to its shelf!',
    audioPrefix: 'tale_12_tidy',
    voiceDirection: 'ritmik, oyunlaştırıcı, destekleyici',
    pages: [
      {
        boboPose: 'surprised',
        age34Tr: 'Oyun bitti, boyalar ve bloklar her yerde!',
        age34En: 'Playtime is done! Toys are everywhere!',
        age57Tr: 'Umi harika oyunlar oynadı ama yerde boya kalemleri, kitaplar ve bloklar karışık duruyordu.',
        age57En: 'Umi had a blast playing, and now crayons, books, and blocks are scattered across the floor.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Toplama oyunu! Renkleri kutusuna koyalım!',
        age34En: 'Clean-up game! Put toys in the box!',
        age57Tr: 'Umi toplamayı eğlenceli bir oyuna çevirdi: Önce kırmızılar sepete, sonra kitaplar rafa!',
        age57En: 'Umi turns tidying into a game: red crayons in the cup, picture books back on the shelf!',
      },
      {
        boboPose: 'proud_clap',
        age34Tr: 'Tertemiz oldu! Yarın hemen bulabiliriz!',
        age34En: 'All tidy! Ready for tomorrow!',
        age57Tr: 'Oda pırıl pırıl olunca Umi kendini çok büyümüş ve gururlu hissetti!',
        age57En: 'With everything in its cozy spot, Umi feels proud and ready for tomorrow’s play!',
      },
    ],
    hotspots: [
      { id: 'art_house', xPct: 16, yPct: 58, trLabel: 'Boya Evi', enChunk: 'Crayons go in the cup!', reactionTr: 'Tüm pastel kalemler düzenli sıraya girdi!', boboPose: 'proud_clap' },
      { id: 'book_window', xPct: 84, yPct: 58, trLabel: 'Kitap Rafı', enChunk: 'Books go on the shelf!', reactionTr: 'Masal kitapları rafa yerleşti!', boboPose: 'happy_jump' },
      { id: 'square_floor', xPct: 50, yPct: 86, trLabel: 'Oyun Meydanı', enChunk: 'Nice and clean!', reactionTr: 'Zemin tertemiz parladı!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'color_sort', labelTr: 'Renklerine göre toplayalım', labelEn: 'Sort by color', replyTr: 'Maviler maviye, sarılar sarıya! Süper hızlı bitti!', replyEn: 'Blue with blue, yellow with yellow! So fast!', boboPose: 'happy_jump' },
      { id: 'tidy_dance', labelTr: 'Dans ederek toplayalım', labelEn: 'Do a tidy-up dance', replyTr: 'Bir sağa, bir sola, oyuncaklar kutuya!', replyEn: 'Step left, step right, toys tucked in tight!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'water_drop_journey',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Minik Su Damlasının Yolculuğu',
    titleEn: 'The Little Water Drop',
    valueId: 'doga_sevgisi',
    valueTr: 'Doğa Sevgisi',
    valueEn: 'Loving Nature',
    leafColor: '#68B5E8',
    sceneId: 'ocean_cove',
    storyRole: 'companion',
    preferredWordEn: 'turtle',
    heroIntroTr: 'Boyadığın su dostun da damlayla yüzüyor!',
    heroIntroEn: 'Your painted water friend swims with the drop!',
    audioPrefix: 'tale_13_water',
    voiceDirection: 'akıcı, meraklı, serin ve ferah',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Pıt pıt! Minik su damlası buluttan düştü!',
        age34En: 'Drip, drop! A little water drop falls!',
        age57Tr: 'Minik mavi bir su damlası pamuk buluttan zıplayıp çiçeklere su verdi, sonra dereyle denize aktı.',
        age57En: 'A tiny blue water drop leaps from a fluffy cloud to water the flowers and dance to the sea.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Su çok değerli! Musluğu kapatalım!',
        age34En: 'Water is precious! Save every drop!',
        age57Tr: 'Umi su damlasına söz verdi: Ellerimizi yıkarken musluğu boşa akıtmayacağız, doğayı koruyacağız!',
        age57En: 'Umi makes a promise: We will turn off the tap and protect every precious drop of water!',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Su damlası güneşte parladı! Teşekkürler!',
        age34En: 'The water drop sparkles! Thank you!',
        age57Tr: 'Denizdeki tüm canlılar ve kıyıdaki çiçekler Umi’ye sevgiyle el salladı!',
        age57En: 'All the sea creatures and flowers along the shore wave warmly to Umi!',
      },
    ],
    hotspots: [
      { id: 'blue_sea', xPct: 48, yPct: 72, trLabel: 'Mavi Deniz', enChunk: 'Clean blue ocean!', reactionTr: 'Tertemiz deniz ışıl ışıl dalgalandı!', boboPose: 'happy_jump' },
      { id: 'starfish', xPct: 16, yPct: 88, trLabel: 'Kıyıdaki Yıldız', enChunk: 'Happy sea friend!', reactionTr: 'Deniz yıldızı sevinçle zıpladı!', boboPose: 'proud_clap' },
      { id: 'warm_sky', xPct: 19, yPct: 21, trLabel: 'Güneş', enChunk: 'Up to the clouds again!', reactionTr: 'Minik damla buhar olup bulutlara gülümsedi!', boboPose: 'surprised' },
    ],
    choices: [
      { id: 'save_water', labelTr: 'Su koruyucusu rozeti takalım', labelEn: 'Become a water protector', replyTr: 'Harika! Sen artık doğanın su koruyucususun!', replyEn: 'Hooray! You are a nature water protector!', boboPose: 'proud_clap' },
      { id: 'water_flower', labelTr: 'Kıyıdaki çiçeğe su damlası götürelim', labelEn: 'Bring a drop to a flower', replyTr: 'Çiçek hemen canlandı ve mis gibi koktu!', replyEn: 'The flower perks right up!', boboPose: 'gentle_help' },
    ],
  },
  {
    id: 'butterfly_colors',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Kelebeğin Yeni Renkleri',
    titleEn: 'The Butterfly’s Own Colors',
    valueId: 'saygi',
    valueTr: 'Farklılıklara Saygı',
    valueEn: 'Respecting Differences',
    leafColor: '#E77AA4',
    sceneId: 'whispering_forest',
    storyRole: 'hero',
    preferredWordEn: 'butterfly',
    heroIntroTr: 'Senin boyadığın kelebek kendi eşsiz renkleriyle süzülüyor!',
    heroIntroEn: 'Your painted butterfly flutters with its own unique colors!',
    audioPrefix: 'tale_14_butterfly',
    voiceDirection: 'hayran, kapsayıcı, renkli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Ormanda her kelebeğin rengi farklı! Ne güzel!',
        age34En: 'Every butterfly has different colors! So pretty!',
        age57Tr: 'Minik kelebek kendi kanatlarının diğerlerinden farklı desenli olduğunu görünce biraz çekindi.',
        age57En: 'A little butterfly feels shy because her wings have different patterns from the others.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Senin renklerin çok özel! Hepimiz eşsiziz!',
        age34En: 'Your colors are special! We are all unique!',
        age57Tr: 'Umi hayranlıkla baktı: Bütün çiçekler aynı renk olsaydı bahçe bu kadar güzel olur muydu?',
        age57En: 'Umi smiles warmly: Would a garden be as lovely if every flower were the exact same color?',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'Farklı renkler bir arada dans ediyor!',
        age34En: 'Different colors dance together!',
        age57Tr: 'Minik kelebek kanatlarını gururla açtı ve tüm arkadaşlarıyla gökyüzünde renkli bir dans yaptı!',
        age57En: 'The butterfly opens her wings proudly and dances in the sky with all her friends!',
      },
    ],
    hotspots: [
      { id: 'lantern_glow', xPct: 22, yPct: 48, trLabel: 'Sihirli Fener', enChunk: 'Shine in your own way!', reactionTr: 'Fener gökkuşağı ışıltıları saçtı!', boboPose: 'surprised' },
      { id: 'forest_mushrooms', xPct: 86, yPct: 58, trLabel: 'Benekli Mantar', enChunk: 'Dots and stripes are fun!', reactionTr: 'Benekli mantar neşeyle sallandı!', boboPose: 'happy_jump' },
      { id: 'clearing_path', xPct: 50, yPct: 82, trLabel: 'Orman Patikası', enChunk: 'Dance together!', reactionTr: 'Renkli yapraklar havada süzüldü!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'compliment', labelTr: 'Kelebeğe “Kanatların harika!” diyelim', labelEn: 'Say Your wings are wonderful', replyTr: 'Kelebek mutlulukla süzüldü: Teşekkür ederim!', replyEn: 'The butterfly flutters happily: Thank you!', boboPose: 'proud_clap' },
      { id: 'wing_dance', labelTr: 'Kollarımızı kanat yapıp uçalım', labelEn: 'Flap our wings and dance', replyTr: 'Pır pır pır! Bütün orman birlikte uçuyor!', replyEn: 'Flutter, flutter! Everyone dances together!', boboPose: 'celebrate_dance' },
    ],
  },
  {
    id: 'gentle_fox_melody',
    category: 'nature',
    isBedtime: false,
    titleTr: 'Nazik Tilkinin Melodisi',
    titleEn: 'Gentle Fox’s Melody',
    valueId: 'sevgi',
    valueTr: 'Sevgi ve Şefkat',
    valueEn: 'Kindness & Warmth',
    leafColor: '#F07468',
    sceneId: 'whispering_forest',
    storyRole: 'companion',
    preferredWordEn: 'fox',
    heroIntroTr: 'Boyadığın arkadaşın da orman konserine katıldı!',
    heroIntroEn: 'Your painted friend joins the forest concert!',
    audioPrefix: 'tale_15_fox_melody',
    voiceDirection: 'melodik, neşeli, şefkatli',
    pages: [
      {
        boboPose: 'curious_peek',
        age34Tr: 'Dinle! Ormandan tatlı bir müzik geliyor!',
        age34En: 'Listen! Sweet music in the forest!',
        age57Tr: 'Nazik tilki yapraklardan küçük bir flüt yaptı ama tek başına çalarken sesi biraz cılız kaldı.',
        age57En: 'Gentle Fox crafts a leaf flute, but playing all alone sounds a little quiet.',
      },
      {
        boboPose: 'happy_jump',
        age34Tr: 'Umi alkış tuttu, kuşlar şarkı söyledi!',
        age34En: 'Umi claps and birds sing along!',
        age57Tr: 'Umi ritim tuttu, rüzgâr yaprakları hışırdattı ve orman dostları melodiyi birlikte tamamladı!',
        age57En: 'Umi claps a gentle beat, the wind sways the leaves, and friends join the melody!',
      },
      {
        boboPose: 'celebrate_dance',
        age34Tr: 'La la la! Birlikte müzik yapmak harika!',
        age34En: 'La la la! Making music together is fun!',
        age57Tr: 'Sevgiyle çalınan melodi bütün ormanda neşe ve huzur dalgası yaydı!',
        age57En: 'Music played with love fills the whole forest with warmth and joy!',
      },
    ],
    hotspots: [
      { id: 'oak_canopy', xPct: 16, yPct: 28, trLabel: 'Şarkı Söyleyen Dallar', enChunk: 'Swish, swish, gentle rhythm!', reactionTr: 'Dallar tatlı bir ritimle sallandı!', boboPose: 'happy_jump' },
      { id: 'lantern_bell', xPct: 22, yPct: 49, trLabel: 'Işıklı Fener', enChunk: 'Ding, ding, music light!', reactionTr: 'Fener müzikle birlikte ışıltı saçtı!', boboPose: 'surprised' },
      { id: 'little_shroom', xPct: 76, yPct: 86, trLabel: 'Mantar Davul', enChunk: 'Tap, tap, soft drum!', reactionTr: 'Tıp tıp tıp! Minik mantar yumuşak bir davul oldu!', boboPose: 'celebrate_dance' },
    ],
    choices: [
      { id: 'clap_beat', labelTr: 'Yavaş ve mutlu alkış tutalım', labelEn: 'Clap a happy beat', replyTr: 'Şak şak, tıp tıp! Harika bir orkestra olduk!', replyEn: 'Clap, clap! What a wonderful forest band!', boboPose: 'proud_clap' },
      { id: 'hum_tune', labelTr: 'Yumuşacık mırıldanalım (La la la)', labelEn: 'Hum a gentle tune', replyTr: 'Mmm la la la… Bütün orman gülümsedi!', replyEn: 'La la la… The whole forest is smiling!', boboPose: 'gentle_help' },
    ],
  },

  // ==================== 4. 5 SAKİN UYKU MASALI (isBedtime: true) ====================
  {
    id: 'goodnight_moon_blanket',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'İyi Geceler Ay ve Yıldızlar',
    titleEn: 'Good Night, Moon and Stars',
    valueId: 'huzur',
    valueTr: 'Huzur',
    valueEn: 'Peacefulness',
    leafColor: '#A68CE0',
    sceneId: 'starlight_bedroom',
    storyRole: 'companion',
    preferredWordEn: 'cat',
    heroIntroTr: 'Senin boyadığın dostun da yanında mışıl mışıl esniyor…',
    heroIntroEn: 'Your painted friend yawns softly right beside you…',
    audioPrefix: 'tale_16_goodnight_moon',
    voiceDirection: 'fısıltılı, çok yavaş, sakin ninni tonu',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Oyun güneşi uyudu. Gökte ay dede çıktı…',
        age34En: 'The sun went to sleep. Hello, quiet moon…',
        age57Tr: 'Günün bütün renkleri dinlenmeye çekildi. Pencereden gümüş ay ışığı odaya yumuşacık doldu.',
        age57En: 'All the colors of the day are resting now. Soft silver moonlight fills the quiet room.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'İyi geceler oyuncaklar… İyi geceler yıldızlar…',
        age34En: 'Good night, toys… Good night, stars…',
        age57Tr: 'Umi yumuşacık yorganını örttü, derin ve sakin bir nefes aldı. Her şey güvende ve huzurlu.',
        age57En: 'Umi pulls up her cozy blanket and takes a slow, calm breath. Everything is safe and peaceful.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'İyi geceler Umi… Tatlı rüyalar…',
        age34En: 'Good night, Umi… Sweet dreams…',
        age57Tr: 'Yıldızlar ninni söylerken Umi gözlerini kapattı. Yarın yeni renklerle uyanacağız…',
        age57En: 'While the stars hum a lullaby, Umi closes her eyes. See you tomorrow with fresh colors…',
      },
    ],
    hotspots: [
      { id: 'moon_win', xPct: 50, yPct: 32, trLabel: 'Ay Dede', enChunk: 'Good night, gentle moon…', reactionTr: 'Ay dede yumuşacık göz kırptı…', boboPose: 'sleepy_yawn' },
      { id: 'warm_lamp', xPct: 17, yPct: 56, trLabel: 'Gece Lambası', enChunk: 'Soft warm light…', reactionTr: 'Gece lambası usulca kısıldı…', boboPose: 'sleepy_yawn' },
      { id: 'star_rug', xPct: 52, yPct: 88, trLabel: 'Yıldızlı Halı', enChunk: 'Cozy and quiet…', reactionTr: 'Oda sıcacık ve çok sakin…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'tuck_bobo', labelTr: 'Umi’nin yorganını örtelim', labelEn: 'Tuck Umi under the blanket', replyTr: 'Mmm sıcacık oldu… İyi geceler arkadaşım…', replyEn: 'So warm and cozy… Good night, friend…', boboPose: 'sleeping_blanket' },
      { id: 'whisper_stars', labelTr: 'Yıldızlara fısıltıyla iyi geceler diyelim', labelEn: 'Whisper good night to stars', replyTr: 'İyi geceler yıldızlar… Tatlı rüyalar…', replyEn: 'Good night, little stars… Sweet dreams…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'sleepy_cloud_train',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Uykulu Bulut Treni',
    titleEn: 'The Sleepy Cloud Train',
    valueId: 'guven',
    valueTr: 'Güven',
    valueEn: 'Feeling Safe',
    leafColor: '#68B5E8',
    sceneId: 'cloud_observatory',
    storyRole: 'vehicle',
    preferredWordEn: 'train',
    heroIntroTr: 'Senin boyadığın tren pamuk bulutlarda sessizce süzülüyor…',
    heroIntroEn: 'Your painted train glides softly on fluffy clouds…',
    audioPrefix: 'tale_17_cloud_train',
    voiceDirection: 'yavaş, ritmik, fısıltılı çuf-çuf',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Şşş… Pamuk bulut treni yavaşça geliyor…',
        age34En: 'Shhh… The sleepy cloud train is coming…',
        age57Tr: 'Akşam olunca yumuşacık bulut treni gökyüzünden süzülür, yorulan bütün oyuncakları rüya diyarına taşır.',
        age57En: 'At bedtime, the fluffy cloud train glides quietly across the sky to carry sleepy friends to dreamland.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Çuf… çuf… Çok yavaş, çok sakin…',
        age34En: 'Choo… choo… Slow and calm…',
        age57Tr: 'Umi yumuşak koltuğuna yerleşti, pencereden parlayan yıldızları izleyerek yavaşça esnedi.',
        age57En: 'Umi curls up in a soft seat and yawns slowly while watching the quiet stars drift by.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Rüya istasyonuna geldik… İyi uykular…',
        age34En: 'Dream station is here… Sleep tight…',
        age57Tr: 'Bulut treni yumuşacık durdu. Herkes sıcacık yatağında güvenle uykuya daldı…',
        age57En: 'The cloud train comes to a soft stop. Everyone drifts safely into sweet dreams…',
      },
    ],
    hotspots: [
      { id: 'sleepy_moon', xPct: 72, yPct: 26, trLabel: 'Uyuyan Ay', enChunk: 'Sleepy moon smiles softly…', reactionTr: 'Ay ışığı bulutlara ninni fısıldadı…', boboPose: 'sleepy_yawn' },
      { id: 'pillow_cloud', xPct: 48, yPct: 78, trLabel: 'Yastık Bulut', enChunk: 'Soft like a pillow…', reactionTr: 'Bulut yastık gibi yumuşacık kabardı…', boboPose: 'sleeping_blanket' },
      { id: 'star_scope', xPct: 19, yPct: 70, trLabel: 'Gece Teleskobu', enChunk: 'One quiet star…', reactionTr: 'Bir yıldız daha usulca parladı…', boboPose: 'sleepy_yawn' },
    ],
    choices: [
      { id: 'slow_breath', labelTr: 'Tren gibi yavaşça nefes verelim', labelEn: 'Breathe out softly like the train', replyTr: 'Şşşş… Çok sakin ve huzurlu…', replyEn: 'Shhhh… So calm and sleepy…', boboPose: 'sleeping_blanket' },
      { id: 'wave_clouds', labelTr: 'Bulutlara iyi geceler diyelim', labelEn: 'Say good night to the clouds', replyTr: 'İyi geceler pamuk bulutlar…', replyEn: 'Good night, fluffy clouds…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'whispering_owl_lullaby',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Fısıldayan Baykuşun Ninnisi',
    titleEn: 'Whispering Owl’s Lullaby',
    valueId: 'sukunet',
    valueTr: 'Sükûnet',
    valueEn: 'Calmness',
    leafColor: '#A68CE0',
    sceneId: 'starlight_bedroom',
    storyRole: 'companion',
    preferredWordEn: 'bird',
    heroIntroTr: 'Senin boyadığın kuş dostun da pencereden ninni dinliyor…',
    heroIntroEn: 'Your painted bird friend listens to the lullaby…',
    audioPrefix: 'tale_18_owl_lullaby',
    voiceDirection: 'yumuşak, fısıltı, çok sakin',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Huuu… Pencerenin dışında nazik bir baykuş var.',
        age34En: 'Hooo… A gentle owl sits outside the window.',
        age57Tr: 'Gece olunca pencerenin önündeki dala tüneyen küçük baykuş en yumuşak ninnisini mırıldanır.',
        age57En: 'When night falls, a gentle little owl perches outside the window and hums the softest lullaby.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Göz kapakları ağırlaşıyor… Çok sakin…',
        age34En: 'Eyes getting sleepy… So calm…',
        age57Tr: 'Umi baykuşun sakin sesini dinledikçe omuzları gevşedi, kalbi ninni ritminde yavaşladı.',
        age57En: 'As Umi listens to the calm voice, her shoulders relax and her breath grows slow and gentle.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Teşekkürler küçük baykuş… İyi geceler…',
        age34En: 'Thank you, little owl… Good night…',
        age57Tr: 'Baykuş kanatlarını indirip gülümsedi: İyi uykular minik kâşif, rüyaların yıldızlarla dolsun…',
        age57En: 'The owl folds her wings and smiles: Sleep well, little explorer, may your dreams be starry…',
      },
    ],
    hotspots: [
      { id: 'window_stars', xPct: 48, yPct: 34, trLabel: 'Pencere Yıldızları', enChunk: 'Twinkle, twinkle, softly…', reactionTr: 'Yıldızlar usulca pırıldadı…', boboPose: 'sleepy_yawn' },
      { id: 'night_lamp', xPct: 17, yPct: 58, trLabel: 'Uyku Lambası', enChunk: 'Dim the warm lamp…', reactionTr: 'Lamba sıcacık bir uyku ışığına döndü…', boboPose: 'sleeping_blanket' },
      { id: 'floating_star', xPct: 80, yPct: 28, trLabel: 'Ninni Yıldızı', enChunk: 'Hush, little friend…', reactionTr: 'Yumuşacık bir ninni melodisi yayıldı…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'hum_lullaby', labelTr: 'Baykuşla fısıltı ninnisi mırıldanalım', labelEn: 'Hum the soft lullaby', replyTr: 'Huuu… mmm… Gözlerimiz yavaşça kapanıyor…', replyEn: 'Hooo… mmm… Time for cozy sleep…', boboPose: 'sleeping_blanket' },
      { id: 'thank_day', labelTr: 'Güzel gün için teşekkür edelim', labelEn: 'Thank today for happy play', replyTr: 'Bugün çok güzel oynadık… Şimdi uyku vakti…', replyEn: 'Thank you for a happy day… Now time to rest…', boboPose: 'sleepy_yawn' },
    ],
  },
  {
    id: 'little_star_finds_bed',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Yatağını Bulan Minik Yıldız',
    titleEn: 'The Little Star Finds Its Bed',
    valueId: 'sefkat',
    valueTr: 'Şefkat',
    valueEn: 'Tenderness',
    leafColor: '#F8C957',
    sceneId: 'cloud_observatory',
    storyRole: 'hero',
    preferredWordEn: 'hot_air_balloon',
    heroIntroTr: 'Boyadığın gökyüzü dostu minik yıldıza eşlik ediyor…',
    heroIntroEn: 'Your painted sky friend walks the little star home…',
    audioPrefix: 'tale_19_little_star',
    voiceDirection: 'şefkatli, yavaş, yatıştırıcı',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Minik yıldız esnedi. Bulut yatağını arıyor…',
        age34En: 'Little star yawns. Time for its cloud bed…',
        age57Tr: 'Bütün akşam gökyüzünde ışıldayan minik yıldız çok yorulmuş, yumuşak bulut yatağını arıyormuş.',
        age57En: 'After twinkling all evening, a tiny star feels sleepy and looks for its soft cloud bed.',
      },
      {
        boboPose: 'gentle_help',
        age34Tr: 'Umi ona en yumuşak bulutu gösterdi.',
        age34En: 'Umi shows the softest cloud.',
        age57Tr: 'Umi elinden tutup onu en pofuduk bulutun üstüne yatırdı ve üstünü yıldız ışığıyla örttü.',
        age57En: 'Umi gently guides it to the fluffiest cloud and tucks it in with a blanket of starlight.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Minik yıldız uyudu. Şimdi bizim uyku vaktimiz…',
        age34En: 'Little star is asleep. Good night…',
        age57Tr: 'Minik yıldız huzurla uyuyunca bütün gökyüzü tatlı bir sessizliğe büründü…',
        age57En: 'As the little star drifts off peacefully, the whole night sky grows calm and still…',
      },
    ],
    hotspots: [
      { id: 'moon_friend', xPct: 72, yPct: 26, trLabel: 'Ay Işığı', enChunk: 'Soft moonlight blanket…', reactionTr: 'Ay ışığı yumuşak bir örtü oldu…', boboPose: 'sleepy_yawn' },
      { id: 'cloud_bed', xPct: 52, yPct: 80, trLabel: 'Pofuduk Bulut', enChunk: 'Warm cloud bed…', reactionTr: 'Bulut yatağı pofuduk pofuduk kabardı…', boboPose: 'sleeping_blanket' },
      { id: 'sky_stars', xPct: 45, yPct: 18, trLabel: 'Yıldız Ailesi', enChunk: 'Sleep tight, little star…', reactionTr: 'Yıldızlar sevgiyle göz kırptı…', boboPose: 'sleepy_yawn' },
    ],
    choices: [
      { id: 'soft_blanket', labelTr: 'Minik yıldıza bulut yorganı örtelim', labelEn: 'Cover with a cloud blanket', replyTr: 'Yumuşacık… Minik yıldız hemen uyudu…', replyEn: 'So soft… The little star is fast asleep…', boboPose: 'sleeping_blanket' },
      { id: 'calm_wish', labelTr: 'Tatlı rüyalar dileyelim', labelEn: 'Wish sweet dreams', replyTr: 'Tatlı rüyalar minik yıldız, tatlı rüyalar sana…', replyEn: 'Sweet dreams, little star, sweet dreams to you…', boboPose: 'sleeping_blanket' },
    ],
  },
  {
    id: 'dream_lantern_pond',
    category: 'bedtime',
    isBedtime: true,
    titleTr: 'Rüya Feneri Göleti',
    titleEn: 'The Dream Lantern Pond',
    valueId: 'dinginlik',
    valueTr: 'Dinginlik',
    valueEn: 'Serenity',
    leafColor: '#7FB685',
    sceneId: 'starlight_bedroom',
    storyRole: 'vehicle',
    preferredWordEn: 'boat',
    heroIntroTr: 'Senin boyadığın küçük tekne rüya ışığıyla süzülüyor…',
    heroIntroEn: 'Your painted little boat floats gently with dreamlight…',
    audioPrefix: 'tale_20_dream_pond',
    voiceDirection: 'dingin, su gibi akıcı, fısıltılı',
    pages: [
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Sakin gölette minik sarı fenerler yüzüyor…',
        age34En: 'Tiny warm lanterns float on the calm water…',
        age57Tr: 'Gece masalında her güzel anı küçük bir kâğıt fenere dönüşür ve durgun gölette yavaşça süzülür.',
        age57En: 'In the bedtime tale, every happy memory turns into a tiny paper lantern drifting on still water.',
      },
      {
        boboPose: 'sleepy_yawn',
        age34Tr: 'Bir fener senin boyadığın resim için parlıyor…',
        age34En: 'One warm lantern shines for your painting…',
        age57Tr: 'Umi bugün boyadığın renkleri fenerin içine koydu; yumuşak altın ışık yavaşça salındı.',
        age57En: 'Umi places the colors you painted today inside a lantern, glowing soft and gold.',
      },
      {
        boboPose: 'sleeping_blanket',
        age34Tr: 'Gölet çok sakin… İyi geceler, tatlı uykular…',
        age34En: 'All is still… Good night, sweet dreams…',
        age57Tr: 'Altın ışıklar yavaşça süzülürken Umi derin bir uykuya daldı. Yarın yeniden oynayacağız…',
        age57En: 'As the golden lights drift gently away, Umi falls fast asleep. See you tomorrow…',
      },
    ],
    hotspots: [
      { id: 'lantern_glow', xPct: 17, yPct: 56, trLabel: 'Rüya Feneri', enChunk: 'Soft golden dreamlight…', reactionTr: 'Altın fener huzurla salındı…', boboPose: 'sleepy_yawn' },
      { id: 'moon_beam', xPct: 50, yPct: 32, trLabel: 'Gümüş Ay', enChunk: 'Quiet silver moon…', reactionTr: 'Ay ışığı odayı ninni gibi sardı…', boboPose: 'sleeping_blanket' },
      { id: 'star_spark', xPct: 80, yPct: 26, trLabel: 'Gece Yıldızı', enChunk: 'Sweet dreams tonight…', reactionTr: 'Yıldız tatlı rüyalar fısıldadı…', boboPose: 'sleeping_blanket' },
    ],
    choices: [
      { id: 'float_lantern', labelTr: 'Bugünün güzel anısını fenere koyalım', labelEn: 'Place today’s joy in the lantern', replyTr: 'Fener sıcacık parladı ve huzurla süzüldü…', replyEn: 'The lantern glows warm and floats gently…', boboPose: 'sleeping_blanket' },
      { id: 'close_eyes', labelTr: 'Umi ile gözlerimizi dinlendirelim', labelEn: 'Rest our eyes with Umi', replyTr: 'İyi geceler canım arkadaşım… Mışıl mışıl uyu…', replyEn: 'Good night, dear friend… Sleep peacefully…', boboPose: 'sleeping_blanket' },
    ],
  },
]);

/**
 * Stüdyo masalları (src/assets-pack/studio-drops/<drop>/*.json → studio-manifest.js): çalışma anında eklenir.
 * Sayfa sayısı serbesttir (3–6); sayfa kendi sahnesini (sceneId), sıcak nokta kendi sahnesini seçebilir.
 */
const DROP_TALES = [];
const REQ = ['id', 'titleTr', 'titleEn', 'valueId', 'valueTr', 'valueEn', 'sceneId', 'pages'];
function validateTale(t) {
  const err = [];
  if (!t || typeof t !== 'object') return ['masal nesnesi değil'];
  REQ.forEach((k) => { if (t[k] == null || t[k] === '') err.push(`eksik alan: ${k}`); });
  if (t.id && !/^[a-z0-9_]+$/.test(t.id)) err.push('id yalnız küçük harf, rakam ve _');
  if (Array.isArray(t.pages)) {
    if (t.pages.length < 3 || t.pages.length > 6) err.push('3–6 sayfa olmalı');
    t.pages.forEach((pg, i) => ['age34Tr', 'age34En', 'age57Tr', 'age57En'].forEach((k) => { if (!pg || !pg[k]) err.push(`sayfa ${i + 1}: ${k} eksik`); }));
  } else if (t.pages != null) err.push('pages dizi olmalı');
  (t.hotspots || []).forEach((h, i) => { if (!h.id || !(h.xPct >= 0 && h.xPct <= 100) || !(h.yPct >= 0 && h.yPct <= 100) || !h.enChunk) err.push(`sıcak nokta ${i + 1} eksik/yanlış`); });
  if ((t.choices || []).length && (t.choices.length !== 2 || t.choices.some((c) => !c.id || !c.labelTr || !c.replyEn))) err.push('2 tam seçenek olmalı');
  return err;
}
function registerTales(list) {
  const added = [];
  (list || []).forEach((t) => {
    if (validateTale(t).length) return;
    if (PLAYABLE_TALES_20.some((x) => x.id === t.id) || DROP_TALES.some((x) => x.id === t.id)) return;
    DROP_TALES.push(Object.freeze({ category: 'courage', isBedtime: false, storyRole: 'hero', hotspots: [], choices: [], ...t }));
    added.push(t.id);
  });
  return added;
}
function allTales() {
  return [...PLAYABLE_TALES_20, ...DROP_TALES];
}
function getTaleById(id) {
  return PLAYABLE_TALES_20.find((t) => t.id === id) || DROP_TALES.find((t) => t.id === id) || PLAYABLE_TALES_20[0];
}

if (typeof window !== 'undefined') {
  window.BDS_PLAYABLE_TALES = {
    TALE_CATEGORIES,
    PLAYABLE_TALES_20,
    DROP_TALES,
    getTaleById,
    registerTales,
    validateTale,
    allTales,
  };
}

})();

// ---- paket-3-etkilesimli-masallar/story-scenes.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 3: 6 Resimli Kitap Masal Sahnesi (SVG)
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/story-scenes.js
 *
 * - Tüm sahneler tek oran: viewBox="0 0 800 450"
 * - Sıcak resimli kitap estetiği (#3D322C yumuşak konturlar, pastel/suluboya gradient'ler)
 * - Her sahnede:
 *     <g data-story-hero-slot transform="translate(x, y)">  -> Paket 2 paintedCreations enjeksiyonu
 *     <g data-story-bobo-slot transform="translate(x, y)">  -> Paket 1 Umi karakter katmanı
 */

const STORY_SCENE_VIEWBOX = Object.freeze({ width: 800, height: 450 });

const STORY_SCENES = Object.freeze({
  sunny_meadow: {
    id: 'sunny_meadow',
    trName: 'Güneşli Çayır ve Piknik Tepesi',
    enName: 'Sunny Meadow & Picnic Hill',
    isBedtime: false,
    heroSlot: { x: 545, y: 278, size: 150 },
    boboSlot: { x: 252, y: 292, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#9BD4F7"/>
          <stop offset="55%" stop-color="#DDF2FF"/>
          <stop offset="100%" stop-color="#FFF7DC"/>
        </linearGradient>
        <radialGradient id="${uid}_sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF6B8"/>
          <stop offset="65%" stop-color="#F8C957"/>
          <stop offset="100%" stop-color="#F8C957" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}_hill1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6CFA2"/>
          <stop offset="100%" stop-color="#7FB685"/>
        </linearGradient>
        <linearGradient id="${uid}_hill2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8EC48B"/>
          <stop offset="100%" stop-color="#619B6A"/>
        </linearGradient>
        <linearGradient id="${uid}_path" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBE9C6"/>
          <stop offset="100%" stop-color="#EBD1A3"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Sun -->
      <circle cx="678" cy="86" r="66" fill="url(#${uid}_sun)"/>
      <circle cx="678" cy="86" r="34" fill="#FFE066" stroke="#3D322C" stroke-width="2.5" stroke-opacity="0.35"/>
      <!-- Soft storybook clouds -->
      <path d="M92 98 C82 98 76 86 84 78 C88 64 108 58 122 68 C134 54 160 58 166 76 C180 78 184 96 170 98 Z" fill="#FFFDF8" opacity="0.92"/>
      <path d="M402 74 C394 74 390 64 396 58 C402 46 420 44 430 52 C442 44 462 50 464 64 C474 66 476 74 466 74 Z" fill="#FFFDF8" opacity="0.86"/>
      <!-- Far rolling hills -->
      <path d="M-10 302 C140 226 300 240 460 284 C590 318 700 246 810 278 L810 460 L-10 460 Z" fill="url(#${uid}_hill1)"/>
      <!-- Near meadow -->
      <path d="M-10 326 C180 286 350 322 520 306 C650 294 740 314 810 300 L810 460 L-10 460 Z" fill="url(#${uid}_hill2)"/>
      <!-- Winding cream picnic path -->
      <path d="M352 456 C378 394 426 364 476 346 C512 332 544 316 558 300 C510 308 456 322 406 344 C344 370 292 408 266 456 Z" fill="url(#${uid}_path)" opacity="0.92"/>
      <!-- Apple tree on left -->
      <path d="M98 338 C102 284 102 246 94 206 L124 206 C118 248 120 292 128 338 Z" fill="#A8744F" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M112 104 C68 104 38 134 46 170 C28 190 42 228 78 230 C96 244 134 244 152 228 C186 226 196 186 174 166 C182 132 152 104 112 104 Z" fill="#7FB685" stroke="#3D322C" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="82" cy="166" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="136" cy="154" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <circle cx="114" cy="198" r="10" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Picnic blanket -->
      <path d="M294 368 C338 354 416 356 458 370 L432 414 C382 422 326 420 278 408 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M322 362 L308 412 M368 360 L362 417 M414 364 L412 416 M288 386 L446 388" stroke="#F07468" stroke-width="3" stroke-opacity="0.45"/>
      <!-- Wildflowers -->
      <g>
        <circle cx="158" cy="392" r="7" fill="#F8C957" stroke="#3D322C" stroke-width="2"/>
        <circle cx="188" cy="408" r="6" fill="#E77AA4" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="7" fill="#FFF9EE" stroke="#3D322C" stroke-width="2"/>
        <circle cx="654" cy="384" r="3" fill="#F8C957"/>
        <circle cx="696" cy="402" r="6.5" fill="#F07468" stroke="#3D322C" stroke-width="2"/>
      </g>
    `,
  },

  whispering_forest: {
    id: 'whispering_forest',
    trName: 'Fısıldayan Orman ve Mantar Patikası',
    enName: 'Whispering Forest & Mushroom Trail',
    isBedtime: false,
    heroSlot: { x: 540, y: 278, size: 148 },
    boboSlot: { x: 256, y: 294, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#BBE3CF"/>
          <stop offset="55%" stop-color="#E7F6E5"/>
          <stop offset="100%" stop-color="#FFF7DE"/>
        </linearGradient>
        <linearGradient id="${uid}_floor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#87BA88"/>
          <stop offset="100%" stop-color="#5B8F63"/>
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="38%" r="50%">
          <stop offset="0%" stop-color="#FFF6C4" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFF6C4" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <circle cx="400" cy="180" r="220" fill="url(#${uid}_glow)"/>
      <!-- Distant forest silhouettes -->
      <path d="M-10 310 C60 220 130 220 190 296 C250 206 340 212 396 292 C464 202 554 204 614 294 C676 218 746 220 810 302 L810 455 L-10 455 Z" fill="#9BC49C"/>
      <!-- Warm forest clearing -->
      <path d="M-10 318 C170 282 340 314 504 298 C640 284 736 304 810 294 L810 455 L-10 455 Z" fill="url(#${uid}_floor)"/>
      <!-- Curved mossy trail -->
      <path d="M180 454 C244 396 332 362 426 352 C516 342 608 358 670 454 Z" fill="#F2E1BE" opacity="0.86"/>
      <!-- Left storybook oak -->
      <path d="M62 348 C70 264 68 188 54 92 L114 92 C102 186 106 268 118 348 Z" fill="#9A6B47" stroke="#3D322C" stroke-width="3.2"/>
      <ellipse cx="88" cy="236" rx="15" ry="20" fill="#5A3D29" stroke="#3D322C" stroke-width="2.6"/>
      <path d="M-10 116 C38 72 138 66 196 112 C210 154 166 184 114 176 C64 190 4 172 -10 116 Z" fill="#6AA573" stroke="#3D322C" stroke-width="3"/>
      <!-- Right cosy mushroom house -->
      <path d="M652 332 C648 286 658 262 694 262 C730 262 740 286 736 332 Z" fill="#FFF7E5" stroke="#3D322C" stroke-width="3"/>
      <path d="M618 268 C626 212 664 194 694 194 C724 194 762 212 770 268 C734 278 654 278 618 268 Z" fill="#F07468" stroke="#3D322C" stroke-width="3"/>
      <circle cx="662" cy="234" r="10" fill="#FFF9EE"/><circle cx="718" cy="228" r="12" fill="#FFF9EE"/><circle cx="696" cy="252" r="7" fill="#FFF9EE"/>
      <path d="M680 332 L680 296 C680 284 708 284 708 296 L708 332 Z" fill="#B57B4C" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Hanging forest lantern -->
      <path d="M174 162 L174 202" stroke="#3D322C" stroke-width="2.6"/>
      <rect x="162" y="202" width="24" height="30" rx="9" fill="#FFE066" stroke="#3D322C" stroke-width="2.6"/>
      <!-- Little mushrooms -->
      <path d="M148 398 L148 378 M136 380 C138 366 158 366 160 380 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.4"/>
      <path d="M612 406 L612 388 M602 390 C604 378 620 378 622 390 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.4"/>
    `,
  },

  starlight_bedroom: {
    id: 'starlight_bedroom',
    trName: 'Yıldızlı Uyku Odası ve Ay Penceresi',
    enName: 'Starlight Bedroom & Moon Window',
    isBedtime: true,
    heroSlot: { x: 552, y: 274, size: 146 },
    boboSlot: { x: 266, y: 292, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#222C5A"/>
          <stop offset="65%" stop-color="#33407A"/>
          <stop offset="100%" stop-color="#48528C"/>
        </linearGradient>
        <linearGradient id="${uid}_win" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#171E45"/>
          <stop offset="100%" stop-color="#3C4A88"/>
        </linearGradient>
        <radialGradient id="${uid}_lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE699" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FFE699" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_wall)"/>
      <!-- Wooden floor -->
      <rect x="0" y="348" width="800" height="102" fill="#5A456B"/>
      <line x1="0" y1="348" x2="800" y2="348" stroke="#2D2340" stroke-width="3"/>
      <!-- Arched moon window -->
      <path d="M312 246 L312 114 C312 58 488 58 488 114 L488 246 Z" fill="url(#${uid}_win)" stroke="#F6EBD6" stroke-width="6" stroke-linejoin="round"/>
      <!-- Crescent moon inside window -->
      <path d="M418 100 C392 106 382 134 396 156 C408 176 436 180 452 164 C432 168 414 156 410 138 C406 122 410 110 418 100 Z" fill="#FFF2B2"/>
      <!-- Twinkling stars -->
      <circle cx="348" cy="116" r="3.5" fill="#FFF6C4"/><circle cx="372" cy="182" r="2.6" fill="#FFF6C4"/>
      <circle cx="456" cy="118" r="3" fill="#FFF6C4"/><circle cx="446" cy="204" r="2.5" fill="#FFF6C4"/>
      <line x1="400" y1="70" x2="400" y2="246" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <line x1="312" y1="168" x2="488" y2="168" stroke="#F6EBD6" stroke-width="4" opacity="0.65"/>
      <!-- Cozy glowing bedside lamp -->
      <circle cx="136" cy="242" r="88" fill="url(#${uid}_lamp)"/>
      <rect x="92" y="294" width="88" height="66" rx="12" fill="#8C5E3C" stroke="#261C33" stroke-width="3"/>
      <path d="M114 260 L158 260 L148 220 L124 220 Z" fill="#F8C957" stroke="#261C33" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M136 260 L136 294" stroke="#261C33" stroke-width="4"/>
      <!-- Soft starry rug -->
      <ellipse cx="412" cy="398" rx="236" ry="34" fill="#6F74B3" stroke="#261C33" stroke-width="2.8"/>
      <ellipse cx="412" cy="398" rx="196" ry="22" fill="#8D8CC4" opacity="0.55"/>
      <!-- Floating lullaby stars -->
      <path d="M642 104 L646 116 L658 120 L646 124 L642 136 L638 124 L626 120 L638 116 Z" fill="#FFE699"/>
      <path d="M196 108 L199 116 L207 119 L199 122 L196 130 L193 122 L185 119 L193 116 Z" fill="#FFE699" opacity="0.85"/>
    `,
  },

  rainbow_village: {
    id: 'rainbow_village',
    trName: 'Gökkuşağı Kasaba Meydanı',
    enName: 'Rainbow Village Square',
    isBedtime: false,
    heroSlot: { x: 548, y: 280, size: 148 },
    boboSlot: { x: 256, y: 294, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#A6DAF8"/>
          <stop offset="65%" stop-color="#E7F6FF"/>
          <stop offset="100%" stop-color="#FFF6E2"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Soft Storybook Rainbow Arc -->
      <path d="M120 306 A280 230 0 0 1 680 306" fill="none" stroke="#F07468" stroke-width="18" stroke-linecap="round" opacity="0.72"/>
      <path d="M138 306 A262 212 0 0 1 662 306" fill="none" stroke="#F8C957" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M156 306 A244 194 0 0 1 644 306" fill="none" stroke="#7FB685" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <path d="M174 306 A226 176 0 0 1 626 306" fill="none" stroke="#68B5E8" stroke-width="18" stroke-linecap="round" opacity="0.76"/>
      <!-- Village hill -->
      <path d="M-10 318 C200 280 580 280 810 318 L810 456 L-10 456 Z" fill="#8CC18A"/>
      <!-- Cobblestone square -->
      <ellipse cx="400" cy="390" rx="285" ry="52" fill="#F7E7C8" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Left Art Cottage -->
      <rect x="64" y="218" width="124" height="104" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M48 228 L126 164 L204 228 Z" fill="#F07468" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="108" y="266" width="36" height="56" rx="16" fill="#A8744F" stroke="#3D322C" stroke-width="2.6"/>
      <circle cx="126" cy="206" r="12" fill="#F8C957" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Right Paint Wall / Story Arch -->
      <rect x="614" y="224" width="124" height="98" rx="14" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M600 232 L676 172 L752 232 Z" fill="#68B5E8" stroke="#3D322C" stroke-width="3" stroke-linejoin="round"/>
      <rect x="646" y="254" width="60" height="44" rx="8" fill="#FFF2B2" stroke="#3D322C" stroke-width="2.4"/>
      <!-- Festive bunting flags -->
      <path d="M188 220 Q400 258 614 224" fill="none" stroke="#3D322C" stroke-width="2.2"/>
      <path d="M250 232 L266 254 L280 235 Z" fill="#F07468"/><path d="M340 241 L354 264 L370 242 Z" fill="#F8C957"/>
      <path d="M434 242 L448 264 L464 241 Z" fill="#7FB685"/><path d="M524 235 L538 256 L554 232 Z" fill="#A68CE0"/>
    `,
  },

  ocean_cove: {
    id: 'ocean_cove',
    trName: 'Sakin Deniz Koyu ve Deniz Feneri',
    enName: 'Calm Ocean Cove & Lighthouse',
    isBedtime: false,
    heroSlot: { x: 540, y: 288, size: 148 },
    boboSlot: { x: 244, y: 298, size: 144 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8BCBF0"/>
          <stop offset="65%" stop-color="#D7F1FF"/>
          <stop offset="100%" stop-color="#FFF5D8"/>
        </linearGradient>
        <linearGradient id="${uid}_sea" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#68B5E8"/>
          <stop offset="100%" stop-color="#3F8CC4"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Warm sun -->
      <circle cx="152" cy="94" r="36" fill="#FFE066"/>
      <!-- Ocean horizon -->
      <rect x="0" y="256" width="800" height="194" fill="url(#${uid}_sea)"/>
      <!-- Soft sea ripples -->
      <path d="M60 296 Q110 284 160 296 T260 296 M430 318 Q480 306 530 318 T630 318 M280 364 Q330 352 380 364 T480 364" fill="none" stroke="#FFF9EE" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
      <!-- Sandy shore on left -->
      <path d="M-10 342 C110 316 244 334 344 398 C380 422 396 440 412 456 L-10 456 Z" fill="#F6DCAA" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.35"/>
      <!-- Rocky island & striped lighthouse on right -->
      <path d="M618 282 C644 252 736 250 778 282 Z" fill="#90B78C" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M674 262 L684 134 L716 134 L726 262 Z" fill="#FFF9EE" stroke="#3D322C" stroke-width="3"/>
      <path d="M681 174 L719 174 L721 200 L679 200 Z" fill="#F07468"/>
      <path d="M676 226 L724 226 L726 250 L674 250 Z" fill="#F07468"/>
      <rect x="682" y="106" width="36" height="28" rx="6" fill="#FFE066" stroke="#3D322C" stroke-width="2.8"/>
      <path d="M676 108 L700 84 L724 108 Z" fill="#F07468" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Little sea star on sand -->
      <path d="M126 392 L132 404 L146 406 L136 414 L138 426 L126 420 L114 426 L116 414 L106 406 L120 404 Z" fill="#F59B56" stroke="#3D322C" stroke-width="2.2" stroke-linejoin="round"/>
    `,
  },

  cloud_observatory: {
    id: 'cloud_observatory',
    trName: 'Bulutların Üstündeki Gözlemevi',
    enName: 'Cloudtop Star Observatory',
    isBedtime: true,
    heroSlot: { x: 542, y: 244, size: 150 },
    boboSlot: { x: 256, y: 266, size: 146 },
    buildInnerSvg: (uid) => `
      <defs>
        <linearGradient id="${uid}_sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#28356E"/>
          <stop offset="58%" stop-color="#5A63A6"/>
          <stop offset="100%" stop-color="#E7A895"/>
        </linearGradient>
        <linearGradient id="${uid}_cloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#EADFF5"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#${uid}_sky)"/>
      <!-- Twinkling stars & constellations -->
      <circle cx="110" cy="78" r="3.4" fill="#FFF6C4"/><circle cx="220" cy="54" r="2.8" fill="#FFF6C4"/>
      <circle cx="364" cy="84" r="3.6" fill="#FFF6C4"/><circle cx="496" cy="58" r="2.6" fill="#FFF6C4"/>
      <circle cx="662" cy="86" r="3.8" fill="#FFF6C4"/><circle cx="728" cy="136" r="2.8" fill="#FFF6C4"/>
      <path d="M582 78 C554 86 544 114 558 136 C570 156 598 160 614 144 C594 148 576 136 572 118 C568 102 572 90 582 78 Z" fill="#FFE89E"/>
      <!-- Soft pastel cloud floor -->
      <path d="M-20 356 C18 302 98 294 152 328 C196 276 292 276 340 322 C396 272 500 274 554 324 C612 284 708 286 764 334 C792 328 812 342 820 364 L820 460 L-20 460 Z" fill="url(#${uid}_cloud)" stroke="#3D322C" stroke-width="2.6" stroke-opacity="0.22"/>
      <!-- Small brass telescope on left cloud -->
      <path d="M126 364 L144 318 L162 364" fill="none" stroke="#3D322C" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M116 306 L176 282 L184 300 L124 322 Z" fill="#F8C957" stroke="#3D322C" stroke-width="2.8" stroke-linejoin="round"/>
    `,
  },
});

function getStoryScene(sceneId) {
  return STORY_SCENES[sceneId] || STORY_SCENES.sunny_meadow;
}

/**
 * Verilen sahneyi tek başına veya Magic Loop eseri + Umi pozu ile birlikte
 * kendi kendine yeten SVG olarak üretir.
 * @param {string} sceneId
 * @param {{ uid?: string, creation?: { id?: string, svgDataUrl?: string, wordTr?: string } | null, boboSvgDataUrl?: string | null }} [options]
 */
function renderStorySceneSvg(
  sceneId,
  { uid = 'scene', creation = null, boboSvgDataUrl = null } = {},
) {
  const scene = getStoryScene(sceneId);
  const { x: hx, y: hy, size: hs } = scene.heroSlot;
  const { x: bx, y: by, size: bs } = scene.boboSlot;

  const heroInner =
    creation && creation.svgDataUrl
      ? `<image href="${creation.svgDataUrl}" x="${-hs / 2}" y="${-hs / 2}" width="${hs}" height="${hs}" data-creation-id="${creation.id || ''}"/>`
      : '';

  const boboInner = boboSvgDataUrl
    ? `<image href="${boboSvgDataUrl}" x="${-bs / 2}" y="${-bs / 2}" width="${bs}" height="${bs}"/>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" data-story-scene="${scene.id}" role="img" aria-label="${scene.trName}">
    ${scene.buildInnerSvg(uid)}
    <g data-story-bobo-slot transform="translate(${bx}, ${by})">${boboInner}</g>
    <g data-story-hero-slot transform="translate(${hx}, ${hy})">${heroInner}</g>
  </svg>`;
}

if (typeof window !== 'undefined') {
  window.BDS_STORY_SCENES = {
    STORY_SCENE_VIEWBOX,
    STORY_SCENES,
    getStoryScene,
    renderStorySceneSvg,
  };
}

})();

// ---- paket-3-etkilesimli-masallar/story-engine.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 3: Etkileşimli Masal & Magic Loop Hikâye Motoru
 * Dosya: src/assets-pack/paket-3-etkilesimli-masallar/story-engine.js
 *
 * Saf (pure) durum ve köprü fonksiyonları:
 * - yas-uyum.js uyumu (age <= 4 kısa ritmik metin & 2 büyük hotspot; age >= 5 zengin metin & 3 hotspot)
 * - sure.js & zaman.js uyumu (gün batımı / gece fazında 5 sakin Uyku Masalını öne çıkarır)
 * - Paket 2 Magic Loop köprüsü (çocuğun boyadığı eseri masala kahraman/araç/dost olarak yerleştirir)
 * - agac.js İyilik Ağacı yaprak ödülü (masal bitince değer yaprağı verisi üretir)
 */

const { allTales, getTaleById }=window.BDS_PLAYABLE_TALES;
const { pickStoryCreation }=window.BDS_MAGIC_LOOP;

/**
 * zaman.js ve sure.js fazına göre önerilen masal listesini döndürür.
 * Gün batımı ('set') veya uyku vakti ('done' / 'evening') iken 5 sakin Uyku Masalı öne çıkar.
 * @param {{ sunPhase?: string, timePart?: string, bedtimeOnly?: boolean }} [options]
 */
function getRecommendedTales({
  sunPhase = 'high',
  timePart = 'day',
  bedtimeOnly = false,
} = {}) {
  if (bedtimeOnly) {
    return allTales().filter((t) => t.isBedtime);
  }
  const preferBedtime = sunPhase === 'set' || sunPhase === 'done' || timePart === 'evening';
  const ALL = allTales();
  if (!preferBedtime) return [...ALL];

  const bedtime = ALL.filter((t) => t.isBedtime);
  const daytime = ALL.filter((t) => !t.isBedtime);
  return [...bedtime, ...daytime];
}

/**
 * yas-uyum.js: Yaşa göre o sayfanın TR/EN metnini döndürür.
 * @param {{ age34Tr: string, age34En: string, age57Tr: string, age57En: string, boboPose: string }} page
 * @param {number} [age]
 */
function getAgeText(page, age = 5) {
  if (!page) return { tr: '', en: '', boboPose: 'idle_wave' };
  const isMini = age <= 4;
  return {
    tr: isMini ? page.age34Tr : page.age57Tr,
    en: isMini ? page.age34En : page.age57En,
    boboPose: page.boboPose || 'idle_wave',
  };
}

/**
 * yas-uyum.js: 3–4 yaş için en belirgin 2 sıcak noktayı, 5–7 yaş için 3'ünü birden verir.
 * @param {any} tale
 * @param {number} [age]
 * @returns {{ id: string, xPct: number, yPct: number, trLabel: string, enChunk: string, reactionTr: string, boboPose: string }[]}
 */
function getAgeHotspots(tale, age = 5) {
  const list = tale?.hotspots || [];
  return age <= 4 ? list.slice(0, 2) : list;
}

/**
 * Masal için çocuğun boyadığı en uygun Magic Loop eserini seçer ve
 * kişiselleştirilmiş karşılama cümlesini üretir.
 * @param {any} tale
 * @param {any[]} [paintedCreations]
 */
function resolveStoryHero(tale, paintedCreations = []) {
  const creation = pickStoryCreation(paintedCreations, {
    wordEn: tale?.preferredWordEn,
    storyRole: tale?.storyRole,
  });

  if (!creation) {
    return {
      creation: null,
      introTr: null,
      introEn: null,
    };
  }

  const mainColorEn = creation.dominantColors?.[0] || 'colorful';
  return {
    creation,
    introTr: `Bak! Senin boyadığın ${creation.wordTr} bu masala geldi!`,
    introEn: `Look! Your ${mainColorEn} ${creation.wordEn} joined the story!`,
  };
}

/**
 * Yeni oynanabilir masal oturumu başlatır.
 * @param {string} taleId
 * @param {{ age?: number, paintedCreations?: any[] }} [options]
 */
function createStorySession(taleId, { age = 5, paintedCreations = [] } = {}) {
  const tale = getTaleById(taleId);
  const hero = resolveStoryHero(tale, paintedCreations);
  const page = tale.pages[0];
  const text = getAgeText(page, age);

  return {
    taleId: tale.id,
    tale,
    age,
    pageIndex: 0,
    totalPages: tale.pages.length,
    heroCreation: hero.creation,
    heroIntroTr: hero.introTr,
    heroIntroEn: hero.introEn,
    boboPose: text.boboPose,
    discoveredHotspots: /** @type {string[]} */ ([]),
    selectedChoiceId: /** @type {string | null} */ (null),
    reactionTr: hero.introTr,
    reactionEn: hero.introEn,
    completed: false,
    kindnessLeaf: /** @type {any} */ (null),
  };
}

/**
 * Sahnedeki bir sıcak noktaya (hotspot) dokunulduğunda oturum durumunu günceller.
 * @param {any} session
 * @param {string} hotspotId
 */
function tapHotspot(session, hotspotId) {
  const hs = (session.tale.hotspots || []).find((h) => h.id === hotspotId);
  if (!hs) return session;

  const discovered = session.discoveredHotspots.includes(hotspotId)
    ? session.discoveredHotspots
    : [...session.discoveredHotspots, hotspotId];

  return {
    ...session,
    discoveredHotspots: discovered,
    boboPose: hs.boboPose || session.boboPose,
    reactionTr: hs.reactionTr,
    reactionEn: hs.enChunk,
  };
}

/**
 * Çocuğun 2 seçenekli masal kararını (choice) işler.
 * @param {any} session
 * @param {string} choiceId
 */
function chooseBranch(session, choiceId) {
  const ch = (session.tale.choices || []).find((c) => c.id === choiceId);
  if (!ch) return session;

  return {
    ...session,
    selectedChoiceId: ch.id,
    boboPose: ch.boboPose || 'proud_clap',
    reactionTr: ch.replyTr,
    reactionEn: ch.replyEn,
  };
}

/**
 * Bir sonraki sayfaya geçer; son sayfada masalı tamamlayıp agac.js için
 * İyilik Ağacı yaprak ödülü (`kindnessLeaf`) üretir.
 * @param {any} session
 */
function advancePage(session) {
  const nextIndex = session.pageIndex + 1;
  if (nextIndex < session.totalPages) {
    const page = session.tale.pages[nextIndex];
    const text = getAgeText(page, session.age);
    return {
      ...session,
      pageIndex: nextIndex,
      boboPose: text.boboPose,
      reactionTr: null,
      reactionEn: null,
    };
  }

  return {
    ...session,
    completed: true,
    boboPose: session.tale.isBedtime ? 'sleeping_blanket' : 'celebrate_dance',
    kindnessLeaf: {
      taleId: session.tale.id,
      valueId: session.tale.valueId,
      valueTr: session.tale.valueTr,
      valueEn: session.tale.valueEn,
      leafColor: session.tale.leafColor,
      earnedAt: Date.now(),
      messageTr: `İyilik Ağacında yeni bir "${session.tale.valueTr}" yaprağı açtı!`,
      messageEn: `A new ${session.tale.valueEn} leaf bloomed on your Kindness Tree!`,
    },
  };
}

if (typeof window !== 'undefined') {
  window.BDS_STORY_ENGINE = {
    getRecommendedTales,
    getAgeText,
    getAgeHotspots,
    resolveStoryHero,
    createStorySession,
    tapHotspot,
    chooseBranch,
    advancePage,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/dinner-cards-30.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: 30 Günlük Akşam Sofrası Sohbet Kartları
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/dinner-cards-30.js
 *
 * 20 MEB değerine ve günlük İngilizce kalıplara bağlı 30 özgün aile sohbet kartı.
 * Ebeveyn kapısının arkasında günlük öneri ve 1 dakikalık ekran-dışı oyun sunar.
 */

const DINNER_CARDS_30 = Object.freeze([
  { day: 1, valueId: 'paylasma', valueTr: 'Paylaşma', valueEn: 'Sharing', wordEn: 'apple', wordTr: 'elma', tableQuestionTr: 'Bugün sevdiğin bir şeyi biriyle paylaşsan ne seçerdin?', oneMinGameTr: 'Masadaki meyveyi "Let us share!" diyerek bölüşün.', chunkEn: 'Let us share!', parentTipTr: 'Paylaşmanın zorunlu değil keyifli bir seçim olduğunu hissettirin.' },
  { day: 2, valueId: 'yardimseverlik', valueTr: 'Yardımseverlik', valueEn: 'Helping', wordEn: 'help', wordTr: 'yardım', tableQuestionTr: 'Bugün kime küçük bir yardım eli uzattın ya da uzatmak isterdin?', oneMinGameTr: 'Masadan bir kaşığı uzatırken "I can help!" deyin.', chunkEn: 'I can help!', parentTipTr: 'Çocuğun küçük katkılarını fark edip somutça övün.' },
  { day: 3, valueId: 'nezaket', valueTr: 'Nezaket', valueEn: 'Kindness', wordEn: 'please', wordTr: 'lütfen', tableQuestionTr: 'Sence “Lütfen” ve “Teşekkür ederim” deyince insanların kalbi nasıl hisseder?', oneMinGameTr: 'Su isterken gülümseyerek "Water, please!" deneyin.', chunkEn: 'Please and thank you!', parentTipTr: 'Gün içinde çocuğa sık sık teşekkür ederek model olun.' },
  { day: 4, valueId: 'empati', valueTr: 'Empati', valueEn: 'Empathy', wordEn: 'hug', wordTr: 'sarılma', tableQuestionTr: 'Bir arkadaşın oyuncağını kaybetse onu rahatlatmak için ne yapardın?', oneMinGameTr: '10 saniyelik kocaman bir aile ayı sarılması yapın.', chunkEn: 'Are you okay?', parentTipTr: 'Önce duyguyu adlandırmak empati kasını güçlendirir.' },
  { day: 5, valueId: 'sabir', valueTr: 'Sabır', valueEn: 'Patience', wordEn: 'seed', wordTr: 'tohum', tableQuestionTr: 'Beklemek zorunda kaldığında vaktin daha keyifli geçmesi için ne düşünürsün?', oneMinGameTr: 'Birlikte 5’e kadar yavaşça sayıp derin nefes alın.', chunkEn: 'Wait and grow!', parentTipTr: 'Bekleme anlarını küçük hayal oyunlarına çevirin.' },
  { day: 6, valueId: 'cesaret', valueTr: 'Cesaret', valueEn: 'Courage', wordEn: 'brave', wordTr: 'cesur', tableQuestionTr: 'İlk kez denediğinde biraz heyecanlandığın ama başardığın ne var?', oneMinGameTr: 'Süper kahraman duruşu yapıp "I am brave!" deyin.', chunkEn: 'I can try!', parentTipTr: 'Korkusuzluğu değil, korkuya rağmen denemeyi övün.' },
  { day: 7, valueId: 'durustluk', valueTr: 'Dürüstlük', valueEn: 'Honesty', wordEn: 'truth', wordTr: 'doğru', tableQuestionTr: 'Yanlışlıkla bir şey döküldüğünde doğruyu söylemek neden güzeldir?', oneMinGameTr: '“Hata yaptım ama düzeltebilirim” cümlesini gülümseyerek tekrarlayın.', chunkEn: 'I tell the truth!', parentTipTr: 'Doğruyu söylediğinde kızmak yerine dürüstlüğünü takdir edin.' },
  { day: 8, valueId: 'sorumluluk', valueTr: 'Sorumluluk', valueEn: 'Responsibility', wordEn: 'tidy', wordTr: 'düzenli', tableQuestionTr: 'Evde yalnızca senin süper gücün olan küçük görev hangisi olsun?', oneMinGameTr: 'Yemek sonrası 2 tabağı mutfağa "Time to tidy!" diyerek taşıyın.', chunkEn: 'Time to tidy up!', parentTipTr: 'Yaşına uygun tek bir net görev özgüven kazandırır.' },
  { day: 9, valueId: 'doga_sevgisi', valueTr: 'Doğa Sevgisi', valueEn: 'Nature', wordEn: 'tree', wordTr: 'ağaç', tableQuestionTr: 'Bir ağaç ya da çiçek konuşabilse bugün bize ne söylerdi?', oneMinGameTr: 'Pencereden dışarı bakıp 3 doğal şey sayın (tree, cloud, bird).', chunkEn: 'Love our trees!', parentTipTr: 'Evdeki bir bitkiyi sulama sorumluluğunu birlikte paylaşın.' },
  { day: 10, valueId: 'saygi', valueTr: 'Farklılıklara Saygı', valueEn: 'Respect', wordEn: 'rainbow', wordTr: 'gökkuşağı', tableQuestionTr: 'Herkesin en sevdiği renk farklı! Masamızda hangi renkler var?', oneMinGameTr: 'Herkes en sevdiği rengi İngilizce söylesin ("I like green!").', chunkEn: 'We are all special!', parentTipTr: 'Farklı tercihleri zenginlik olarak kutlayın.' },
  { day: 11, valueId: 'is_birligi', valueTr: 'İş Birliği', valueEn: 'Teamwork', wordEn: 'team', wordTr: 'takım', tableQuestionTr: 'Tek başına zor olan ama birlikte yapınca kolaylaşan ne var?', oneMinGameTr: 'İki kişi el ele tutuşup peçeteleri birlikte masaya dizin.', chunkEn: 'We are a great team!', parentTipTr: '“Sen yaptın” kadar “Birlikte başardık” dilini kullanın.' },
  { day: 12, valueId: 'sukran', valueTr: 'Şükran', valueEn: 'Gratitude', wordEn: 'thank you', wordTr: 'teşekkür', tableQuestionTr: 'Bugün seni en çok gülümseten küçük an hangisiydi?', oneMinGameTr: 'Sırayla bugünden 1 güzel şey söyleyip "Thank you, today!" deyin.', chunkEn: 'Thank you for today!', parentTipTr: 'Akşam şükran rutini uykuya geçişi belirgin biçimde yumuşatır.' },
  { day: 13, valueId: 'sevgi', valueTr: 'Sevgi', valueEn: 'Love', wordEn: 'heart', wordTr: 'kalp', tableQuestionTr: 'Sevgini sözsüz olarak nasıl gösterebilirsin?', oneMinGameTr: 'Parmaklarla havada kalp çizip birbirinize gönderin.', chunkEn: 'I love you!', parentTipTr: 'Koşulsuz sevgiyi oyun ve temasla sık sık hatırlatın.' },
  { day: 14, valueId: 'merak', valueTr: 'Merak ve Keşif', valueEn: 'Curiosity', wordEn: 'star', wordTr: 'yıldız', tableQuestionTr: 'Bugün aklına gelen en ilginç “Neden?” sorusu neydi?', oneMinGameTr: 'Masadaki bir nesneye büyüteç gibi bakıp 3 özelliğini bulun.', chunkEn: 'Look and wonder!', parentTipTr: 'Cevabı bilmediğinizde “Birlikte araştıralım” demek merakı besler.' },
  { day: 15, valueId: 'azim', valueTr: 'Azim', valueEn: 'Perseverance', wordEn: 'try', wordTr: 'denemek', tableQuestionTr: 'Bir kule yıkıldığında tekrar yapmak için Umi sana ne fısıldardı?', oneMinGameTr: '3 bardağı üst üste koyup "Try again!" diyerek gülün.', chunkEn: 'Try, try again!', parentTipTr: 'Sonuçtan çok gösterilen çabayı görünür kılın.' },
  { day: 16, valueId: 'hayvan_sevgisi', valueTr: 'Hayvan Sevgisi', valueEn: 'Animal Care', wordEn: 'cat', wordTr: 'kedi', tableQuestionTr: 'Bugün boyadığın bir hayvan gerçek olsa ona nasıl bakardın?', oneMinGameTr: 'En sevdiğiniz hayvanın sesini ve İngilizcesini tahmin edin.', chunkEn: 'Be gentle with animals!', parentTipTr: 'Canlılara karşı şefkat günlük empatiyi doğrudan artırır.' },
  { day: 17, valueId: 'comertlik', valueTr: 'Cömertlik', valueEn: 'Generosity', wordEn: 'gift', wordTr: 'hediye', tableQuestionTr: 'Para harcamadan birine verebileceğin en güzel hediye nedir? (Resim, şarkı, sarılma…)', oneMinGameTr: 'Birbirinize hayali bir hediye paketi uzatıp içinde ne olduğunu tahmin edin.', chunkEn: 'A gift from my heart!', parentTipTr: 'Çizilen bir resmin hediye edilmesi cömertliği somutlaştırır.' },
  { day: 18, valueId: 'oz_denetim', valueTr: 'Sakinleşme', valueEn: 'Self-Calm', wordEn: 'breathe', wordTr: 'nefes', tableQuestionTr: 'İçin kızgın ya da çok hızlı hissettiğinde nefes balonu nasıl yardımcı olur?', oneMinGameTr: 'Çorba soğutur gibi 3 kez yavaşça üfleyin ("Breathe out…").', chunkEn: 'I feel calm now!', parentTipTr: 'Sakinleşme tekniğini kriz anında değil sakin anlarda prova edin.' },
  { day: 19, valueId: 'adalet', valueTr: 'Adalet', valueEn: 'Fairness', wordEn: 'turn', wordTr: 'sıra', tableQuestionTr: 'Bir oyunda herkesin mutlu olması için sırayla oynamak neden önemlidir?', oneMinGameTr: '“Your turn / My turn” diyerek 4 tur el çırpma ritmi yapın.', chunkEn: 'Your turn, my turn!', parentTipTr: 'Sıra beklerken küçük bir zamanlayıcı veya şarkı kullanın.' },
  { day: 20, valueId: 'temizlik', valueTr: 'Sağlık ve Temizlik', valueEn: 'Clean Hands', wordEn: 'water', wordTr: 'su', tableQuestionTr: 'Ellerimizi yıkarken köpüklerin şarkısı nasıl olurdu?', oneMinGameTr: 'Musluğu boşa akıtmadan 20 saniyelik mini el yıkama şarkısı uydurun.', chunkEn: 'Wash, wash, clean hands!', parentTipTr: 'Öz bakım rutinlerini oyunlaştırmak direnci azaltır.' },
  { day: 21, valueId: 'dostluk', valueTr: 'Dostluk', valueEn: 'Friendship', wordEn: 'friend', wordTr: 'arkadaş', tableQuestionTr: 'İyi bir arkadaş nasıl davranır, sence en önemli özelliği nedir?', oneMinGameTr: '“Hello, my friend!” diyerek komik bir selamlaşma icat edin.', chunkEn: 'Hello, my friend!', parentTipTr: 'Arkadaşlık çatışmalarında çözüm seçeneklerini birlikte canlandırın.' },
  { day: 22, valueId: 'aile_bagi', valueTr: 'Aile Bağı', valueEn: 'Family', wordEn: 'family', wordTr: 'aile', tableQuestionTr: 'Ailemizle birlikte yapmayı en çok sevdiğin aktivite hangisi?', oneMinGameTr: 'Masadaki herkes bir kişinin sevdiği bir özelliğini söylesin.', chunkEn: 'I love my family!', parentTipTr: 'Günde 15 dakikalık telefonsuz oyun bağlanmayı derinleştirir.' },
  { day: 23, valueId: 'tasarruf', valueTr: 'Su ve Kaynak Koruma', valueEn: 'Saving Nature', wordEn: 'drop', wordTr: 'damla', tableQuestionTr: 'Evde ışıkları ve suyu korumak için hangi gizli görevi üstlenebiliriz?', oneMinGameTr: 'Odadan çıkarken ışığı kapatan kişiye "Nature hero!" alkışı yapın.', chunkEn: 'Save every drop!', parentTipTr: 'Çocuklar “doğa koruyucusu” rolünü büyük bir gururla sahiplenir.' },
  { day: 24, valueId: 'dinleme', valueTr: 'İyi Dinleme', valueEn: 'Listening', wordEn: 'listen', wordTr: 'dinle', tableQuestionTr: 'Şu an gözlerimizi kapatsak odada hangi 3 sesi duyarız?', oneMinGameTr: '15 saniye sessiz kalıp duyduğunuz tüm sesleri sayın.', chunkEn: 'Listen closely!', parentTipTr: 'Aktif dinleme oyunu dikkat süresini doğal biçimde uzatır.' },
  { day: 25, valueId: 'hayal_gucu', valueTr: 'Hayal Gücü', valueEn: 'Imagination', wordEn: 'rocket', wordTr: 'roket', tableQuestionTr: 'Yarın bir roketle istediğin renkli bir gezegene uçsan orada neler olurdu?', oneMinGameTr: '3 cümlelik ortak bir aile masalı uydurun (herkes 1 cümle ekler).', chunkEn: 'Let us imagine!', parentTipTr: 'Açık uçlu sorular yaratıcı dil gelişimini hızlandırır.' },
  { day: 26, valueId: 'neseli_olma', valueTr: 'Neşe ve Mizah', valueEn: 'Joy', wordEn: 'smile', wordTr: 'gülümseme', tableQuestionTr: 'Bugün seni en çok güldüren komik şey neydi?', oneMinGameTr: 'En komik şaşkın yüzü yapıp birbirinizi güldürmeye çalışın.', chunkEn: 'Big happy smile!', parentTipTr: 'Birlikte gülmek günün stresini anında dağıtır.' },
  { day: 27, valueId: 'guven', valueTr: 'Güven', valueEn: 'Trust', wordEn: 'safe', wordTr: 'güvende', tableQuestionTr: 'Kendini en huzurlu ve güvende hissettiğin yer neresi?', oneMinGameTr: 'Ellerinizi kalbinizin üstüne koyup 3 kez sakin nefes alın.', chunkEn: 'I feel safe and loved!', parentTipTr: 'Tutarlı akşam rutinleri çocuğa derin bir güven hissi verir.' },
  { day: 28, valueId: 'oz_saygi', valueTr: 'Kendini Sevme', valueEn: 'Self-Love', wordEn: 'proud', wordTr: 'gururlu', tableQuestionTr: 'Bu hafta kendi başına yaptığın ve gurur duyduğun bir şey söyle!', oneMinGameTr: 'Kendi omuzlarınıza hafifçe dokunup "I am proud of me!" deyin.', chunkEn: 'I am proud of me!', parentTipTr: 'Çocuğun kendi emeğini takdir etmesine fırsat tanıyın.' },
  { day: 29, valueId: 'misafirperverlik', valueTr: 'Hoş Geldin Demek', valueEn: 'Welcoming', wordEn: 'welcome', wordTr: 'hoş geldin', tableQuestionTr: 'Oyununa yeni bir arkadaş katılmak istese onu nasıl davet edersin?', oneMinGameTr: 'Gülümseyerek "Come and play with me!" provası yapın.', chunkEn: 'Come and play!', parentTipTr: 'Sosyal cümleleri evde oyunla prova etmek parkta işi kolaylaştırır.' },
  { day: 30, valueId: 'huzur', valueTr: 'Huzur ve Uyku', valueEn: 'Peace', wordEn: 'moon', wordTr: 'ay', tableQuestionTr: 'Bu gece rüyanda Umi ve boyadığın dostlarınla nereye gitmek istersin?', oneMinGameTr: 'Pencereden gökyüzüne bakıp "Good night, moon!" diye fısıldayın.', chunkEn: 'Good night, sweet dreams!', parentTipTr: 'Uyku öncesi ekranı "Umi’yi Uyut" ritüeliyle kapatın.' },
]);

/**
 * Tarihe göre (1–30 döngüsüyle) bugünün akşam sofrası kartını döndürür.
 * @param {Date} [date]
 */
function getTodayDinnerCard(date = new Date()) {
  const dayOfMonth = date.getDate();
  const idx = (dayOfMonth - 1) % DINNER_CARDS_30.length;
  return DINNER_CARDS_30[idx];
}

/**
 * Değer adı, İngilizce/Türkçe kelime veya soru içinde filtreleme yapar.
 * @param {string} [query]
 */
function filterDinnerCards(query = '') {
  const q = String(query || '').trim().toLocaleLowerCase('tr');
  if (!q) return [...DINNER_CARDS_30];
  return DINNER_CARDS_30.filter(
    (c) =>
      c.valueTr.toLocaleLowerCase('tr').includes(q) ||
      c.valueEn.toLowerCase().includes(q) ||
      c.wordEn.toLowerCase().includes(q) ||
      c.wordTr.toLocaleLowerCase('tr').includes(q) ||
      c.tableQuestionTr.toLocaleLowerCase('tr').includes(q),
  );
}

if (typeof window !== 'undefined') {
  window.BDS_DINNER_CARDS = {
    DINNER_CARDS_30,
    getTodayDinnerCard,
    filterDinnerCards,
  };
}

})();

// ---- paket-4-duygu-ebeveyn/coplay-and-keepsake.js ----
(function(){'use strict';
/**
 * Boya Duy Söyle — Paket 4: Ebeveyn + Çocuk Birlikte (Co-Play) Oyunları & Haftalık Hatıra Kartı
 * Dosya: src/assets-pack/paket-4-duygu-ebeveyn/coplay-and-keepsake.js
 *
 * - 3 ekran-dışı / birlikte oynanabilir aile oyunu (COPLAY_GAMES)
 * - %100 cihazda üretilen Haftalık Hatıra Kartı (renderWeeklyKeepsakeCanvas -> PNG DataURL)
 *   Paket 2 paintedCreations SVG'lerini, öğrenilen İngilizce kalıpları ve İyilik Ağacı notunu
 *   tek sayfalık resimli kitap kartında birleştirir.
 */

const COPLAY_GAMES = Object.freeze([
  {
    id: 'color_detective',
    titleTr: 'Evde Renk Dedektifi',
    titleEn: 'Home Color Detective',
    duration: '5 dk',
    ageRange: '3–7 yaş',
    howToPlayTr: [
      'Ebeveyn bir İngilizce renk ve küçük ipucu söyler (“Find something blue!”).',
      'Çocuk odada o renkte güvenli bir eşya bulup dokunur ve İngilizcesini tekrar eder.',
      'Son turda roller değişir: Çocuk dedektif şefi olur, ebeveyn arar!',
    ],
    samplePrompts: [
      { en: 'Find something yellow!', tr: 'Sarı bir şey bul!' },
      { en: 'Touch something soft and blue!', tr: 'Yumuşak ve mavi bir şeye dokun!' },
      { en: 'Bring something round and green!', tr: 'Yuvarlak ve yeşil bir şey göster!' },
    ],
  },
  {
    id: 'story_bag',
    titleTr: 'Umi’nin Canlı Hikâye Çantası',
    titleEn: 'Umi’s Living Story Bag',
    duration: '6 dk',
    ageRange: '4–7 yaş',
    howToPlayTr: [
      'Çocuğun Paket 2’de boyadığı 2 eseri seçin (örneğin mor fil ve sarı denizaltı).',
      'Ebeveyn ilk cümleyi kurar (“Bir gün mor fil gölete gitti…”), çocuk devamını getirir.',
      'Her turda bir İngilizce kelime veya kalıp (“Let us share!”, “Splash!”) masala eklenir.',
    ],
    samplePrompts: [
      { en: 'A purple elephant meets a yellow boat!', tr: 'Mor fil sarı tekneyle tanışır!' },
      { en: 'What happens next?', tr: 'Sence sonra ne oldu?' },
      { en: 'Let us help our friend!', tr: 'Arkadaşımıza yardım edelim!' },
    ],
  },
  {
    id: 'emotion_mirror',
    titleTr: 'Ayna Duygu Oyunu',
    titleEn: 'Emotion Mirror Game',
    duration: '4 dk',
    ageRange: '3–6 yaş',
    howToPlayTr: [
      'Karşılıklı oturun. Ebeveyn bir duyguyu yüz ifadesiyle canlandırır (mutlu, şaşkın, uykulu, cesur).',
      'Çocuk aynadaki gibi taklit eder ve duygunun adını hem Türkçe hem İngilizce söyler.',
      'Bitişte “Umi ile 3 Nefes Balonu” yaparak oyunu sakinleştirerek kapatın.',
    ],
    samplePrompts: [
      { en: 'I feel happy!', tr: 'Mutlu hissediyorum!' },
      { en: 'I am surprised!', tr: 'Çok şaşırdım!' },
      { en: 'I feel calm now!', tr: 'Şimdi sakinim!' },
    ],
  },
]);

function loadImageSafe(src) {
  return new Promise((resolve) => {
    if (!src || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * %100 cihazda çalışan 1080×720 Resimli Kitap Haftalık Hatıra Kartı (PNG data URL) üretir.
 * @param {{
 *   childName?: string,
 *   creations?: { wordEn: string, wordTr: string, dominantColors?: string[], svgDataUrl?: string }[],
 *   dinnerCard?: { valueTr: string, tableQuestionTr: string, chunkEn: string },
 *   completedTalesCount?: number,
 *   leavesCount?: number
 * }} [options]
 * @returns {Promise<string | null>}
 */
async function renderWeeklyKeepsakeCanvas({
  childName = 'Minik Sanatçı',
  creations = [],
  dinnerCard = {
    valueTr: 'Paylaşma',
    tableQuestionTr: 'Bugün sevdiğin bir şeyi biriyle paylaşsan ne seçerdin?',
    chunkEn: 'Let us share!',
  },
  completedTalesCount = 3,
  leavesCount = 5,
} = {}) {
  if (typeof document === 'undefined') return null;

  const cv = document.createElement('canvas');
  cv.width = 1080;
  cv.height = 720;
  const ctx = cv.getContext('2d');
  if (!ctx) return null;

  // 1. Warm storybook paper backdrop
  ctx.fillStyle = '#FFF9EE';
  ctx.fillRect(0, 0, 1080, 720);

  // Decorative outer frame
  ctx.strokeStyle = '#3D322C';
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 26, 26, 1028, 668, 28);
  ctx.stroke();

  ctx.strokeStyle = '#E8DAC2';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 40, 40, 1000, 640, 22);
  ctx.stroke();

  // 2. Header band
  ctx.fillStyle = '#24305E';
  ctx.font = '700 36px Outfit, sans-serif';
  ctx.fillText('Boya Duy Söyle · Haftalık Hatıra Kartı', 70, 104);

  ctx.fillStyle = '#6B5B53';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `${childName} · ${completedTalesCount} etkileşimli masal · ${leavesCount} İyilik Ağacı yaprağı`,
    70,
    138,
  );

  // 3. Up to 3 painted creations gallery frames (embedded real SVG data URLs!)
  const showcase = creations.slice(0, 3);
  const loadedImgs = await Promise.all(showcase.map((c) => loadImageSafe(c.svgDataUrl)));

  for (let i = 0; i < 3; i++) {
    const bx = 70 + i * 320;
    const by = 170;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, bx, by, 296, 236, 20);
    ctx.fill();
    ctx.strokeStyle = '#E8DAC2';
    ctx.lineWidth = 3;
    ctx.stroke();

    const item = showcase[i];
    const img = loadedImgs[i];
    if (item && img) {
      ctx.drawImage(img, bx + 58, by + 14, 180, 180);
      ctx.fillStyle = '#24305E';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      const label = `${item.wordTr} · ${item.wordEn}`;
      ctx.textAlign = 'center';
      ctx.fillText(label, bx + 148, by + 216);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Yeni boyama eseri burada', bx + 148, by + 124);
      ctx.textAlign = 'left';
    }
  }

  // 4. Learned English Chunks box
  ctx.fillStyle = '#FEF3C7';
  drawRoundedRect(ctx, 70, 430, 940, 96, 18);
  ctx.fill();
  ctx.fillStyle = '#24305E';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Bu Haftanın İngilizce Kalıpları', 96, 466);

  const chunks = [
    dinnerCard.chunkEn,
    'I feel calm now!',
    'Good night, Umi!',
    ...showcase.map((c) => `${c.dominantColors?.[0] || 'colorful'} ${c.wordEn}`),
  ]
    .filter(Boolean)
    .slice(0, 6)
    .join('   ·   ');
  ctx.fillStyle = '#57463E';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(chunks, 96, 502);

  // 5. Evening Dinner Table Note
  ctx.fillStyle = '#ECFDF5';
  drawRoundedRect(ctx, 70, 544, 940, 96, 18);
  ctx.fill();
  ctx.fillStyle = '#065F46';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Akşam Sofrası Sohbeti · Değer: ${dinnerCard.valueTr}`, 96, 580);
  ctx.fillStyle = '#1E293B';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`“${dinnerCard.tableQuestionTr}”`, 96, 614);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Reklamsız · %100 cihazda güvenle üretildi · Boya Duy Söyle', 70, 668);

  return cv.toDataURL('image/png');
}

if (typeof window !== 'undefined') {
  window.BDS_COPLAY_KEEPSAKE = {
    COPLAY_GAMES,
    renderWeeklyKeepsakeCanvas,
  };
}

})();

window.BDS_SCENES=Object.assign(window.BDS_SCENES||{},{"terrarium":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\" width=\"800\" height=\"500\" role=\"img\" aria-label=\"Benim Canlı Teraryumum Sahnesi\">\n  <defs>\n    <linearGradient id=\"terSky\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-sky-top, #C2E6FF)\"/>\n      <stop offset=\"60%\" style=\"stop-color: var(--bds-sky-mid, #EAF7FF)\"/>\n      <stop offset=\"100%\" style=\"stop-color: var(--bds-sky-bottom, #FFF9EE)\"/>\n    </linearGradient>\n    <radialGradient id=\"terSun\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n      <stop offset=\"0%\" stop-color=\"#FFF7C2\"/>\n      <stop offset=\"55%\" stop-color=\"#F8C957\" stop-opacity=\"0.45\"/>\n      <stop offset=\"100%\" stop-color=\"#F8C957\" stop-opacity=\"0\"/>\n    </radialGradient>\n    <linearGradient id=\"terHillFar\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-far, #B8D9B5)\"/>\n      <stop offset=\"100%\" stop-color=\"#8AB98D\"/>\n    </linearGradient>\n    <linearGradient id=\"terHillNear\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" style=\"stop-color: var(--bds-hill-near, #88C08E)\"/>\n      <stop offset=\"100%\" stop-color=\"#5E9967\"/>\n    </linearGradient>\n    <linearGradient id=\"terPond\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#A4DCF9\"/>\n      <stop offset=\"55%\" stop-color=\"#68B5E8\"/>\n      <stop offset=\"100%\" stop-color=\"#4893C8\"/>\n    </linearGradient>\n    <linearGradient id=\"terPath\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#F7E8CC\"/>\n      <stop offset=\"50%\" stop-color=\"#FFF7E5\"/>\n      <stop offset=\"100%\" stop-color=\"#F0DBB6\"/>\n    </linearGradient>\n    <linearGradient id=\"terCoral\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#F79386\"/>\n      <stop offset=\"100%\" stop-color=\"#DF5F53\"/>\n    </linearGradient>\n    <linearGradient id=\"terWood\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#DFAA74\"/>\n      <stop offset=\"100%\" stop-color=\"#A8713E\"/>\n    </linearGradient>\n  </defs>\n\n  <!-- 1. GÖKYÜZÜ BÖLGESİ (Sky Zone) -->\n  <rect width=\"800\" height=\"500\" fill=\"url(#terSky)\"/>\n  <circle cx=\"116\" cy=\"84\" r=\"68\" fill=\"url(#terSun)\"/>\n  <circle cx=\"116\" cy=\"84\" r=\"28\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n\n  <!-- Yumuşak bulutlar -->\n  <path d=\"M224 88 C224 72 244 64 258 72 C268 56 298 56 308 72 C324 68 340 78 338 92 C336 104 324 108 310 108 L244 108 C230 108 224 100 224 88 Z\"\n        fill=\"#FFFDF7\" stroke=\"#3D322C\" stroke-width=\"2\" stroke-opacity=\"0.24\"/>\n  <path d=\"M482 76 C482 62 498 54 512 62 C522 48 548 48 558 62 C572 58 584 68 582 80 C580 90 568 94 556 94 L498 94 C488 94 482 86 482 76 Z\"\n        fill=\"#FFFDF7\" stroke=\"#3D322C\" stroke-width=\"2\" stroke-opacity=\"0.24\"/>\n\n  <!-- Sağ üstten sarkan ağaç dalı (Rüzgar Çanı tutucusu) -->\n  <path d=\"M800 38 C744 48 706 64 654 74 C644 76 646 88 660 88 C706 86 752 74 800 66 Z\"\n        fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n  <path d=\"M724 58 C714 34 744 24 756 44 C762 54 744 64 724 58 Z\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n  <path d=\"M674 68 C662 48 688 38 700 54 C706 64 690 72 674 68 Z\" fill=\"#9CD197\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n\n  <!-- 2. ÇAYIR & PATİKA BÖLGESİ (Meadow & Path Zone) -->\n  <path d=\"M0 248 C156 196 310 218 462 238 C608 258 706 206 800 224 L800 500 L0 500 Z\"\n        fill=\"url(#terHillFar)\"/>\n  <path d=\"M0 296 C180 264 352 292 522 276 C654 264 736 278 800 270 L800 500 L0 500 Z\"\n        fill=\"url(#terHillNear)\"/>\n\n  <!-- Kıvrımlı bahçe patikası -->\n  <path d=\"M62 390 C166 362 244 374 328 346 C408 320 472 308 552 320\"\n        fill=\"none\" stroke=\"url(#terPath)\" stroke-width=\"34\" stroke-linecap=\"round\"/>\n  <g fill=\"#E6D2B2\" opacity=\"0.85\">\n    <ellipse cx=\"144\" cy=\"374\" rx=\"9\" ry=\"5\"/>\n    <ellipse cx=\"222\" cy=\"368\" rx=\"10\" ry=\"5\"/>\n    <ellipse cx=\"308\" cy=\"350\" rx=\"9\" ry=\"5\"/>\n    <ellipse cx=\"426\" cy=\"322\" rx=\"10\" ry=\"5\"/>\n  </g>\n\n  <!-- 3. SİHİRLİ GÖLET BÖLGESİ (Magic Pond Zone) -->\n  <path d=\"M402 418 C402 368 492 350 584 362 C674 374 714 422 666 458 C616 492 468 486 422 454 C408 444 402 432 402 418 Z\"\n        fill=\"url(#terPond)\" stroke=\"#3D322C\" stroke-width=\"3.2\"/>\n  <path d=\"M456 410 Q482 402 508 410 M576 446 Q604 438 632 446\" fill=\"none\" stroke=\"#FFF9EE\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n  <!-- Nilüfer yaprakları -->\n  <ellipse cx=\"458\" cy=\"442\" rx=\"22\" ry=\"11\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n  <ellipse cx=\"642\" cy=\"396\" rx=\"18\" ry=\"9\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.4\"/>\n\n  <!-- Sihirli Sulama Kabı ile açacak çiçekler (#terrarium-bloom-layer) -->\n  <g id=\"terrarium-bloom-layer\">\n    <g transform=\"translate(152 444)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#F07468\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#F07468\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#F07468\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#F07468\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n    <g transform=\"translate(264 452)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#FFF9EE\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#FFF9EE\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#FFF9EE\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#FFF9EE\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n    <g transform=\"translate(724 446)\">\n      <path d=\"M0 16 L0 0\" stroke=\"#589361\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n      <circle cx=\"-6\" cy=\"-2\" r=\"5\" fill=\"#A68CE0\"/><circle cx=\"6\" cy=\"-2\" r=\"5\" fill=\"#A68CE0\"/>\n      <circle cx=\"0\" cy=\"-8\" r=\"5\" fill=\"#A68CE0\"/><circle cx=\"0\" cy=\"4\" r=\"5\" fill=\"#A68CE0\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"4\" fill=\"#F8C957\"/>\n    </g>\n  </g>\n\n  <!-- 4. BOYALI ESERLERİN YAŞADIĞI KATMAN -->\n  <g id=\"terrarium-creatures-layer\" data-magic-loop=\"paintedCreations\"></g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 1: SİHİRLİ SULAMA KABI (#care-watering-can)   -->\n  <!-- ========================================================= -->\n  <g id=\"care-watering-can\" data-care-item=\"watering_can\" cursor=\"pointer\" transform=\"translate(46 376)\">\n    <ellipse cx=\"44\" cy=\"64\" rx=\"34\" ry=\"8\" fill=\"#3D322C\" opacity=\"0.16\"/>\n    <!-- Kulp -->\n    <path d=\"M18 24 C-4 24 -2 54 20 52\" fill=\"none\" stroke=\"#3D322C\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <!-- Gövde -->\n    <path d=\"M18 20 L66 20 L62 60 C50 64 34 64 22 60 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n    <!-- Ağızlık -->\n    <path d=\"M64 46 L94 22 L98 28 L66 54 Z\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n    <ellipse cx=\"98\" cy=\"24\" rx=\"7\" ry=\"10\" transform=\"rotate(-32 98 24)\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <!-- Yıldız detayı -->\n    <path d=\"M42 32 L44 38 L50 39 L45 43 L46 49 L42 45 L38 49 L39 43 L34 39 L40 38 Z\" fill=\"#FFF7C2\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 2: MEYVE SEPETİ (#care-fruit-basket)          -->\n  <!-- ========================================================= -->\n  <g id=\"care-fruit-basket\" data-care-item=\"fruit_basket\" cursor=\"pointer\" transform=\"translate(298 392)\">\n    <ellipse cx=\"46\" cy=\"62\" rx=\"40\" ry=\"9\" fill=\"#3D322C\" opacity=\"0.16\"/>\n    <!-- Sepet sapı -->\n    <path d=\"M18 32 C22 2 70 2 74 32\" fill=\"none\" stroke=\"#8C5E3C\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <!-- Meyveler -->\n    <circle cx=\"32\" cy=\"28\" r=\"12\" fill=\"url(#terCoral)\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <circle cx=\"52\" cy=\"24\" r=\"12\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <circle cx=\"64\" cy=\"30\" r=\"10\" fill=\"#7FB685\" stroke=\"#3D322C\" stroke-width=\"2.6\"/>\n    <!-- Örgü sepet -->\n    <path d=\"M12 32 L80 32 L72 60 C56 64 36 64 20 60 Z\" fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n    <path d=\"M16 44 L76 44 M20 54 L72 54\" stroke=\"#3D322C\" stroke-width=\"2.2\" opacity=\"0.45\"/>\n  </g>\n\n  <!-- ========================================================= -->\n  <!-- BAKIM ÖĞESİ 3: RÜZGAR ÇANI (#care-wind-chime)             -->\n  <!-- ========================================================= -->\n  <g id=\"care-wind-chime\" data-care-item=\"wind_chime\" cursor=\"pointer\" transform=\"translate(662 72)\">\n    <!-- Asma ipi ve ahşap başlık -->\n    <path d=\"M34 0 L34 18\" stroke=\"#3D322C\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    <path d=\"M8 22 C24 12 44 12 60 22 C44 28 24 28 8 22 Z\" fill=\"url(#terWood)\" stroke=\"#3D322C\" stroke-width=\"2.8\"/>\n    <!-- Renkli çan boruları -->\n    <rect x=\"14\" y=\"28\" width=\"8\" height=\"36\" rx=\"4\" fill=\"#F07468\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"26\" y=\"28\" width=\"8\" height=\"46\" rx=\"4\" fill=\"#F8C957\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"38\" y=\"28\" width=\"8\" height=\"42\" rx=\"4\" fill=\"#68B5E8\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <rect x=\"50\" y=\"28\" width=\"8\" height=\"34\" rx=\"4\" fill=\"#A68CE0\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <!-- Alt yıldız sarkaç -->\n    <path d=\"M34 74 L34 86\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n    <path d=\"M34 84 L36.5 91 L44 92 L38 96.5 L39.5 104 L34 99.5 L28.5 104 L30 96.5 L24 92 L31.5 91 Z\"\n          fill=\"#FFE066\" stroke=\"#3D322C\" stroke-width=\"2.2\"/>\n  </g>\n</svg>"});
