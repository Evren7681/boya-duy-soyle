# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-22.87` (yeni plan Sprint 1: temizlik, tek görsel dil, tek veri kaynağı, TR/EN düğmesi); 2026-12-22'de yayınlandı, 55 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-22.88` (Studio ZIP S3–S6 içe aktarıldı; S6'nın 8 boyama sayfası uygulamada) |
| **`main` üzerinde** | `.88` (118 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.88` Studio ZIP S3–S6 içe aktarma (yeni plan varlık paketleri)**
   - `tools/import-assets.mjs` ile 4 ZIP: 129 dosya, 0 kural ihlali (manifest dışı tek dosya her ZIP'teki README.md: okundu, alınmadı) → `assets/studio/S3..S6/` (672 KB),
     kataloglar `content/assets-S<n>.json` (tüm varlıklar), `content/coloring-S<n>.json`, raporlar `content/import-S<n>-rapor.md`.
   - **Uygulamada:** S6'nın 8 boyama sayfası (gezegen, astronot, davul, gitar; kolay + orta) `tools/studio-boyama.mjs` → `studio-boyama.js` (PICS; r01… → dokun-doldur bölgesi,
     1024 → 300 ölçek, çizgi kalınlığı uygulamaya denk). Yaş: kolay ≤5, orta ≥6 (`ageOK` artık `maxAge` da tanıyor); temalar: uzay → "Gökyüzü ve uzay", müzik → "Müzik" (`tests/studio-boyama.cjs`).
   - **Sprintlerini bekleyenler:** S3 kasaba haritası (6 bina, `bld_*` / `spot_*`) + 4 esnaf atölyesi + 4 esnaf karakteri (12 poz) + 8 çıkartma → Sprint 3;
     S4 5 masal/uyku sahnesi + albüm sayfası (slot_01–06) + 24 çıkartma → Sprint 4 (tema / albüm); S4 marka (uygulama ikonu, açılış, ebeveyn kapısı rozeti) → kullanıcı kararı;
     S5 oyun parkı, müzik sahnesi, 4 mevsim, 6 Umi/Babi hareket pozu, 16 çıkartma, 6 ikon → Sprint 4–5 (hareket komutları, ikonlar);
     S6 4 sahne (iyilik bahçesi, rutin evi, sayma çayırı, diploma), 1–10 sayı + 8 rutin kartı, 6 ikon → Sprint 4/6.
   - Not: S5 manifestinde Türkçe kelimeler Türkçe harfsiz ("oyun parki", "ziplayan umi", "sarki soyleyen umi"); uygulamada gösterilirken düzeltilecek.
1. **`.87` Sprint 1 (yeni plan) · Temizlik ve tek görsel dil**
   - **Ölçüm aracı `tests/gezinti.cjs`:** 4 görünüm (390, 360, 820×1180, 1180×820) × 4 ve 6 yaş × 44 ekran = 352 açılış; kırpılan / harf harf bölünen yazı, Bitti çakışması
     (gerçekten görünen öğe), konsol, kırık görsel, 500 ms üstü boş ekran; görüntüler `.test-cikti/gezinti/`. İlk ölçüm 706 kırpılan yazı → 0.
   - **Kırpılan yazılar:** telefonda (≤600 px) ekran başlığı üst çubuğun altında kendi satırında, harf harf bölünmüyor; resim seçici adları 2 satır; masal raf başlıkları satır atlar; 360 px'te araç etiketleri.
   - **Bitti:** telefonda araç satırı Bitti kadar yüksek; Bitti palete / araçlara binmiyor. **Pasif düğmeler:** ortak soluk görünüm (`tests/pasif-dugme.cjs`).
   - **Ortak 🔊 TR / 🔊 EN (`bilPair`):** ana ekran selam kartı, boyama bitti kartı (TR yalnız Türkçe kısmı), masal sayfası (EN kelime kelime okumayı korur), Masal Kurucu, Sofra kartı; 3–4 yaşta 96 px (`tests/iki-dil.cjs`).
   - **Tek veri kaynağı `SAYAC` (app.js başı):** oyun sayısı (dünyalar dosyası gelmeden de doğru: `WD_N=24`, Oyunlar ekranında yer tutucu), kazanılan seviye yıldızı (yeni profilde 0),
     resim = Sanat Duvarı eseri (rapor / panel / haftalık kart / mektup aynı), "bugün oynadı mı" (`Ozet.played`), dakika; Günün Macerası gün içinde sabit
     (istisna: akşam uyku kartı, "sabah" seçimi, yarım kalan resim) (`tests/tek-kaynak.cjs`). "21 / 45 oyun" kaynağı: dünyalar yüklenmeden önce 21–22, sonra 45–46 sayılıyordu.
   - **Geçişler:** dosya beklenirken 150 ms sonra Umi'li gösterge (`bekle()`); masal kapakları parça parça; var olan 260 ms geçiş uygulamanın "hareketi azalt" ayarına uyuyor;
     4× yavaş işlemcide ölçülen ekranlar 66–286 ms (`tests/gecis.cjs`).
   - **Çevrimdışı önbellek:** derleme her sürümde önbellek adına sürümü yazıyor (`bds-<sürüm>`); eski önbellek yalnız yenisi dolunca siliniyor (`tests/sw-surum.cjs`, test:dist).
   - **Studio ZIP aracı `tools/import-assets.mjs`** (`npm run import-assets -- <zip>`): `BDS_assets_S<n>/manifest.json`; SVG denetimi (betik / olay / dış bağlantı yok, r01… bölgeler, manifest bölge sayısı),
     aynı yapıyla `assets/studio/S<n>/`, katalog `content/coloring-S<n>.json`, rapor `content/import-S<n>-rapor.md` (`tests/import-assets.cjs`, örnek paketle). S1 ZIP gelmedi: renkler, ikonlar, pozlar Sprint 2'ye devretti.
   - Ek: 3 yaş profilinde açılışı durduran bir sıra hatası (sayaç tanımlanmadan kullanılma) testte yakalanıp düzeltildi.
1. **Sprint 0 · Kazanım ve kelime haritası (yeni sprint planının ilki; uygulama değişmedi, sürüm artmadı)**
   - `tools/katalog-cikar.mjs`: uygulamayı tarayıcıda açıp içerik listelerini okur (kitler.js / meydan.js kapalı bloklarda olduğu için oda ve mini oyunlar dosya metninden);
     `content/catalog.json` (582 etkinlik: 328 boyama, 15 adım adım, 46 masal, 10 resimli kitap, 21 şarkı, 20 ünite, 20 değer, 24 oyun + 25 oyun dünyası, 27 atölye, 36 oda, 10 mini oyun),
     `content/words.json` + `content/words.csv` (3–4 yaş 90, 5 yaş birikimli 175, 6–7 yaş birikimli 280 kelime; 47 kalıp), `content/katalog-rapor.md`.
   - Her etkinlikte `meb_skill`, `age_band`, `words_en` (ya da `words_pool`); oyunların yaşları uygulamanın `AGE[n].g` listelerinden. Elle düzeltme: `content/catalog-overrides.json`.
   - Oyun sayısı: 49 tanımlı oyun; Oyunlar ekranında yaşa göre 39 / 42 / 45 / 46 / 46. "21 oyun" yazısının kaynağı henüz bulunmadı (Sprint 1).
   - Onay bekleyenler: İngilizce kelime öğrenimi MEB alanlarından "türkçe"ye (dil) yazıldı; 4 oyun dünyasının alanı tahmin (Masal Treni, Oyuncakçı, Lunapark, Fırın).
   - Yeni test `tests/katalog.cjs` (araç `--denetle`: dosyalar uygulamayla güncel mi, etiketsiz etkinlik var mı, kelime sayıları hedefte mi) → 111 test.
   - Kullanıcının yeni sprint planı (Sprint 0–7) ve ona göre açılan kararlar: hesap sunucusu kodu var ama kapalı (`config.js` boş); "abla/ağabey" hitabı ve tek gezinme Sprint 3'te sorulacak.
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

- **Yeni (.87 sonrası, yeni plan):** (1) Sprint 2 Premium boyama (S2 ZIP: 120 sayfa, `tools/import-assets.mjs` hazır) + S1 ZIP gelince renkler/ikonlar/Umi-Babi pozları; (2) Sprint 3 öncesi karar: "abla/ağabey" hitabı (cinsiyet etiketi kuralı) ve tek gezinme (🏠 düğmesi kararı); (3) kapalı hesap sunucusu kodu kalsın mı.
- **Önceki (.86 sonrası):** (1) Sezon 2 odalarından oyun: 104 Dondurma (sipariş edilen tatları külaha diz), 106 Marangoz (4 aletle sırayla oyuncak yap), 102 Baloncuk (baloncuk üfle, patlat, say); (2) köşelerde 9–10 oda oldu: 3–4 yaşta her köşede ilk 6 odayı gösterip "Daha fazla" ile açmak; (3) açılışta en büyük parça hâlâ `app.js`.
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
