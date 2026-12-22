# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-22.86` (3 yeni oyun + Stüdyo 101–109, 36 oda); 2026-12-22'de yayınlandı, 55 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | yok |
| **`main` üzerinde** | `.86` + Sprint 0 içerik kataloğu (uygulama aynı; 111 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **Sprint 0 · Kazanım ve kelime haritası (yeni sprint planının ilki; uygulama değişmedi, sürüm artmadı)**
   - `tools/katalog-cikar.mjs`: uygulamayı tarayıcıda açıp içerik listelerini okur (kitler.js / meydan.js kapalı bloklarda olduğu için oda ve mini oyunlar dosya metninden);
     `content/catalog.json` (582 etkinlik: 328 boyama, 15 adım adım, 46 masal, 10 resimli kitap, 21 şarkı, 20 ünite, 20 değer, 24 oyun + 25 oyun dünyası, 27 atölye, 36 oda, 10 mini oyun),
     `content/words.json` + `content/words.csv` (3–4 yaş 90, 5 yaş birikimli 175, 6–7 yaş birikimli 280 kelime; 47 kalıp), `content/katalog-rapor.md`.
   - Her etkinlikte `meb_skill`, `age_band`, `words_en` (ya da `words_pool`); oyunların yaşları uygulamanın `AGE[n].g` listelerinden. Elle düzeltme: `content/catalog-overrides.json`.
   - Oyun sayısı: 49 tanımlı oyun; Oyunlar ekranında yaşa göre 39 / 42 / 45 / 46 / 46. "21 oyun" yazısının kaynağı henüz bulunmadı (Sprint 1).
   - Onay bekleyenler: İngilizce kelime öğrenimi MEB alanlarından "türkçe"ye (dil) yazıldı; 4 oyun dünyasının alanı tahmin (Masal Treni, Oyuncakçı, Lunapark, Fırın).
   - Yeni test `tests/katalog.cjs` (araç `--denetle`: dosyalar uygulamayla güncel mi, etiketsiz etkinlik var mı, kelime sayıları hedefte mi) → 111 test.
   - Kullanıcının yeni sprint planı (Sprint 0–7) ve ona göre açılan kararlar: hesap sunucusu kodu var ama kapalı (`config.js` boş); "abla/ağabey" hitabı ve tek gezinme Sprint 3'te sorulacak.
1. **`.86` 3 yeni oyun + Stüdyo paketleri 101–109 (Sezon 2)**
   - **Yeni oyunlar (toplam 10):** 97 Kâğıt Gemi (Umi bir nota çalar, aynı notayı çalan şemsiye bulunur, gemi 3 duraklık derede ilerler; her şemsiye kendi notasını çalar,
     2 yanlıştan sonra doğru şemsiye parlar), 98 Kurabiye Çay Saati (kalıp + krema, çayı koy, 3 dosta ikram; çaysız ikramda "önce çay" uyarısı),
     99 Büyülü Kar Küresi (dünya + süs seç, salla; 4 dünyanın hepsi sallanınca yıldız).
   - **Paket 101–109 (3 yeni zip; 100'ün tekrar gelen kopyası öncekiyle birebir aynı):** 9 yeni oda: Ağaç Evi Salıncağı, Baloncuk Bahçesi, Yıldız Treni, Dondurma Arabası,
     Kaleydoskop, Minik Marangoz, Su Çarkı, Rüzgâr Çanı, Yaprak Defteri → 36 oda (Sanat 10, Doğa 10, Masal 7, Şefkat 9). 104–109'da ayrı sahne çizimi yok; odanın üst resmi paketin oyun sahnesinin varsayılan hâli.
   - Dönüştürücü: ses bağlamı satırının `/** ... */ (window).webkitAudioContext` yazımı da tanınıyor (104); dokuz paketin tarayıcı konuşma işlevleri CIKAR ile çıkarıldı. Eski çıktılar birebir aynı.
   - Kullanılmayanlar: 103 tren bileti, 106 usta kartı, 109 herbaryum sayfası (yazdırılabilir kartlar) ve 101–109 "Stage" etkileşimleri: sonraki turda oyun adayı.
   - `kesif-odalari` testi 36 oda ve 10 oyunu denetliyor.
1. **`.85` Keşif Odaları 4 köşede + 3 yeni oyun + Stüdyo paketleri 97–100**
   - **4 köşe (`kitler.js` GRUP):** Keşif Odaları açılınca önce 4 seçenek: Sanat ve Renkler, Doğa ve Bilim, Masal ve Dil, Şefkat ve Rutin; her köşede 6–7 oda (toplam 27).
     Köşe adları ve zil kartı resimleri Paket 100'ün 4 "anı" temasından. Odadan "Odalar" düğmesi kendi köşesine, "Köşeler" düğmesi köşe seçimine döner.
   - **Yeni oyunlar:** 88 Çiftçi Pazarı (Umi 1–4 arası bir sayı ister; ➕/➖ ile terazide sayılır, "Sepete koy"; eksik/fazlada "We need three!" gibi nazik uyarı),
     91 Müzik Kutusu (3 notalık ezgiyi dinle, Do–Re–Mi–Sol ile tekrar çal; yanlış notada ezgi yeniden çalınır), 94 Guguklu Saat (günün işi söylenir, örneğin "Time for breakfast!"; doğru saatte guguk kuşu çıkar ve saat çalar).
     Toplam 7 mini oyun; her doğru sonuçta 1 yıldız, kaybetmek yok.
   - **Paket 97–100 (2 zip):** 97 Kâğıt Gemi Deresi, 98 Kurabiye Çay Saati, 99 Büyülü Kar Küresi odaları. 100: yalnız 4 tema zil kartı kullanıldı;
     "100 paket / 50 oda / 1211 çizim" madalyonları ve altın diploma çocuğun kendi yaptıklarını göstermediği için kullanılmadı.
     Dört paketin tarayıcı konuşma işlevleri CIKAR ile çıkarıldı. Dönüştürücü artık 3 haneli paket numaralarını tanıyor ve paketleri sayı sırasıyla diziyor (eski çıktılar birebir aynı kaldı).
   - `kesif-odalari` testi 4 köşe, 27 oda ve 7 oyunu denetliyor.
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

- **Yeni (.86 sonrası):** (1) Sezon 2 odalarından oyun: 104 Dondurma (sipariş edilen tatları külaha diz), 106 Marangoz (4 aletle sırayla oyuncak yap), 102 Baloncuk (baloncuk üfle, patlat, say); (2) köşelerde 9–10 oda oldu: 3–4 yaşta her köşede ilk 6 odayı gösterip "Daha fazla" ile açmak; (3) açılışta en büyük parça hâlâ `app.js`.
- **Önceki (.85 sonrası):** (1) Kalan sahnelerden oyun: 97 Kâğıt Gemi (şemsiye notalarıyla dereyi geç), 98 Kurabiye (kalıp + krema), 99 Kar Küresi (dünya + süs, salla); (2) 3–4 yaş için Keşif köşelerinde yazısız gezinme denetimi (`kucuk-denetim`) genişletilmeli; (3) açılışta en büyük parça hâlâ `app.js`.
- **Önceki (.84 sonrası):** (1) Kalan "Stage" sahnelerinden mini oyunlar: Guguklu Saat (günün saatini kur), Çiftçi Pazarı (terazide 1–4 say), Müzik Kutusu (4 notalık melodi); (2) Keşif Odaları 24 odaya çıktı: odaları temaya göre 3–4 kümede toplamak (3–4 yaş için daha az seçenek); (3) açılışta en büyük parça hâlâ `app.js`.
- **Önceki (.83 sonrası):** (1) Keşif Odaları'ndaki "sahne" çizimlerinden (itfaiye kurtarma, çömlek tezgâhı, buket, deniz feneri, arı kovanı, sinema) küçük oyunlar; (2) açılışta kalan en büyük parça `app.js` (237 KB gzip): ekran ekran bölme sürmeli.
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
