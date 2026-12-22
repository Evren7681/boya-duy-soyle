# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-22.84` (Keşif Odaları'nda 4 mini oyun + Stüdyo 88–96); 2026-12-22'de yayınlandı, 55 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-22.85` (Keşif köşeleri + 3 yeni oyun + Stüdyo 97–100) |
| **`main` üzerinde** | `.85` (110 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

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
1. **`.84` Keşif Odaları'nda 4 mini oyun + Stüdyo paketleri 88–96**
   - **Mini oyunlar (`kitler.js` MINI):** paketin kendi "sahne" çizimi oyunun durumunu çiziyor; kaybetmek yok, yanlışta paketin nazik ipucu okunur, bitince 1 yıldız.
     82 Minik İtfaiye (görev seç → zili çal → doğru aracı bul), 83 Sihirli Çömlekçi (biçim + sır rengi + damga → çarkı çevir → fırına koy; raf son 4 eseri tutar),
     84 Çiçekçi (vazo + çiçek ekle + sula + kime → hediye kartı, çocuğun adıyla), 86 Arı Kovanı (arıyı 4 çiçeğe gönder, her çiçekte bilgi; hepsi gezilince bal kavanozu dolar).
     Paketlerin kendi tınıları (zil, çark, fırın, çiçek, su, arı) kullanılıyor. Düğmeler ≥ 96 px.
   - **Paket 88–96 (3 zip):** 9 yeni oda: Çiftçi Pazarı, Kuş Evi, Masal Müzesi, Müzik Kutusu, Rüzgâr Değirmeni, Minik Postane, Guguklu Saat, Uçurtma Tepesi, Gece Feneri (toplam 24 oda).
     Her pakette tarayıcı konuşma işlevi vardı; dönüştürücüde CIKAR ile çıkarıldı. Kitler `nameEn/labelEn` alanlarını kullandığı için raflar bu adları da okuyor.
     Kullanılmayanlar: 90 "90 paket / 1111 SVG" rozetleri (çocuğun gerçek sayıları değil), "Stage" sahneleri (88 terazi, 89 kuş evi, 91 melodi, 92 fırıldak, 93 mektup, 94 saat, 95 uçurtma, 96 fener yürüyüşü): sonraki turda mini oyun adayı.
   - `kesif-odalari` testi 24 oda ve 4 oyunu (yanlış araçta ipucu, yıldızlar, boş buket uyarısı, bal kavanozu) denetliyor.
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

- **Yeni (.85 sonrası):** (1) Kalan sahnelerden oyun: 97 Kâğıt Gemi (şemsiye notalarıyla dereyi geç), 98 Kurabiye (kalıp + krema), 99 Kar Küresi (dünya + süs, salla); (2) 3–4 yaş için Keşif köşelerinde yazısız gezinme denetimi (`kucuk-denetim`) genişletilmeli; (3) açılışta en büyük parça hâlâ `app.js`.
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
