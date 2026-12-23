# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-23.90` (Sprint 3: kasaba ana ekran, tek gezinme, kaşif hitabı, ilk oturum, esnaf; Studio S7–S9); 2026-12-23'te yayınlandı, 59 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-23.91` (Sprint 4: tema motoru, Okyanus + Dinozor haftaları, Kelime Albümü, Ağla Topla + Gölge) |
| **`main` üzerinde** | `.91` (122 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.91` Sprint 4: tema motoru + Kelime Albümü**
   - **Tema motoru:** tema = `content/temalar/<id>.json` (kelimeler = PICS kimlikleri, sahne, kapak, çıkartmalar, Studio boyama sayfaları, selam, mektup, evde tema avı). `npm run tema` (`tools/tema.mjs`) denetler →
     `temalar.js` (açılışta 2 KB) + `temalar-svg.js` (sahneler/çıkartmalar, gecikmeli). Yeni tema = yalnız JSON. Şimdilik: Okyanus (S7 mercan koyu, S4 okyanus çıkartmaları), Dinozor (S7 vadi, S4 orman çıkartmaları).
   - **Haftalık dönüş:** tema her hafta kendiliğinden değişir; ebeveyn Plan sekmesinde sabitleyebilir (`P.temaSel`), "Otomatik"e döner. Kasabada "Bu hafta kasabada …" kartı (`#hubTema`) → tema ekranı (`#tema`, `tema.js`).
   - **6 etkinlik:** Dinle-Bul, Hafıza, Kabarcık, Söyle (mevcut oyunlar, `startRun(k,{pool:temaWords(),from:'tema'})`) + **Ağla Topla** (söylenen canlıyı ağa sürükle / dokun) + **Gölge** (gölgenin sahibini bul). Yanlışta nazik ipucu (2. yanlışta parlama), süre/puan yok. Her biten etkinlik bir tema çıkartması (`P.temaStk`).
   - **Kelime Albümü:** temanın kelimeleri (yaşa göre 4 / 6 / 8) aralıklı tekrar aşamasıyla (soluk = gördü, renkli = tanıdı, parlak = öğrendi); tekrar zamanı gelen kart sallanır (hareket azaltmada kesik çerçeve); dokununca TR/EN. Sayı yok.
   - **Şişede mektup (öneri A):** haftanın 4 etkinliği bitince; o hafta tanınan kelimeler. **Evde tema avı (öneri B):** ebeveyn kartında 3 gerçek dünya görevi.
   - Test: `tests/tema.cjs` (3 görünüm, yaşa göre kelime, Gölge + ipucu, Ağla Topla sürükle-bırak, tema oyunu turu, mektup, ebeveyn seçimi, haftalık dönüş).
1. **`.90` Sprint 3: kasaba ana ekran + Studio ZIP S7–S9**
   - S7 (doğa/hava/duygu/okyanus/dinozor), S8 (meslekler/mutfak/şenlik), S9 (uzay/tren/çiftlik/kutup): 114 dosya, 0 kural ihlali (README'ler alınmadı). 36 yeni boyama sayfası → toplam 184 (kelimeye göre alt tema).
     Sahne, karakter, çıkartma ve ikonları (S4–S9) sprintlerini bekliyor (`content/assets-S<n>.json`).
   - **Kasaba ana ekran:** S3 haritası `#hubPortals`'ta (`townHtml`, `tools/studio-kasaba.mjs` → `studio-kasaba.js` açılışta 47 KB). 6 bina = 6 eski kapı (aynı `data-portal`/`data-route`, iz, öneri parıltısı); dokunma alanı 3×2 hücre (telefonda 119×107 px).
     Umi/Babi (S1 pozları) önerilen binanın yanında bekler; akşam fenerli ton + uyku evi; çocuğun son resmi boya evinin vitrininde. Harita üstte, Umi/Babi sahnesi (saklambaç) altta kaldı.
   - **Tek gezinme:** 3–4 yaşta alt çubuk yok (oyunlara kasaba → Oyun Parkı → Oyun Meydanı); 5–7 yaşta kalır. 🏠 düğmesi aynı.
   - **Hitap (kullanıcı kararı):** "minik / meraklı / gezgin kaşif" (gün içinde sabit); abla/ağabey yok.
   - **İlk oturum:** sihirbazdan çıkan profil (`fsOn=1`) → "Boya Evi'nde ilk resmimizi boyayalım" → ilk resim bitince "Resmin vitrinde!" (`fsOn=2`). Yarım resim ve sabah rutini önceliği korunur.
   - **Esnaf (S3):** Terzi Tavşan (Terzi), Garajcı Tilki (Garaj), Kütüphaneci Baykuş (Masallar), Fırıncı Ayı (Oyunlar) atölye sahnesi önünde karşılar; dokununca çalışma pozu + selam (`studio-kasaba-2.js`, gecikmeli).
   - **Kasaba çıkartmaları (S3, 8):** her köşeye ilk gidişte bir çıkartma (`P.tstk`), Albüm'de kasaba sırası; sayı/puan yok.
   - **Ebeveyn paneli:** Özet · Gelişim · Plan · Ayarlar (Okul kartı Plan'a taşındı; Ayarlar sekmesi ayarlar ekranını açar).
   - Test: `tests/kasaba.cjs` (3 görünüm, 96 px, yaşa göre alt çubuk, hitap, ilk oturum, akşam, esnaf, çıkartma, sekmeler).
   - Oyun havuzu: bitirilen Studio sayfaları oyunlara aynı kelimenin uygulama resmiyle girer (`gameP`); çizimi gecikmeli sayfa oyunda boş kutu olmaz.
   - Kararsız testler (değişiklikle ilgisiz, .89 kodunda da düşüyor): `nazik` ("bul bakalım" doğru kart; eski kodda 4'te 3, yenide 4'te 1), `firca` (bu makinede 60 FPS altı).
   - **Yapılmadı:** tek ödül dili tam değil (çocuk ekranlarındaki yıldız sayıları yerinde; yalnız yeni kasaba çıkartmaları sayısız). 14 renk palet sonraya (kullanıcı kararı).
1. **`.89` Sprint 2: premium boyama (Studio ZIP S1 + S2)**
   - İçe aktarma: S1 78 + S2 123 dosya, 0 kural ihlali (README.md'ler alınmadı). Boyama sayfası toplamı 148 (S1 20, S2 120, S6 8).
   - `tools/studio-boyama.mjs` → `studio-boyama.js` (açılışta yalnız liste, 30 KB; `STUDIO_PICS`, `STUDIO_TEX`) + `studio-boyama-svg.js` (çizimler, 246 KB; resim listesi ya da sayfa açılınca, yoksa açılıştan 6 sn sonra boşta; SW önbelleğinde).
     Studio sayfaları yalnız boyama ekranında (`CPICS()`); oyun havuzu (`PICS`) değişmedi. Tema: kelimeye göre alt tema (yaşa göre tema süzgeci aynen geçerli).
   - Yaşa göre zorluk: 3–4 kolay, 5 orta, 6–7 zor; zoru olmayan konuda bir alttaki (`sbPick`). Ebeveyn paneli → "Boyama zorluğu": Otomatik / Kolay / Orta / Zor (`P.colorLvl`).
   - İki parmakla yakınlaştır/kaydır (5+ yaş ya da zor sayfa; 3–4 yaşta kapalı), iki kez dokununca eski boyut, Bitti sıfırlar (`PZ`, `pzReset`). İkinci parmak ilk parmağın az önceki dolumunu geri alır.
   - Sihirli fırçalar: S2 dokuları "Sim", "Sihirli gökkuşağı", "Renkli top" Doku tepsisinde (boyama + Serbest Çiz); paket API'si sarıldı (`stxWrap`).
   - Düzeltme: parmakla boyama ölçekli gruptaki bölgeleri yanlış yerde sanıyordu (`ancM`); Studio sayfaları ve eski sihirli şablonlar artık parmakla boyanıyor.
   - Testler: `studio-boyama` (yaş/zorluk, gecikmeli yükleme, doldurma < 50 ms, ebeveyn ayarı), `premium-boyama` (3 görünümde yakınlaştırma, geri alma ≥ 20, sihirli fırça, parmakla boyama, Sanat Duvarı). Katalog 730 etkinlik.
   - **Yapılmadı / karar bekliyor:** 14 renkli resmi palet (renk kodları resimlerin hazır renklerine, renk kelimelerine ve oyunlara bağlı; ayrı adım). Galeri kaydı JPEG kalıyor (PNG değil: depolama). S1 Umi/Babi pozları ve 24 ikon Sprint 3'te.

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
