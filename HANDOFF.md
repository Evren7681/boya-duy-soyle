# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-22.82` (açılış hafifletme + Stüdyo paketleri 58–72); 2026-12-22'de yayınlandı, 54 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-22.83` (masal motoru gecikmeli + Keşif Odaları 73–87) |
| **`main` üzerinde** | `.83` (110 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.83` Masal motoru gecikmeli + Stüdyo paketleri 73–87 (Keşif Odaları)**
   - **Masal motoru:** `tools/paket-cevir.mjs` artık `paket.js`'i (araçlar/testler için bütün hâliyle) ve uygulamanın yüklediği iki parçayı üretiyor:
     `paket-acilis.js` (açılışta: tema, Umi çizimi, kasaba, fırçalar, şablonlar, Magic Loop, teraryum, duygu, uyku ritüeli, sahneler) ve
     `paket-masal.js` (oynanabilir masallar, masal sahneleri, masal motoru, sofra kartları, hatıra kartı). `paket-masal.js` `pk1b()` ile
     `studio-paketler-1b.js`'le birlikte sayfa açıldıktan sonra geliyor; Masallar / masal / ebeveyn ekranları onu bekliyor (`pk1bOn` iki dosyayı da arıyor);
     stüdyo masallarının kaydı (`ptRegister`) dosya gelince yapılıyor. Açılış JS (gzip) 546 → 520 KB; .81'e göre toplam ~%10 hafif.
   - **Paket 73–87 (5 zip):** dönüştürücü `window.setTimeout(() => ctx.close())` yazımını da ses kapatma kalıbı sayıyor; 82/85/86/87'nin tarayıcı konuşma işlevleri çıkarıldı (CIKAR).
     Hepsi `studio-paketler-4.js`'te (502 KB; Oyunlar/Masallar ya da ebeveyn paneli açılınca).
   - **Keşif Odaları (`kitler.js` ODA):** Oyunlar ekranında kart → 15 oda (Masal Mutfağı, Masal Kurucu, Büyük Atlas, Minik Veteriner, Yıldız Gözlemevi, Bulut Postanesi,
     Gölge Tiyatrosu, Minik Denizaltı, Macera Çarkı, Minik İtfaiye, Sihirli Çömlekçi, Çiçekçi, Deniz Feneri, Arı Kovanı, Masal Sineması); her odada sahne resmi
     ve kelime rafları (dokununca İngilizcesi, deftere). **Masal Kurucu:** kahraman + yer + eşya seçilir, paket kısa masalı kurar, İngilizcesi okunur.
     Kullanılmayanlar: 75 diploma, 81 altın rozetler (çocuğun gerçek sayılarıyla eşleşmiyor), 82–87 "sahne" etkileşimleri (sonraki turda oyun olabilir).
   - Yeni test: `kesif-odalari` → 110 test.
1. **`.82` Açılışı hafiflet + Stüdyo paketleri 58–72**
   - **Açılış:** `studio-paketler.js`'teki ekran-özel paketler (03a/03b masal sahneleri, 04 terzi, 05 garaj, 06 iyilik ağacı ve nefes, 15 meslek hikâyeleri)
     `studio-paketler-1b.js`'e ayrıldı: sayfa açıldıktan (load) 0,2 sn sonra yükleniyor, açılış bütçesine girmiyor (`acilis` testi); bu ekranlardan biri (tales, ptale, tale, jobs, tailor, garage,
     values, calm, feel, parent) daha önce açılırsa `show()` ve ekranı kuran işlevler (`openTailor`, `openGarage`, `openPtale`, `openPjTale`) dosyayı bekliyor (`app.js pk1b()`).
     `tests/gec-paket.cjs` dosyayı 4 sn geciktirip ekranların paketten sonra çizildiğini denetliyor. Açılış dosyası 95 → 66 KB (gzip); açılıştaki toplam JS ~%5 hafifledi.
     Açılışta kalan paketler zorunlu: giriş/ana ekran (40–42, 12), kasaba (02, 07), Umi/dostlar (01, 08), meslek kaydı (13, 14), boyama şablonları (09), ikonlar (10), çıkartmalar (11).
     Paketsiz testler (`paketler-09-15`, `sprint4`) ayrılan dosyayı da boşaltıyor; `tools/ses-listesi.mjs` üç dosyayı da okuyor.
   - **Paket 58–72 (5 zip):** yalnız `export` eden ES modülleri; `kod-paket-cevir` dışa açılan adları dönüştürmede `window.BDS_PACKNN` nesnesinde topluyor,
     `manifest.json` → `moduleFile`'ı da tanıyor; tırnak içindeki metin ("from the window.") artık window erişimi sayılmıyor; 69 `speakWorldGreeting` çıkarıldı (CIKAR).
     Hepsi `studio-paketler-4.js`'te (265 KB): açılışta da boşta da değil, Oyunlar/Masallar (pk2) ya da ebeveyn paneli / Kim oynuyor açılınca yükleniyor.
     İlk denemede 43–57 ile aynı boşta dosyaya koymuştum; 2. saniyedeki büyük işleme terzi ve oyun testlerini aksattı (çocuk için de kısa takılma) → ayrıldı.
   - **Bağlantılar (`kitler.js` WSH):** 19 dünyada kelime rafları (Oyun Parkı şekiller + renk kavanozları, Rutin, Kütüphane, Çiftlik/Okyanus/Uzay kartları, Kukla, Parti, Dinozor + fosiller,
     Tren, Kamp, Bilim, Hava, Kış, Plaj + kumdan kale, Lunapark, Çayır böcekleri + kâşif çantası, Spor, Oyuncakçı + şato blokları); Kış'ta **kardan adam giydirme**;
     ebeveyn panelinde **aile yıldız kavanozu** (bu cihazdaki tüm profillerin yıldızları, yarışsız) ve **başarı belgesi** (çocuğun adı ve eser/masal sayısı; cihazda kalır);
     "Kim oynuyor?"da kardeş panosu. Kullanılmayanlar: 60 pasaport damgaları, 61 rozet, 63 çizim araçları ve madalyalar, 69 dünya selamları (yabancı dil seslendirme gerektiriyor).
   - **Test dayanıklılığı:** `oyunlar` testi paralel koşuda ara sıra düşüyordu (.80'den beri): başsız tarayıcıda konuşma bazen anında "bitti" sayılıyor, talimat kilidi
     ölçülmeden kalkıyordu. Test artık diğer testler gibi gerçekçi süren (1,5 sn) sahte konuşma kullanıyor; denetlenen davranış aynı. `acilis` bütçesi: JS+CSS 748 KB (sınır 1000).
   - Yeni testler: `paketler-58-72`, `gec-paket` → 109 test.
1. **`.81` Sprint 12 "Meydan okuma ve bağ" + Stüdyo paketleri 43–57**
   - **Paketler 43–57 (zip'ten):** 15 v2 ekran kiti `src/assets-pack/studio-drops/43…57`'ye alındı (zip'teki 01–42 ve paket-2/3 bizdekinden eski; dokunulmadı;
     `android-bridge/` alınmadı). Bu paketlerde `INTEGRATION_CONTRACT.md` yok, `manifest.json` → `module` var: `tools/kod-paket-cevir.mjs` bunu tanıyor, aynı metin
     denetiminden geçiriyor. Denetimden geçmeyen iki parça dönüştürmede çıkarılıyor (`CIKAR`): 46 `playMelodySequence` (zamanlayıcı), 56 `speakBilingualText` /
     `stopStorySpeech` (tarayıcı konuşmasına doğrudan erişim; uygulama kendi `say()`'ini kullanır). Çıktı `studio-paketler-3.js` (244 KB): açılışta değil,
     ~2 sn sonra boşta yükleniyor (`app.js pk3()`, `'bds-pk3'` olayı); kit yoksa ekranlar bugünkü haliyle.
   - **Bağlantılar (`kitler.js`):** 43 Boya ekranında şövale + "Geri al" tüyü · 44 dinleme hikâyesinde sesli oku küresi + sayfa kıvrımı · 45 beceri haritası madalyonları +
     büyüme şeridi · 46 Dinle'de konser sahnesi + ninni kutusu · 47 Nefes balonu ay balonu, Umi'yi Uyut adım çizimleri · 48 Atölye'de Terzi/Garaj kapıları, Sanat Duvarı çerçevesi ·
     49 Terzi/Garaj kelime rafı · 50 Fırın dünyasında kelime rafı · 51 Hazinem'de parlayan sandık · 52 El Sanatları'nda origami kelimeleri · 53 Hazinem'de yaprak/meyve/çiçek çizimleri ·
     54 ebeveyn Sofra Kartı'na günün sohbet kartı (soru + ipucu) · 55 kasaba haritasında mevsim katmanı · 56 Konuş ekranında sesli sözlük (kelime + örnek cümle) · 57 teraryumda 4 büyük bakım düğmesi.
   - **Kelime Sandığı:** Terzi ve Boyama üst çubuğunda günde bir sandık; "Find the …!" (3–4 yaş 2, 5–7 yaş 3 resim); yanlışta yalnız adı; doğruda yıldız. (`meydan.js`)
   - **Yeni ustalıklar:** Müzik Ustası (şarkı → hareketli şarkı → Orman Müzik Grubu), Masal Ustası (masal → Masalını Yap → Sanat Duvarı); ebeveyn "Bu hafta öne çıkanlar"da tamamlanan görevler.
   - **İz kapıları:** Sanat Duvarı'nda resmi açınca 🏁 / 🌿 / 📖 büyük düğmeler; teraryumda eser 4 sn parlar.
   - **Gölge Tiyatrosu (öneri A, Atölye):** eser gölge olur; fener yaklaş/uzaklaş → büyür/küçülür; near/far/big/small deftere.
   - **Hikâye Zarı (öneri B, Dinle):** kahraman + yer + nesne zarı; rehber üç kelimeyi söyler; aileye "telefonu bırakın, birlikte anlatın" ipucu.
   - **Tam takımda yakalanan ve düzeltilenler:** kit dosyası yüklenince açık ekranın yeniden çizilmesi oyun ortasındaki turu sıfırlıyordu (`oyunlar` testi) → artık yeniden çizim yok,
     yalnız süs eklenir; Boya şövalesi 3–4 yaşta resimleri aşağı itiyordu → yalnız 5–7 yaşta ve kısa; boyama "Geri al" simgesi tuval yerleşimini bozuyordu → kaldırıldı;
     uyku ritüelinde stüdyo resmi (drop-02) varsa o kalıyor, kit çizimi yalnız resim yoksa; kelime rafları yana kayan şerit olarak `smoke` listesinde; Kelime Sandığı yalnız tek kelimelik temel sözcükler.
   - **Yapılmayan (dürüst not):** Meslekler kodunu gecikmeli yükleme: yalnız ~8 KB (gzip) ve çok yere bağlı; kazanç %1'in altında olduğu için bırakıldı.
     Açılıştaki asıl büyük parça `studio-paketler.js` (441 KB, paket 01–15 + 40–42 verisi); sıradaki öneri o.
   - Yeni testler: `paketler-43-57`, `kelime-sandigi`, `usta-yeni`, `iz-kapi`, `golge-tiyatro`, `hikaye-zari` → 107 test.
1. **`.79` Sprint 10: "Oyun derinliği"** (mağaza, ses kaydı ve uygunluk işleri kullanıcı kararıyla en sona)
   - **Plandaki 1 ve 2 zaten vardı (dürüst not):** pistte engeller kelimeyle açılıyor (`gatePlan`, 3–4 yaşta 2 seçenek, 5–7 yaşta "a red car" kalıbı, zorluk ayarlı);
     etkileşimli masallarda 5–7 yaşta seçim (`ptChoices`) ve çocuğun boyadığı eser masal kahramanı (`heroCreation`). Bu turda bunlara ek iş yapılmadı.
   - **İçerik dengesi:** şarkı 5 → 9 (İyi geceler, Hava durumu, Hadi gidelim, Meyve salatası), dinleme hikâyesi 6 → 10 (Yağmurlu gün, Kaybolan uçurtma,
     Çiftlikte, Banyo ve yatak), konuşma kartı 11 → 20. Yalnız metin; telefonun sesiyle okunur.
   - **Hata düzeltmesi:** hareketli şarkılarda hareket yazısı "Sen de: undefined" çıkıyordu (app.js'teki `MOVES` dizisi data4.js'teki `MOVES` sözlüğünü gölgeliyordu);
     app.js'teki ad `MV_GAME` oldu.
   - **Uyuyan Teraryum (öneri A):** akşam "Umi'yi Uyut" yapıldıysa teraryum gece örtüsü, ateşböcekleri ve 💤 ile uyur; "Shh! Your friends are sleeping." +
     "Good night, fish!"; uyurken esere dokununca övgü yerine "Good night!". Ertesi sabah bir kez esneyerek uyanırlar ("Good morning, friends! Wake up!").
   - **Hediye Çizim (öneri B):** Hazinem → "🎁 Bir resmini hediye et" → resim seç → kardeş (aynı cihazdaki profil) ya da "Ailem". Kardeşin ana ekranında 🎁 kutu,
     açınca resim + kimden + "Teşekkürler!"; Hazinem'de "Hediyeler". Aileye gidenler ebeveyn panelinde "🎁 Çocuğunuzdan hediye". Resimler IndexedDB'de (`hd|…`), liste `bds_hediye`.
   - **Kod bölme denemesi:** app.js'in dış bloğu kaldırıldığında tek engel yukarıdaki `MOVES` çakışmasıydı; düzeltmeden sonra 12 ekran hatasız açılıyor.
     Asıl bölme yapılmadı (testlerin `}` değiştirme kalıbı 90+ dosyada değişmeli); yolu açık tutmak için `tests/blok-acik.cjs` eklendi.
   - Yeni testler: `icerik-denge`, `uyuyan-teraryum`, `hediye-cizim`, `blok-acik` → 101 test.
## Testler (`.67`)

- **Saate bağlı testler:** akşam 19:30'dan sonra (sakin saat) `duyulan`, `bobo-paket01`, `kasaba-paket` gece görünümünü gördüğü için düşer
  (`.66` kodunda da aynı). Gündüz saat dilimiyle çalıştır: `TZ=Pacific/Honolulu npm run -s test:paralel`. İleride testler saati sabitlemeli.

- 71 test, paralel 8:02 dk hepsi geçti; test:dist, test:server, birim, axe 0, çevrimdışı denetim tamam.
  `kasaba-paket` ve `varlik` yeni Bobo çizimine göre güncellendi (amaç aynı: kod Bobo'su, dolap eşyası, bozuk pozda yedek).
- Önceki notlar: 70 test. Paralel koşularda her seferinde farklı tek bir test zaman aşımına düşebiliyor (`kasaba-paket`, `oyunlar`; tek başına her biri geçiyor;
  `kasaba-paket` değişiklikler olmadan da aynı). Bu makinenin yüküyle ilgili; izlenmeli.
- `tests/firca.cjs` (çizim hızı) bu makinede sınırda; `.60`'ta da öyleydi.

## Açık eksikler

- **Eski dal:** `yama/61-buyuk-parmak` GitHub'da duruyor (PR #1 ile birleşti, gereksiz). Yayın yapan oturum silme iznine sahip değil (403); GitHub'dan elle silinebilir.
- **Zip devrinde dikkat:** `package.json` `scripts.test` satırı elle birleştirilirken bozulmuştu (yinelenen, `&&`'siz komutlar); yeni test eklerken listeyi kontrol et.
- **Gizlilik metni:** `index.html` içindeki gizlilik bölümünde `[iletişim adresi]` yer tutucusu duruyor; mağaza öncesi doldurulmalı (kullanıcı verir).
- **Mimari:** `app.js` ~660 KB tek blok; bölme Faz 1'de.
- **İçerik dengesi:** 5 şarkı, 6 dinleme hikâyesi, 11 konuşma kartı.
- **Token:** ikinci hesabın Cloudflare token'ına hesap sunucusu için ileride D1 Edit izni eklenmeli.

## Görsel paketleri (`src/assets-pack/studio-drops/`)

- **43–57 (v2 ekran kitleri, .81):** `studio-paketler-3.js` + `kitler.js`; 44–57 için Android Studio'dan yeni paket gelirse aynı `manifest.json` → `module` biçimi yeterli.

`npm run studio:durum` ile güncel liste. Özet: `drop-01` bağlı (garaj itfaiye SVG'si + kayıp gökkuşağı masalı), `drop-02` bekliyor
(10 Bobo pozu, 6 masal sahnesi; `SARTNAME.md`), terzi aksesuarları yedek çizimle. Yeni paket: `SOZLESME-SABLONU.md` → `INTEGRATION_CONTRACT.md`.
Kod paketleri `01`–`39` bağlı: `studio-paketler.js` (01–15) + `studio-paketler-2.js` (16–39, gecikmeli) (`npm run paketler`); uygulama ikonu `npm run ikon`.

**Bekleyen (kullanıcının getirdiği büyük zip `tum-paketler_3`, henüz işlenmedi):** `drop-01-bobo-hepsi` içinde eksik 6 görsel
(ressam Bobo, terzi seti, gökkuşağı çayırı, alacakaranlık koyu, itfaiye çizgisi, teraryum öğeleri), yeni `drop-02-uyku-yildizlari`
(uyku görselleri + yeni masal + yıldız roket), `ART_BIBLE.md`, `STUDIO_MANIFEST.md`, `CLAUDE_CODE_MASTER_PLAN.md`. Kullanıcı onayıyla işlenecek.

## Sıradaki önerilen tur (öneri)

- **Yeni (.83 sonrası):** (1) Keşif Odaları'ndaki "sahne" çizimlerinden (itfaiye kurtarma, çömlek tezgâhı, buket, deniz feneri, arı kovanı, sinema) küçük oyunlar; (2) açılışta kalan en büyük parça `app.js` (237 KB gzip): ekran ekran bölme sürmeli.
- **Önceki (.82 sonrası):** (1) Açılışta kalan en büyük parçalar `app.js` (237 KB gzip) ve `paket.js` (65 KB gzip, paket 1–4): masal motoru ve oynanabilir masallar Masallar ekranına ertelenebilir; (2) 58–72'nin kullanılmayan parçaları (pasaport damgaları, madalyalar) Hazinem'e; (3) deneme ailelerinin özetleri.
- **Önceki (.81 sonrası):** (1) `studio-paketler.js`'i ekran ekran bölmek (.82'de kısmen yapıldı); (2) kitlerin ses tınılarını (playXCue) ilgili dokunuşlara bağlamak; (3) deneme ailelerinden gelen özetlere göre düzeltme.
- **Yeni (.80 sonrası):** (1) **Bölmeye devam:** Meslekler (Paket 13–15) ve etkileşimli masal oynatıcısı aynı desenle ayrı, gecikmeli dosyalara; (2) testlerdeki `__t` enjeksiyonunu tek yardımcıya toplamak.
- **Önceki (.79 sonrası):**   (2) Deneme ailelerinden gelen özetlere göre düzeltme sprinti. (3) En sonda: mağaza, seslendirme, gizlilik yer tutucuları.
- **Yeni (.78 sonrası):** (1) **Gerçek deneme:** 3–5 aileye `docs/DENEME-AILELERI.md` + bağlantı; 7 gün sonra gelen özetlere göre sprint.
  (2) Gizlilik metnindeki 8 yer tutucunun doldurulması (kullanıcıdan) → `MAGAZA=1` testi yeşil. (3) app.js dış bloğunu kaldırma denemesi (bölmenin güvenli yolu).
- **Yeni (.74 sonrası):** (1) **app.js bölme için güvenli yol:** dış `{…}` bloğu kaldırılırsa üst düzey `const`/`function`lar sıradan betikler arasında paylaşılır;
  o zaman ekranlar köprü yazmadan dosyalara bölünebilir (testlerin `}` değiştirme kalıbı `window.__t` için ayrıca uyarlanmalı). Önce bunu küçük bir denemeyle doğrula.
  (2) Usta Görevlerine yeni görevler (Müzik Ustası, Masal Ustası) ve ebeveyn panelinde "bu hafta tamamlanan görevler"; (3) Saklambaç'ı kasaba haritası ve masal sahnelerine taşı; Babi için 2–3 poz (stüdyo paketi isteği).
1. **app.js'i bölme 1. adım:** ekran kayıt defteri + paylaşılan durum için küçük bir köprü (`P`, `guide`, `say`…); ardından paket bağlama işlevleri `studio-baglar.js`'e.
2. **Yaşa göre otomatik zorluk:** kuaför/garaj/pist seçenek sayısı ve ipucu sıklığı çocuğun başarısına göre sessizce ayarlansın (`bakim.js` üzerinden).
3. **Akşam ritüeli tek akış:** Umi'yi Uyut + Sofra Kartı + bugünün kelimeleri + dostların uykulu iyi geceleri.
