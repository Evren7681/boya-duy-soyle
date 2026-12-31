# ROADMAP.md: profesyonelleşme yol haritası

> Hedef: Google Play ve App Store'da öne çıkan, reklamsız, adil ücretli, 3–7 yaş için Türkçe–İngilizce sanat, hikâye, değer ve
> duygu düzenleme dünyası. İlkeler: `CLAUDE.md`. Güncel durum: `HANDOFF.md`.
> Ses dosyası üretimi, TTS ince ayarı ve mağaza paketlemesi **Faz 3'ün sonuna** bırakıldı.

## Faz 1: Sağlam temel (mimari + güven)

Amaç: sonraki her özelliğin üstüne güvenle kurulacağı zemin; ebeveyn güveni kodda garanti altında.

- [x] **Hak ve özellik bayrağı katmanı** (`.62`) (`haklar.js`): `Haklar.var('aile')`, `Bayrak.acik('x')`; `tiers.js` buraya bağlanır, kapalı kalır.
      Kural testle korunur: çocuk ekranlarında fiyat, satın alma, kilit simgesi yok; kilitli içerik çocuğa hiç görünmez.
- [x] **Ebeveyn köşesinde "Aile paketi" bilgi sayfası** (`.66`) (bayrak kapalıyken görünmez): ne ücretsiz, ne ücretli, nasıl iptal edilir: şeffaf taslak.
- [x] **Görsel yuva kayıt defteri** (`.62`, `npm run studio:durum`): tüm görsel yuvaları (anahtar, boyut, yedek SVG) tek listede; `npm run studio:durum` hangi yuvanın
      stüdyo görseliyle, hangisinin yedekle çalıştığını raporlar. Her drop için `INTEGRATION_CONTRACT.md` şablonu.
- [x] **Boyama araç çubuğu 3–4 yaş** (`.62`): Geri al, Silgi, Baştan × 96 px (telefonda Geri al + Silgi).
- [~] **app.js'i bölme:** 1. adım `.73`: kabuk (`kabuk.js` + `BDS_APP` köprüsü). Sonra: ekran kayıt defteri (`ekran.js`: aç/kapat/geri), sonra ekranlar tek tek modüle (önce Garaj, Terzi, Teraryum).
      Her taşımada davranış aynı kalır; testler kanıtlar.
- [ ] **Performans bütçesi:** düşük güç modu (eski telefonda doku/parçacık azalır), açılış süresi ve çizim karesi testte izlenir.
- [ ] **Gizlilik ve veri sayfası:** mağaza "veri güvenliği" formuna birebir uyan sade metin (hiç veri toplamıyoruz → bunu kanıtlayan test).

## Faz 2: Oyun derinliği (çekirdek döngü)

Amaç: Boya/Tasarım → Teraryum/Pist → Etkileşimli Masal → Sanat Duvarı döngüsü kesintisiz, şaşırtıcı, tekrar oynanır.

- [x] **Garaj bakım zinciri** (`.62`): köpürt → durula → kurula → tamir, her aleti İngilizce adıyla bul.
- [x] **Terzi & Kuaför bakım zinciri** (`.66`): yıka → kurut → tara → giydir; garajdaki kalıp ortak modüle taşınır.
- [x] **Kelime = anahtar** (pistte `.55`'ten beri; atölyelerde Kelime Sandığı `.81`): atölyelerde ve pistte engeli İngilizce kelime açar (masal kapısındaki `gatePlan` deseni yaygınlaşır).
- [x] **Yaşa göre otomatik zorluk** (`.74`: Kuaför, Garaj, Pist; oyunlarda `.48`'den beri): seçenek sayısı, kelime kalıbı uzunluğu, ipucu sıklığı çocuğun başarısına göre sessizce ayarlanır.
- [ ] **Pist:** garajda yapılan araç pistte koşar; engelleri kelimeyle açar; kaybetmek yok, varış her zaman kutlanır.
- [x] **İçerik dengesi** (`.79`: 9 / 10 / 20): şarkı, dinleme hikâyesi, konuşma kartı sayıları artar: metin + `say()`, yeni ses dosyası yok.
- [~] **5–7 yaş meydan okuması:** `.74` Usta Görevleri (3 görev). Sırada: "Usta görevleri" (çok adımlı tasarım, kendi masalını dallandırma), bebeksi hissi azaltan görünüm.

## Faz 3: Hikâye ve ebeveyn deneyimi, sonra mağaza

- [ ] **Etkileşimli masal kalitesi:** dallanan seçimler, çocuğun eseri masalda kahraman olur, değer kazanımı masal sonunda sorusuz pekişir.
- [x] **Akşam ritüeli** (`.73`): Umi'yi Uyut + bugünün kelimeleri + dostların iyi geceleri + Sofra Kartı tek akışta; ebeveyne 15 saniyelik "bugün ne öğrendi" özeti.
- [x] **Ebeveyn ilk 15 saniye** (`.66`): ilk açılışta değer önerisi (reklamsız, takipsiz, sakin) 3 kartta.
- [ ] **Ücret açılışı:** hak katmanı açılır, mağaza abonelik/tek seferlik paket, yalnız ebeveyn kapısı arkasında.
- [ ] **En son:** seslendirme / ses dosyaları, TTS ince ayarı, APK/AAB, mağaza görselleri ve metinleri.

## Tamamlananlar (özet)

- `.43–.50`: yaşayan harita, sıfır zaman baskısı, Bitti döngüsü, İyilik Ağacı, ekran dışı görevler, damgalar.
- `.51–.53`: Yaşayan Kasaba, Magic Loop, Canlı Teraryum, 20 etkileşimli masal, Bobo'yu Uyut, Duygu Pusulası, Sofra Kartı.
- `.55–.57`: canlı çizim tahmini, Anlat-Çiz, kelime kilitli engel, Masal Terzisi & Kuaför, Sihirli Garaj.
- `.58–.60`: stüdyo görsel hattı (`varlik.js` çözücü + yedek SVG), drop-01, Söyle halkası, paralel test.
- `.61`: Büyük parmaklar (3–4 yaşta 96 px).
- `.62`: Sprint 1 "Sağlam temel": hak katmanı, görsel yuva kaydı, 3–4 yaş boyama araçları, garaj bakım zinciri, Gölge Parmak, Eserin Yolculuğu.
- 2026-12-17: kalıcı hafıza (CLAUDE.md, HANDOFF.md, ROADMAP.md).
- `.77`: Sprint 8: Hazinem (ödüller tek yerde), ayarlar katlanır, Aile Masal Sesi, İkizlerin Haftalık Mektubu, mağaza öncesi taslak + test.
- `.78`: Sprint 9: Masallar raf çipleri, Hazinem sayaçsız, Deneme haftası + `docs/DENEME-AILELERI.md`, Rehberin Rüyası, Aile Telsizi.
- `.79`: Sprint 10: içerik dengesi (9 şarkı, 10 hikâye, 20 konuşma kartı), hareketli şarkı yazı hatası, Uyuyan Teraryum, Hediye Çizim, bölmeye hazırlık testi.
- `.80`: Sprint 11: app.js dış bloğu kaldırıldı; oyun dünyaları `dunyalar.js`'e ayrıldı ve gecikmeli yükleniyor.
- `.81`: Sprint 12 + Stüdyo 43–57: 15 v2 kit (boşta yüklenir, `kitler.js`), Kelime Sandığı, Müzik/Masal Ustası, iz kapıları, Gölge Tiyatrosu, Hikâye Zarı.
- `.82`: Açılış hafifletme (ekran-özel paketler `studio-paketler-1b.js`'e, açılış ~%5 hafif) + Stüdyo 58–72: 19 dünyada kelime rafları, kardan adam giydirme, aile yıldız kavanozu, başarı belgesi.
- `.83`: Masal motoru ve ebeveyn kart modülleri `paket-masal.js`'e (açılışta değil); Stüdyo 73–87: Oyunlar'da 15 Keşif Odası + Masal Kurucu.
- `.84`: Keşif Odaları'nda 4 mini oyun (İtfaiye, Çömlekçi, Çiçekçi, Arı Kovanı); Stüdyo 88–96 ile 24 oda.
- `.85`: Keşif Odaları 4 köşede (27 oda); 3 yeni oyun (Çiftçi Pazarı sayma, Müzik Kutusu ezgi, Guguklu Saat); Stüdyo 97–100.
- `.86`: 3 yeni oyun (Kâğıt Gemi notaları, Kurabiye ikramı, Kar Küresi); Stüdyo 101–109 ile 36 oda.
- Sprint 0 (yeni plan): `content/catalog.json` (582 etkinlik, MEB alanı + yaş + kelime etiketli), yaşa göre çekirdek kelime listesi (`words.json` / `words.csv`).
- `.87` Sprint 1 (yeni plan): gezinti testi (352 açılış, 0 bulgu), kırpılma 706→0, Bitti/pasif düğme, ortak 🔊 TR/EN, tek veri kaynağı (SAYAC), geçişler <300 ms (4× CPU), sürümlü çevrimdışı önbellek, Studio ZIP içe aktarma aracı.
- `.88`: Studio ZIP S3–S6 içe aktarıldı (129 dosya, kataloglar); S6'nın 8 boyama sayfası uygulamada (yaşa göre kolay/orta).
- `.89` Sprint 2 (premium boyama): Studio S1+S2 140 sayfa (toplam 148), yaşa göre zorluk + ebeveyn ayarı, iki parmakla yakınlaştırma, sihirli fırçalar, parmakla boyamada ölçek düzeltmesi. Açık: 14 renk palet kararı.
- `.90` Sprint 3: kasaba haritası ana ekran (6 bina = 6 kapı, Umi durakta, akşam tonu, vitrinde eser), 3–4 yaşta alt çubuk yok, kaşif hitabı, ilk oturum, esnaf karakterleri, kasaba çıkartmaları, ebeveyn 4 sekme; Studio S7–S9 (+36 boyama). Açık: tek ödül dili (yıldız sayıları), 14 renk palet.
- `.91` Sprint 4: tema motoru (JSON → temalar.js), Okyanus + Dinozor haftaları (haftalık dönüş, ebeveyn sabitler), 6 etkinlik (4 mevcut + Ağla Topla + Gölge), Kelime Albümü (aralıklı tekrar aşamaları), şişede mektup, evde tema avı.
- `.92` Sprint 5: cihazda çizim tanıma (20 şekil), Kahramanım (kostüm/kendi resmi + ad; kasaba + masal), Sahne/drama (3 sahne, yaşa göre replik, hareket, ebeveyn izinli ses kaydı), Çiz bakalım, Umi çiziyor, kahramanın günlüğü; Studio S10–S11 (+32 boyama, +3 fırça).
- `.93`–`.98` Sprint 6–11: Keşif Merkezi, Kukla, Verilerim; 9 Kasaba Atölyesi; ana ekran rafı; hızlı açılış (ertelenen modüller, ilk stil dosyası, açılış resmi, cihaz sağlık kartı).
- `.129` flow-3d: Google Flow 3D paketi (Masal Kasabası, oda sahneleri, 9 canlı karakter, olay hareketleri, masal/oda/uyku sahneleri, çevrimdışı video) + Studio S40–S43 (860 sayfa, 34 Keşif odası).
- `.138` (2026-12-31) Görselleştirme turu: Flow 2. tur (518 resim: kelimeler, kostümler, atölye odaları, dünyalar, Harita, oyun parçaları, kukla rafı) ve Stitch 3. tur düzenleri.
- `.137` (2026-12-30) Sprint 44: Harita H1 (3D kasaba üstte, etiketler, yatay düzen), 3D menü ikonları, fırın zemini, Umi'nin mesleği, Kim söyledi? 2. seviye, test kararlılığı.
- `.136` (2026-12-30) flow-gorseller ikinci birleşme: Flow adımları 7–23 (kart resimleri, kelime resimleri, duygu yüzleri, oyun dünyası zeminleri, mini hikâye ve bölüm kapakları), mevsimlik kasaba sokağı, Stitch düzeni; Harita'da Umi düğmeleri kapatmaz.
- `.134` Sprint 43: Kelime Rafım kasaba rafı, kardeşler arası teşekkür, ana ekranda en çok 2 kasaba/kardeş kartı, Kim söyledi? oyunu, ebeveyn mutfak kartı.
- `.133` Sprint 42: masalda Sen söyle (ortak düğme), haftalık raporda kasaba, akşam kasaba kelimesi, kardeşe dost hediyesi.
- `.132` Sprint 41: ebeveyn Kasabada öğrendikleri kartı, Sen söyle (5–7), her gün farklı Kasaba Turu, dostun selamı (ertesi gün), dost tekerlemesi.
- `.131` Sprint 40: Paylaşan Umi (kanguru), Dinozor Vadisi + Pip'in Doğum Günü masalları, canlı karakterler kelime öğretir, Kasaba Turu, Kasaba Dostlarım kartları, test kararlılığı.
- `.128` Sprint 39: Studio S34–S39 (120 boyama sayfası, Keşif'e 6 yeni oda, yeni dünyalar şeridi), "Kâğıt Tekne Yolculuğu" masalı, akşam fener yürüyüşü, piknik sepeti + ebeveyn kartı; azaltılmış hareketle test ölçümü.
- `.127` Sprint 38: Keşif odalarında "Umi soruyor" dinle-bul oyunu ve oda gezgini, ebeveyne Keşif kartı, Studio şartnamesi ve içe aktarma raporunda aykırılar; test sürelerinin ölçümü.
- `.126` Sprint 37: Studio S24–S33 (200 boyama sayfası, 6 Keşif odası), boyama "Yeni!" rafı, boyadıkça çıkartma, ebeveyn "Bu ay yeni" ve ertesi gün öneri; Studio adlarındaki zorluk etiketi ve üretim numaraları temizlendi.
- `.125` Sprint 36: kardeşe resimli (sessiz) selam ve cevap verme, ebeveyne selamları görme/silme/kapatma ve yazdırılabilir "Aile haftamız" kartı; test takımı 18:20 → 16:35 dk; kartlar tam stil gelince çiziliyor.
- `.124` Sprint 35: aile masalı her hafta yeni bir olayla (piknik, kayıp top, yağmurlu gün), masal sonu kelime sorusu, kelimeler iki çocuğa, kardeşe 3 saniyelik sesli selam (yalnız cihazda, 3 günde silinir), ebeveyne haftanın aile sorusu; uzun iki test ikiye bölündü.
- `.123` Sprint 34: iki kardeşin kahramanıyla aile masalı (sıra rozeti), birlikte okuyunca ortak çıkartma, ebeveyne kahraman kartları anahtarı ve aile boyama sayfası; kahraman modüllerinin ortak yardımcıları tek dosyada.
- `.122` Sprint 33: kardeşlerin kahramanları defterde, kardeşin kahramanına hediye çizip ertesi gün teşekkür, ana ekranda en çok 2 kahraman kartı, ebeveyne ailenin kahramanları; eski 10 oyun da ayrı dosyada.
- `.121` Sprint 32: Hazinem'de Kahraman defteri (anılar, kelimeyi dinle/söyle, başka masal), ebeveyne kahraman defteri sayfası; 13 yeni oyun ayrı dosyada.
- `.120` Sprint 31: kahramana çizilen hediye uyku ekranında, Sanat Duvarı'nda şerit, ertesi sabah kahramanın teşekkürü, ebeveyne kahramanın haftası; ebeveyn paneli ayrı dosyada (açılış aynı).
- `.119` Sprint 30: sevilen kahraman ana ekranda odaya çağırır, boyanınca kart "You painted the fox!" olur, 5–7 yaşta kahramana hediye çizimi, ebeveyne akşam oyunu; masal motoru ayrı dosyada (açılış aynı).
- `.118` Sprint 29: sevilen kahraman uyku ekranında, boyama ekranında ("Paint your fox!"), Kelime Rafım'da kalp ve ebeveyne yazdırılabilir boyama sayfası; 22 oda oyunu ayrı dosyaya taşındı.
- `.117` Sprint 28: masal kapağında sevilen kahramanın selamı, ebeveyn "Bu hafta"da ilerleme satırı, 5–7 yaşta Umi'nin sorusuna sesle cevap, Hazinem'de haftanın favorisi.
- `.116` Sprint 27: Keşif'te 8 odada daha ikinci zorluk (5–7), takımyıldıza ad verme, kardeşin ezgisi uyku ekranında, masal sonunda Umi'nin "Who did you like?" sorusu, deneme özetinde günlük kayıt.
- `.115` Sprint 26: ebeveyn "Bu hafta" kutusu + katlanır haftalık kartlar, 5–7 yaşta Keşif'te ikinci zorluk, oda sonunda Umi'nin "Hangisini sevdin?" sorusu, rüzgâr çanında kendi ezgisi (uyku ekranında çalar), aile deneme rehberi + davet metni.
- `.114` Sprint 25: ana ekranda Umi'nin oda önerisi (kardeşin odası önce), Benim Haftam'da oda sayfaları, Hazinem'de Keşif pasaportu (yalnız kazanılan damgalar).
- `.113` Sprint 24: Keşif'te 9 yeni mini oyun (101–109; toplam 22), ebeveyn "Haftanın kartları" (kamp, tren bileti, marangoz, yaprak defteri), uyku göğünde haftanın bütün takımyıldızları, oda kelimesi Kelime Rafım'a ve akşam sohbet sorusuna.
- `.112` Sprint 23: Keşif'te 3 yeni mini oyun (Uçurtma, Kâğıt Tekne, Yıldızlı Kamp), kardeşin teknesi, ebeveyn Yıldızlı Kamp hatıra kartı, uyku ekranında çocuğun takımyıldızı; açılış 1199 KB (acilis-ek.js).
- `.111`: Studio paketleri 110–112, Keşif'e 3 yeni oda (39 oda): Uçurtma Tepesi, Kâğıt Tekne Yolculuğu, Yıldızlı Kamp.
- `.110` Sprint 22: açılış ölçüldü ve yayın paketinde app.js bölündü (1679 → 1297 KB), kitapta kelime avı + Kelime Rafım büyüteci, kardeşe sevgi kalbi, kardeş sabahı şeridi.
- `.109` Sprint 21: masalda kelimeye dokun (3–4 yaşta resme), kelime avı, kardeşten teşekkür çizimi + ana ekran zarfı + Hazinem teşekkür duvarı. Açılış ayırma ertelendi.
- `.108` Sprint 20: kardeşe hediye kitap, dokunulabilir kelimeler (3–4 yaşta resme dokun), en sevilen sayfa kapak olur, uyku öncesi kitap sayfası, yatay kitap rafı. Açılış ayırma ertelendi (1679 KB).
- `.107` Sprint 19: Benim Haftam yazdır / resim, dolu kavanoz rafı ve kutlama, Sen de oku (çocuğun sesi, ebeveyn izniyle), kardeş bilmecesi, teraryum sahneleri gecikmeli (1679 KB), kahraman testi sağlamlaştı.
- `.106` Sprint 18: Benim Haftam kitabı (Kütüphane'de Benim kitaplarım rafı), bilmeceye Postane/Şenlik/Kütüphane/boyama anıları, Bilmece kavanozu, akşam bilmecesi, ebeveynin seçtiği Bugün için kapıları, açılış 1698 KB.
- `.105` Sprint 17: atölye kapıları (3–4 yaşta Bugün için 4 kapı, önerilen oda, yeni oda daveti), Kasaba Bilmecesi (çocuğun anısından günlük soru), Aile Görev Kartı, Masallar geçişi hızlandı, açılış 1722 KB, ad çakışması bekçisi.
- `.104` Sprint 16: Şenlik Meydanı, Oyuncak Tamiri + teşekkür kitabı, kardeş mektubu, aylık mektupta yeni atölyeler, çevrimdışı modül denetimi.
- `.103` Sprint 15: Doğa Fotoğrafçısı, Mektup Yaz + ertesi gün zarf, Kasaba Günlüğü, Birlikte Oku (ailenin sesi), yeni kuklalar, 400 boyama tacı.
- `.102` Sprint 14: Studio S18–S23 (460 boyama, 59 kostüm), Keşif 18 oda + kapı ızgarası, Müze / Postane / Kütüphane atölyeleri.
- `.101`: Kelime Rafım (bütün kelimeler, nerede duyduğuna göre süzgeç) + ebeveyne aylık mektup (üç kart, yazdır, resim olarak kaydet).
- `.100` Sprint 13: Umi'nin Boya Dersi (boyamada sulu boya, pastel, kara kalem, keçeli; Umi göstersin), atölye kelimeleri oyunlarda, eski ekranlarda okumadan gezinme, koyu tema gözden geçirme.
- `.99` Sprint 12: erişilebilirlik taraması (axe, bütün çocuk ekranları açık/koyu; 152 → 0 ihlal), atölye kelimeleri aralıklı tekrarda ve Bilgi Yarışması önce onları sorar, yeni ekranlarda işaret parmağı, Kasaba pasaportu, ebeveyne haftalık ev önerisi.
- `.76`: Duygular ekranında tek seçici (Duygu Pusulası) + "Şimdi nasılsın?" döngüsü pusulada.
- `.75`: Sprint 7 sadeleştirme: tek ev düğmesi, 3–4 yaş temizliği (taşma, kilit, ebeveyn düğmeleri, yazı), Oyunlar tek sıra raflar, resimli çıkartma rozeti, Kayıt Stüdyosu (aile sesi + zip + ffmpeg içe aktarma), Aile Deneme Kartı.
- `.74`: Sprint 6: uyarlanır zorluk (Kuaför/Garaj/Pist), Usta Görevleri (5–7), Fener Avı (next to/on/in front of), Aile Kartpostalı, balon ipucu hatası kökten, teraryum.js.
- `.73`: Sprint 5: çocuğu hatırlayan ana ekran (öneri + parlayan kapı + izler), akşam tek akış (dostlara iyi geceler, sofra kartı), Zaman Kapısı, Saklambaç Kardeşler (behind/under/in), açılış ekranı ayarı, kabuk.js (app.js bölmenin 1. adımı), testlerde saat sabit.
- `.72`: uygulama kabuğu (paketler 40–42): 4 zaman dilimli sinematik giriş, yaş dünya kartları, fener kilitli ebeveyn kapısı, 6 portallı Canlı Masal Ana Ekranı + sabit alt çubuk; Bobo → Umi, ikiz kardeş Babi (rehber seçimi).
- `.71`: stüdyo paketleri 37–39: Sıcak Fırın ve Pastane (fırın küreği, hediye kutusu), Spor ve Hareket (puansız, 6 oyun → Dostluk Kupası, su molası), El Sanatları (3 adımda sesli origami); 6 yeni hikâye (toplam 56).
- `.70`: stüdyo paketleri 31–36: Kardan Adam Atölyesi + kış dostları, Kelebek Çayırı (Gözlemle & Bırak), Oyuncakçı & Masal Şatosu (köpük üfleyen ejderha), Kumdan Kale Atölyesi, Pastel Lunapark (Altın Bilet + ödül + fırıldak nefesi), Ağaç Ev Kütüphanesi & Dünya Meydanı; 12 yeni hikâye İngilizce sayfa cümleleriyle (toplam 50).
- `.69`: stüdyo paketleri 22–30: Sabah-Akşam Rutini (madalyon), Oyun Parkı (noktalı sayma + şekil), Doğum Günü (mum üfleme), Doğa Kampı, Gökkuşağı Laboratuvarı (renk karıştırma), Doğa Pasaportu (8 pul) + Uçurtma Tepesi, Dinozor Vadisi, Masal Treni, Bilim Bahçesi; 18 yeni hikâye (toplam 38); oyunlarda Keşif dünyaları başlığı.
- `.68`: stüdyo paketleri 16–21: tek dünya ekranında Orman Müzik Grubu + Bu Kimin Sesi?, Neşeli Mutfak, Kukla Tiyatrosu + Masal Çarkı, Güneşli Çiftlik, Okyanus Altı (6 hazine), Uzay Yolculuğu; 6 şenlik + 6 keşif hikâyesi (toplam 20 canlı hikâye); paket sesleri uygulamanın ses ayarına bağlı; 16–21 gecikmeli yüklenir.
- `.67`: stüdyo paketleri 09–15: 12 organik şablon + Bobo Renk Zarı, Teraryum 2.0 (gündüz/akşam, 3 bakım aracı), duygu hava madalyonları, sofra kart çerçevesi, kitap ikonları, 24 çıkartmalı pano + Resimli Sözlük (masal noktalarından), açılış sahnesi + yaş kartları + kapı çerçevesi + uygulama ikonu (PWA/Android), Meslekler ekranı (8 kostüm, 4 atölye), karakter hareket kiti + gıdıklama, 8 meslek hikâyesi.
- `.66`: Sprint 4: kuaför bakım zinciri + saç boyama (`bakim.js`), pistte gerçek yol, `studio-baglar.js`, ilk 15 saniye kartları + Aile paketi sayfası, Dostların Görevi, mevsim boyaması.
- `.65`: stüdyo kod paketleri 02–08 (4 atmosferli kasaba, macera/uyku sahneleri + Dim-to-Sleep, Terzi Bobo 5 yuva, garaj 3 aşama + köprülü pist, büyüyen ağaç, nefes sahnesi, hatıra çerçeveleri, mevsim katmanı, Pipo/Lulu/Toto).
- `.64`: drop-01 eksik görselleri + drop-02 Uyku Yıldızları (resimli ritüel adımları, Ay Dede uyku masalı, teraryum gece bahçesi).
- `.63`: Paket 01 Bobo: 12 poz + 5 eşya yuvası (outfit, pouch, neck, head, hand) ekranlara bağlandı; dolapta eşya rafı, kesede çocuğun eseri, uyku ritüelinde Bobo.

## Fikir havuzu

- ~~Eserin Yolculuğu~~ (`.62`'de yapıldı: duvarda 🏁 🌿 📖 izleri). Sonraki adım: izlere dokununca o yere gitmek.
- ~~Gölge Parmak~~ (`.62`'de yapıldı). Sonraki adım: harita, terzi ve masal ekranlarına hedef eklemek.
- Aile anlat-çiz için iki kişilik "sıra sende" geçişi; ebeveyn telefonunu ikinci tuval yapma.
- ~~Kardeş profili arası "hediye çizim" gönderme~~ (`.79`'da yapıldı).
- Mevsim ve bayramlara göre haritada sakin süslemeler (geri sayım olmadan).
- ~~Teraryumda canlıların gece uyuması~~ (`.79`'da yapıldı: Uyuyan Teraryum).
