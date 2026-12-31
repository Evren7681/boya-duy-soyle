# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-30.137` (Sprint 44 + flow-gorseller); 2026-12-30'da yayınlandı, 753 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-31.138` (görselleştirme turu: Flow 2. tur 518 resim + Stitch 3. tur düzenleri) |
| **`main` üzerinde** | `.138` |
| **Devir yolu** | Bu oturum `git push origin master:main` ve `node tools/canliya-al.mjs web --onay` ile yayın yapabiliyor (kullanıcı "canlıya al" deyince) |

## Şimdi: bütün uygulamayı görselleştirme turu (2026-12-30 kullanıcı kararı)

- Sıra: önce bütün ekranlar Flow (resim) ve Stitch (düzen) ile güzelleşecek, sonra yeni özellik planları, videolar da bundan sonra. Yayın öncesi yine sorulur.
- Flow 2. tur: `gorsel-kaynak/flow/tur-2/adimlar.json` (28 adım, 512 resim; `kimlikler` resmin hangi kimliğe bağlanacağını sırayla verir). Stitch 3. tur: `stitch-tasarim` dalı `tur-3/` (36 ekran, 6 paket; kod yok, birleştirme).
- **`.138` (2026-12-31):** `origin/flow-gorseller` (7e591ab) `main` 590a6dc'ye ileri sarma ile alındı (çakışma yok); `stitch-tasarim` alınmadı, dal silinmedi.
- **Düzeltildi (.138):** sahne bandı (`flow3d.js` `bant()`, `.s3d-i`) resmi gelmezse bozuk kutu bırakıyordu (Kukla Tiyatrosu, çevrimdışı; .137'de görünmüyordu): resim kalkar, kartı yoksa bant da. Yeni test `tests/bant-yedek.cjs`.
- **Uyarlanan 2 test (denetimler aynı):** `atolye43` Harita'nın "Bugün" durağına kendiliğinden kayması bitmeden kasaba kartlarına dokunuyordu (paket üzerinde tek başına 3'te 2 düşüyordu) → önce kayma dursun. `atolye39` masal bitince ~3,9 sn sonra açılan asıl kutlamayı (`#win`, .137'de de aynı) beklemeden kapatıyordu; geç açılan kutlama Keşif kapısının önüne düşüyordu (tek başına 6'da 2) → onu da bekler.
- **Test (.138, son tam koşu):** kaynak 170/173, paket 170/173. Düşenler: `firca` (sulu boya hızı, .137'de de aynı); `gunluk`, `ses-efekt`, `atolye15`, `hazinem-ayar` yükte düştü, tek başına 3/3 geçti; `sprint4`, `gezinti`, `gezinti-2` kendi tekrarında geçti. Önceki koşularda `gecis` (.137'de de aynı ekranlar) düştü; .138'de ana ekran geçişi ~750 ms (.137 ~360 ms), sonraki işe aday. test:dist, test:server temiz. Bu makine 4 çekirdek, yükte yavaş: her koşuda farklı birkaç test yükten düşüyor.
- **Çevrimdışı (.138):** internetsiz açılıyor; hiçbir ekranda bozuk resim / boş kutu yok; ilk açılışta 3D resimlerden 33 dosya (1,5 MB) iniyor, 518 yeni resim topluca inmiyor.
- **Bağlandı (2026-12-31, `.138` ile main'de):** `flow3d-2.js` (gec.js'te atolye43'ten sonra): `yol()` atölye svg kimliği (`data-f3g`, atolye7 `art`/`bg`, kukla.js) → resim; `MES` meslek kostümü, `SAHNE` dünyaların öteki sahneleri, `harita()` mevsim/gece zemini + evler (`BDS_SOKAK`), `parca()` balon/yıldız/prens, `garaj()` alet ve yıkama şeridi, `SM` emoji → keçe simge, `KG` kukla rafı. `svgOf` artık `data-pid` yazar. Aynı resme düşen iki farklı kelime ya da resimsiz seçenek varsa grup çizim kalır (`adil`). Düz ekran zeminleri `EKR`. Stitch 3 CSS'i styles.css sonunda. Test `tests/flow3d-tur2.cjs`.
- Çizim kalan küçükler: oyun dünyalarındaki küçük eşya düğmeleri, garajda ovalanan büyük araba, postane evleri, Teraryum, İyilik Ağacı.
- Bilerek çizim kalanlar: boyama sayfaları, adım adım çizim, sayıyla/piksel boya, Terzi'deki renk değiştiren kıyafetler (çocuk boyuyor).

## `.136` (2026-12-30): flow-gorseller ikinci kez birleşti

- `origin/flow-gorseller` (b84ef17) `main` ba6eff8'e ileri sarma ile alındı; `stitch-tasarim` alınmadı, hiçbir dal silinmedi. Sprint 44 (`sprint44` dalı, 734a475) bu sürümde YOK: kullanıcı kararıyla `.137` olarak ayrı alınacak (Harita'da iki dal çakışıyor: `flow3d.js`, `styles.css`, testler).
- **Düzeltildi (.136):** `dokunma` .136'da tek başına 3/3 düşüyordu (.135'te 3/3 geçiyor): 3 yaş 360 px Harita'da yerine oturmuş Umi "tavşan" sır noktasını, kaçınca da dolap durağı/dostu kapatıyordu. `app.js` `wmPlace`: Umi ve dolap haritadaki bütün düğmelerin (durak, sır, dost, mevsim) iç yarısına değmez; 3–4 yaşta her düğmenin 96 px dokunma dairesi (`html.quiet ... ::before`) hesaba katılır; tam boş yer yoksa en az kapatan yer (Umi'nin kapatması dolabınkinden ağır); dolap Umi'nin yanında kalır (üst, sol üst, sağ üst, sol; `sade` testi ≤ 70 px). Not: 3 yaşta kalabalık haritada Umi durağından biraz uzağa (gökyüzüne yakın) oturabiliyor.
- **Test (.136):** kaynak 170/170; paket 169/170 (`kabuk-40-42` "gece atmosferi seçilmedi" yük altında, tek başına 3/3 geçti); test:dist, test:server temiz. Çevrimdışı: internetsiz açılıyor, inmemiş 3D resmin yerinde eski çizim, boş kutu yok; ilk açılışta 3D'den yalnız ~1,2 MB iniyor (25 MB'ın tamamı değil).
- **Canlı bulgu (.136):** duygu oyununda iki 3D kanguru yüzü telefonda neredeyse aynı görünüyor ("Show me happy": mutlu ile öteki ayırt edilmesi zor). Sonraki işe aday.

## Dal: `flow-gorseller` (Flow görselleri) — main'e birleşti, `.135` canlıda (2026-12-29)

Dal `main`'e ileri sarma ile alındı (00ac135), sürüm `.135`, `npx cap sync android` yapıldı. **Dal silinmedi:** yeni Flow görselleri yine oraya gelecek; bir sonraki alımda önce `main`'i dala al (dal şu an .135'in Umi düzeltmesini ve Android kopyasını içermiyor).

- **Flow adımları 7–23 ve mevsimlik sokak (2026-12-29 gece, CANLIDA DEĞİL):** manifest sürüm 12, `kartlar` (kelime, oyun, şarkı, atölye, kasaba, değer, araç, grup, ekran, tema, duygu, ödül, oyunzemin, kavram). `flow3d.js`: `kartlar(id)` kart resimleri; `kel()` boyanmamış kelimenin üstüne 3D resim (`.kel3`/`.kl3`); **adalet kuralı** `adil()` (seçeneklerden biri resimsizse hepsi çizim); `data-dy` ile duygu yüzleri ve çıkartmalar; `DUNYA` oyun dünyası zemini (yalnız ilk sahne; tiyatro ve tren çizim), `um3` dünyadaki Umi (meslek kostümü çizim kalır); `HK`/`AK` mini hikâye ve adım resmi; `EKR` dikey ekran zemini. `kasaba-raf.js` `sokak()` → `sokak/*.webp` (mevsim, gece, yağmur, şenlik). Test `tests/flow3d-kart.cjs`.
- **Düzeltildi (dal):** Harita kasabasının alt üçte biri telefonda kesikti (ana ekranın `.town` en-boy oranı `.wm-row.town`'a sızıyordu; `.135`'te de var); `wmPlace` Umi'yi sır noktalarının üstünden kaydırır; `#gDraw` 96 px. Bunlar `dokunma` ve `buyuk-parmak` düşüşlerinin gerçek nedeniydi.
  Test: tam koşu 167/170 (`sprint4` yükte, `dokunma` düzeltildi, `firca` su boyası bu makinede `.135`'te de düşüyor); düzeltmeden sonra ilgili testler ve `test:dist` ayrıca koşuldu, tam takım yayın öncesi yeniden koşulmalı.
- **Stitch düzeni 2:** Keşif kapıları resimli (`kapi/`), günün büyük kapısı `.gunun`, Dinle iki büyük düğme, Sanat Duvarım çerçeveli, ebeveyn paneli sırası.
- **Stitch düzeni, 6 ekran (`styles.css` "Stitch düzeni", 2026-12-29 21.00, canlıda değil):** boyama (kelime ok düğmelerinin arasında, renkler boya kabı, "Baştan" en solda), oyunlar/masallar/atölye/dinle başlığı düğmenin yanında, masal okuma (Dinle `#ptSay` alta, İleri'nin yanına taşındı), 6 kartlı hafıza 2×3 ve desenli kart, Harita'da 3D kasaba serüven haritasının üstünde, atölyede Ressam Umi üstte. Stitch'e verilen ekranlar `stitch-tasarim` dalında (kod yok, birleştirilmez).
  Test (kaynak, tam koşu): 164/169. `ergonomi-duygu` (640 px boyda renkler tuvale biniyordu) düzeltildi; `atolye37` ve `paketler-09-15` testleri yeni düzene göre önce kaydırıyor; `atolye41` tek başına geçti; `atolye40` ekran kendiliğinden kayarken dokunuyordu, test beklemeye alındı; `firca` bu makinede. Düzeltmeden sonra tam takım yeniden koşulmadı.
- **Ana ekran ilk bakış (Stitch düzeninden, 2026-12-29 20.00):** Zaman Kapısı `#hubTop`tan `#hubHi`ye taşındı (testler güncellendi), Günün Macerası kompakt. Canlıda değil. Bulgu: Umi'ye kıyafet giydirilince 3D yerine eski çizim geliyor (`umi3dOk`); kıyafetli 3D için görsel gerekiyor.
- **`.135`'ten SONRA dala eklendi, CANLIDA DEĞİL (2026-12-29 akşam; dal main ba6eff8 üzerinde):** yaş seçimi (`giris.js`, `wzAgeCards` `.aw41-r`), Harita bölüm zeminleri (`app.js` `JR_ZM`, `.jr-3`), Masallar/Oyunlar esnaf kartı (`ESNAF.f3`), ana ekran sokağı (`kasaba-raf.js` `RES`), fırın içi (`atolye7.js` `.a7-3`), Boya sayfası üst resmi (`kitler.js`) ve sırası (`yas-uyum.js` big: boyama resimleri büyük kartların önünde), Kasaba dostları ve iki raf yatay şerit, "Garaj" etiketi, `#wmSec` yerine oturana kadar gizli. Ortak kural: `.f3k` resim hazır olunca üst öğeye `.f3ok`, çizim yedek.
  Test: tam koşuda (kaynak) 7 düşen vardı; `smoke` (yeni şeritler listeye eklendi), `yas`, `dokunma`, `atolye40`, `acilis` (js-ilk) düzeltildi, `gunyol` ve `firca` yükte. Düzeltmelerden sonra tam takım YENİDEN koşulmadı; düşenler tek başına geçti, derleme ve `test:dist` geçti. `atolye39` ağır yükte düşüyor; .135 de aynı yükte 3/3 düştü.
- **Paket sürüm 8** (`src/assets-pack/flow-3d-v1`): `masal-kapaklari/` 91 kapak, `zeminler/` 13 karaktersiz zemin, 22 yeni Keşif sahnesi (`sahneler/oda-*`), `kareler/` 16 kare resim (henüz ekrana bağlı değil), yenilenen 8 sahne. Yeni manifest alanları: `masalKapaklari`, `zeminler[].masallar`, `kesifOdalari`, `kareler`, `anaKasabaDokunmaAlanlari`.
- **Bağlandı (`flow3d.js`, `styles.css`):** Masallar ekranındaki kartlar ve Bugünün masalı 3D kapaklı (resim gelmezse eski çizim geri döner); 34 Keşif odasının hepsi 3D; masal boyarken karaktersiz zemin (çizim karakterlerin üstüne binmez); masal bitince karakterli sahne ya da kapak ödül olarak açılır.
- **Kaynaklar:** `gorsel-kaynak/flow/` (uygulamaya girmez): karakter asılları, Flow metinleri ve Flow'da bekleyen 20 videonun hangi dosya adıyla nereye gireceği (`OKU.md`).
- **Ana ekran, açılış, uyku 3D (`kabuk.js` `f3k`/`TOWN_SPOT3`/`NX3`, `flow3d.js` `ritUyku`/`gece`):** kasaba `sahneler/ana-kasaba.webp` (düğmeler aynı 3×2 hücre), Günün Macerası'nda konunun resmi, selam sahnesi gündüz/gece; açılış `zeminler/acilis-dikey.webp` (yatayda `meydan`) ve yazı logo; Umi'yi Uyut tek resimden (`umi-uyuyor`) 3 adım (`data-adim` 0–3); gece kilidinde aynı resim. Resim gelmezse eski çizim görünür. Dört resim sw.js kurulum listesinde.
- **Test (.135, birleşik):** kaynak 168/169 — `gunyol` paralel yükte günün yolu 1. adımında boyama ekranını 5 sn içinde açamadı, tek başına 3/3 geçti; `dokunma` ve `sprint4` bu koşuda geçti. **Yayın paketi 169/169** (bu dal için ilk tam koşu). `test:dist`, `test:server`, dist `acilis` geçti. Çevrimdışı (dist, service worker): internet kesikken ana ekran 3D kasabayla açıldı; `ana-kasaba`, `acilis-dikey`, `meydan`, `umi-uyuyor` önbellekten 200. Canlıda 343 dosya md5 eşleşti; açılış, ana ekran ve Umi'yi Uyut 390x844'te açıldı, JS hatası yok.
- **Düzeltildi (.135):** `dokunma` 3 yaş 360px Harita'da `.tw-sp` ara sıra `#wmBobo`nun altında kalıyordu: Umi ekran açılırken yerine kayarken bir durağın (ör. `secret_hollow_bunny`) üstünden geçiyordu. `app.js` `wmPlace` Umi'ye yerine oturunca `.yerde` sınıfı verir (kayarken 600 ms, anında 60 ms); `#wMap .wm-bobo:not(.yerde){pointer-events:none}`. 6 denemenin 6'sında örtüşme yok; Umi testleri (bobo-life, bobo-paket01, kasaba-paket, kelime, kod-paketleri, sade, seruven) geçti.
- **Açık (test oynaklığı):** `sprint4` açılış süresi ölçümü yükte sınırı aşabiliyor (bu koşuda geçti); `gunyol` 1. adım yükte 5 sn'yi aşabiliyor.
- **Kapaklar tamam (100):** 6. Flow adımı 29 Aralık 22.40 işlendi; kapaksız masal yok, geçici kapak kalmadı.
- **Kalan işler:** Harita'da 3D kasaba en üste; yatay telefon 800x360 Harita; meslek ve menü ikonlarında `kareler/`; oyun ikonları ve duygular (Flow'da üretilecek); videolar.

## Tamamlanan son 3 iş

1. **`.137` Sprint 44 (kullanıcı: "Başla"; Harita düzeni H1, örnekler tuvalde, seçim Claude'a bırakıldı)**
   - **1 Harita H1:** `flow3d.js` `kasaba()` `#k3d`'yi eski çizim haritanın (`#wMap`) ÜSTÜNE koyar; etiketler: `K3_KISA` (Terzi Atölyesi → "Terzi", düğmenin tam adı aria-label'da), `K3_UST` (Garaj etiketi binanın üstünde, `.k3d-b.ust`). Yatay telefonda (`orientation:landscape` ve yükseklik ≤ 520) `#k3d` ızgara: kasaba solda, Kasaba Turu ve Sen söyle sağda.
   - **2 Menü ikonları 3D:** `kabuk.js` `NAV3` (Keşfet büyüteç, Boya palet, Masallar kitap, Uyku ay; Oyunlar emoji kalır), `app.js` `MAPB` ev ikonu. Resim yüklenince `.f3ok` emojiyi gizler; gelmezse resim kalkar, emoji kalır. 5 ikon + fırın zemini `sw.js` kurulum listesinde.
   - **3 Fırın odası:** `MEKAN['at7:firin'][2]='firin'` → sayfa zemini karaktersiz `zeminler/firin.webp`; bant ve canlı Fırıncı Ayı aynı.
   - **4 Test kararlılığı:** `sprint4` (açılış süresi ölçümü) `tools/test-paralel.mjs` `HIZ` listesinde (aynı 350 ms kuralıyla tek başına bir kez). `gunyol` ve `atolye25` iki kez 5 paralel testle birlikte koşuldu, düşmedi; düşerlerse artık nedeni yazarlar (tıklama noktasındaki öğe / oda oyununun durumu). Denetimler değişmedi.
   - **A Umi'nin mesleği:** `kabuk.js` `umiMeslek(nx)`: boyama gününde resmin konusuna (`th`) göre `kareler/umi-<meslek>.webp` (bahçıvan, aşçı, astronot, doktor, itfaiyeci, inşaatçı, kahraman; konusuz: ressam) + İngilizce etiket `.nx-m`. Öbür günler `NX3` sahneleri.
   - **B Kim söyledi? 2. seviye:** `atolye43.js`: 1. seviye bitince 5–7 yaşta `#hzKim2`; aynı dostun iki kelimesi art arda; `P.at43.kim` en yüksek seviye.
   - **Test:** yeni `tests/atolye44.cjs`.
   - **Sonuç (sprint44 dalında, .135 üstünde):** kaynak 170/170, yayın paketi 170/170. `.136` (flow-gorseller) üstüne birleştirildi: çakışmalar flow3d.js (iki dal da kasabayı #wMap üstüne koyuyordu, main hâli), styles.css (iki tarafın kuralları birlikte), paketler-09-15 (aynı düzeltme), package.json (atolye44 + flow3d-kart).
   - **Sonuç (.137, main üstünde):** kaynak 171/171, yayın paketi 171/171, test:dist ve test:server temiz. Harita'da Umi düğmeleri kapatmıyor (3 yaş 360 px, 4 deneme temiz).
   - **Uyarlanan 2 test (denetimler aynı):** `paketler-09-15` eski haritadaki kasaba dostuna ekrandaki konumuyla dokunuyordu; harita artık 3D kasabanın altında, ekran dışındaydı → önce ekrana kaydırır. `gunyol`: Harita açılınca sayfa "Bugün" durağına yumuşakça kayar (`app.js` `jrLayout`, .25'ten beri; `seruven` bunu ister); yükte bu kayma sürerken zorla tıklama boşa düşüyordu (yeni tanı satırı gösterdi: "noktadaki: yok") → önce kayma dursun.

1. **`.134` Sprint 43 (kullanıcı: "Başla")** — `atolye43.js` (`BDS_AT43`, atolye42'den sonra).
   - **1 Kelime Rafım** `#krKas` "Kasaba dostlarımdan": `P.at41.log`'daki her kelime karakter resmiyle, en yenisi başta, söylenenlerde 🎤; 3–4 yaşta yazısız.
   - **2 Teşekkür:** atolye42 `#hubHed` dokununca `bds-hediye` olayı → `#hubTes` (≥ 96 px); açık dost kartı varsa onu (`tes:1,id`), yoksa kalp (`tes:1,kalp:1`) geri gönderir; teşekküre teşekkür çıkmaz.
   - **3 Ana ekran sınırı:** `SIRA` (hubHed, hubTes, hubSelam, hubDost) içinden en çok 2'si görünür; ötekiler `hidden` bekler, yer açılınca görünür (MutationObserver).
   - **A Kim söyledi?** Hazinem `#hzKim` (3+ açık dost kartı): 3 tur, süre yok, yanlışta doğru karakter `.ipucu` ile parlar ve kelime yeniden söylenir.
   - **B Mutfak kartı** `#pksYaz` (ebeveyn `#pKasaba` içinde): bu haftanın resimli 3 kelimesi `outOpen` ile (okunuş `PRON` ya da `OKU`, öğreten karakter).
   - **Test:** yeni `tests/atolye43.cjs`.
   - **Sonuç:** kaynak 168/169: `atolye25` paralel yükte Keşif oyununun başlamasını 8 sn içinde göremedi; tek başına 3/3, 3 ağır testle birlikte 1/1 geçti, test değişmedi. Yayın paketi 169/169.
1. **`.133` Sprint 42 (kullanıcı: "Başla")** — `atolye42.js` (`BDS_AT42`, atolye41'den sonra).
   - **Ortak Sen söyle:** `BDS_SOYLE.kutu({id,ref,konum,en,tr,onSt})` atolye41'de; kasaba ve masal aynı kodu kullanır (`sayCheck` tek yerde, test denetler).
   - **1 Masalda Sen söyle** `#tlSoyle` (5–7 + mikrofon): sahnenin anahtar kelimesine dokununca; ≥ 2 yıldız `said()`; sayfa değişince kalkar.
   - **2 Teraryum:** "Söyle" düğmesi zaten vardı (`terSayShow`, S3-1); değişmedi.
   - **3 Haftalık rapor:** `weekText` sarılı (o hafta oynadıysa "Kasabada N dostla tanıştı, N kelime duydu, N tanesini kendi söyledi"); `#pWk` içinde `#wkKas` (geçen haftayla). Söyleme zamanı `P.at41.soyT`.
   - **A Akşam:** ritüelin "Bugünün kelimeleri"nde bugünkü son kasaba kelimesi karakter resmiyle `#ritK3d` (≥ 96 px, dokununca söyler).
   - **B Kardeşe dost hediyesi:** 5–7 yaşta Hazinem `#hzGon` → kardeş → açık dost kartı; `localStorage bds_dosthed` (3 gün); kardeşin ana ekranında `#hubHed`; selam kapalıysa (`bds_selamoff`) yok.
   - **Test:** yeni `tests/atolye42.cjs`; atolye41 testi aynı (düğme kimlikleri korundu).
   - **Sonuç:** kaynak ve yayın paketi 168/168, hiçbiri yeniden denenmedi.
1. **`.132` Sprint 41 (kullanıcı: "Başla", ebeveyn kartı P1)** — `atolye41.js` (`BDS_AT41`, atolye40'tan sonra), kayıt `P.at41` (log, bina, soy, selam).
   - **1 Ebeveyn "Kasabada öğrendikleri"** `#pKasaba` (Özet, Keşif kartının altında): bu hafta tanıştığı dostlar, duyduğu kelimeler (karakter resmiyle, söylenenler 🎤), dost kartı n/9, karaktere göre evde tek cümle (`EV`).
   - **2 Sen söyle** `#k3dSoyle` (yalnız 5–7 + `canMic()`): karakter kelimeyi söyleyince çıkar; app.js `sayCheck` (yıldızlı, cezasız); ≥ 2 yıldızda karakter sevinir, `P.at41.soy`.
   - **3 Her gün farklı tur:** `turSec()` 6 binadan 3'ünü güne göre seçer, bugün dokunulan binalar sona; `BDS_AT40.TUR` yerinde güncellenir.
   - **A Dostun selamı** `#hubDost` (ana ekran, ≥ 96 px): dost kartı açılmış ve bugün dokunulmamış karakter "seni özledi: kelime"; dokununca kelime yeniden duyulur, günde bir kez.
   - **B Tekerleme:** Hazinem açılmış dost kartı (`role=button`) üç kelimeyi ritimle söyler.
   - **Test:** yeni `tests/atolye41.cjs`; `atolye40` tur denetimi aynı (duraklar sırayla parlar ve adları söylenir), sabit sıra yerine o günün `TUR` dizisine bakar.
   - **Sonuç:** kaynak 167/167 (gezinti ve gezinti-2 paralel yükte yavaşladı, tek başına aynı 500 ms sınırıyla geçti), yayın paketi 167/167.
1. **`.131` Sprint 40 (kullanıcı: "Başla", masal adı M1)**
   - **1 "Paylaşan Umi":** `data.js` `bobo` masalı kanguru Umi'ye uyarlandı (ad, ilk sahne `tree`, kapak `apple`, ayıcık yok); `flow3d.js` `MASAL.bobo='orman-piknigi'`.
   - **2 İki yeni masal** (`atolye40.js` `MASALLAR`, TALES'e çalışma anında): `dino_vadi` Dinozor Vadisi (trex, dinoegg, sun, mom; 3D dinozor-vadisi), `pip_dogum` Pip'in Doğum Günü (cake, balloon, partyhat, heart; 3D dogum-gunu). Resim kimlikleri PICS'te olmalı (dino/family/party yok).
   - **3 Karakter kelimeleri:** `KELIME` (9 karakter × 3); dokunuşta sıradaki kelime `guide` + `heard(…,'3d')`; `flow3d.js` dokunuşta `window.BDS_3D_KELIME`'yi çağırır.
   - **A Kasaba Turu** `#k3dTur` (≥ 96 px): fırın → kütüphane → garaj, her durakta `.tur-on` + bina adı + karakterin ilk kelimesi; sonunda hepsi parlar. Binaya dokununca durur.
   - **B Kasaba Dostlarım** Hazinem `#hzDost`: 3 kelimesi dinlenen karakterin kartı açılır (`P.at40.dost`), 9 kart, soluk kapak.
   - **Test:** kaynak ve yayın paketi 166/166, hiçbiri tek başına yeniden denenmedi.
   - **4 Kararlılık:** `bobo` testi yükte açılışı 400 ms içinde bitiremiyordu (veri yarışı yok; 5/5 izlemede geç kayıt yok) → aynı denetim, görünene kadar en çok 5 sn bekler. `gezinti`/`gezinti-2` ekran süresi ölçtüğü için `test-paralel.mjs` `HIZ` listesine (yükte düşerse aynı sınırla tek başına bir kez).
1. **`.130` (kullanıcı: "3D Umi eski Umi'nin yerini alsın")**
   - `app.js` `umi3dOk(pose)` / `umi3dHtml(g,pose)`: `boboHtml`, `guideBtn` (ikiz kartları, karşılama, sihirbaz), `guideSvg300` (profil rozeti) ve kasaba haritası `townPose` 3D resmi (`<svg class="bobo3d"><image …umi.webp|babi.webp>`, `data-bobo-pose` korunur) verir. Babi de değişti (ikizler hep birlikte sunulur).
   - Çizim kalan yerler (gerekçe): uyku ve özel hareket pozları (nefes, alkış, yardım… 3D'de yok; `UMI3D_POZ` yalnız selam/sevinç), aksesuar ya da kıyafet takılı Umi (`P.bobo01`, `P.wear.on`; aksesuar çizime oturur), meslek kostümlü Umi, terzi/kuaförde giydirilen Umi. `html.no3d` ile topluca kapanır.
   - Video artık önce bütünüyle alınıp cihazdaki kopyadan oynar (canlı sunucu parça isteğine 200 döndürüyor; iPhone ilk açılışta oynatmayabilirdi).
   - Testler: `kabuk-40-42` (çiçek tokası) ve `kasaba-paket` (yeni karakter) denetimleri 3D resmi de kabul eder (kullanıcı kararı); `flow3d` 3D Umi/Babi ve çizim kalan pozları denetler.
   - Poza özel Studio resmi (varlik.js; canlıda `bobo/bedtime_pajama`, `bobo/painter_wave`) varsa o önce, yoksa 3D, en son çizim.
   - Test: kaynak ve yayın paketi 164/165; tek düşen `varlik` (poz önceliği) düzeltildi, iki modda tek başına geçti.
   - Açık: "Paylaşan Ayıcık Umi" masal metni Umi'yi hâlâ ayıcık anlatıyor (metin değişikliği kullanıcı kararı).
1. **`.129` dal `flow-3d` (kullanıcı: 3D Flow paketini bağla + S40–S43; "canlıya almadan sor")**
   - **Paket:** `src/assets-pack/flow-3d-v1/` (3 ZIP'in en yenisi `_3`, manifest sürüm 3: 9 karakter, 29 sahne, 9 video). Paketin `canli-karakter.js`'i ÇALIŞTIRILMADI; aynı davranış `flow3d.js`'te yeniden yazıldı. Derleme yalnız webp/jpg/mp4/json'u kopyalar.
   - **Kasaba:** Harita (`journey`) ekranında, serüven haritasının ALTINDA `#k3d` "Masal Kasabası" (eski harita ve 6 kapı korunur). Dokunma alanları manifest yüzdeleriyle; 56 px'ten küçükse aynı merkezde 56 px. Bina → fırın (`BDS_AT7` firin), terzi, garaj, kütüphane (`kitap`), ağaç ev (Keşif agacev), tiyatro (Kukla Tiyatrosu).
   - **Mekânlar:** fırın/terzi/garaj/kütüphane/tiyatro açılınca üstte sahne bandı `.s3d` + canlı karakter kartı, ekran zemini soluk sahne (`.scr.bg3d`).
   - **Canlı karakterler:** kart kapakla görünür, dokununca video kartın içinde (sessiz, tek video, `reducedMotion()`'da yok). Kasaba altında 9 karakter "Kasaba dostları".
   - **Olaylar** (`BDS_3D.olay`): doğru `roundWin` → aferin; yanlış `SFX.no` → tekrar-dene (dosya yokken sakin tam boy resim); masal dinle → dinle; uyku ekranı → uyku; profil ekranı → gule-gule. Dosya yoksa merhaba. Köşe kartı `#u3d` dokunulmaz, 3 sn.
   - **Sahne eşlemesi** (`flow3d.js` `MASAL`/`ODA`/`UYKU`): masallar duvar→gökkuşağı köprüsü, b3 Neşeli Tren→oyuncak tren, b7→yağmurlu gün, b11 Kayıp Civciv→çiftlik, b12 Gece Yolculuğu→yıldız tepesi, b15 Karlı Sabah→kar köyü, b21 Yaz Şenliği→şenlik, turn Sıra Kimde?→oyun parkı; Keşif agacev, denizalti→okyanus, uzay, senlik, orkestra→müzik odası, meslek→mutfak, ekspres→oyuncak tren, balon→sıcak balon, gozlem→orman kampı, doga→çiçek bahçesi, esnaf→pazar, liman→plaj; uyku→uyku bahçesi. Kullanılmayan: dinozor-vadisi, doğum-günü (uyan masal/oda yok), orman-piknigi (yalnız "Paylaşan Ayıcık Umi"ye uyuyor; o masal Umi'yi ayıcık anlatıyor → Bobo kararı bekleniyor).
   - **Karşılama/ödül:** Umi/Babi tam boy `#hubHi .r3d`, `#win .w3d` (seçili rehber).
   - **Çevrimdışı:** `sw.js` küçük 3D dosyaları kurulumda, gerisini görüldükçe; video `Range` → 206 (önbellekteki tam dosyadan). Önbellek adı sürümle değişir.
   - **Studio S40–S43:** 200 varlık, 80 boyama (780 → 860), Keşif'e 4 oda (gokkusagi, hatira, balon, hazine; 34 oda). "Yeni dünyalar" artık en son 6 oda (`KESIF.slice(-6)`). Ad temizliği: pure svgs / svg / crest.
   - **3–4 yaş:** kasabada resim üstü alan yok (binalar 56–95 px, birbirine yakın); altta resimli 6 büyük bina düğmesi (`#journey .k3d-tb`, ≥ 96 px). Oda bandı ekranın SONUNDA (terzi sahnesi yerinden oynamasın; önce bant üstteydi, `terzi-kuafor`/`sprint4` sahneyi ekran dışında buldu).
   - **Test:** kaynak 164/165 (`gezinti-2` "oda" geçişi 535 ms > 500; aynı yükte .128 de düştü, 503 ms; tek başına 430–467 ms), yayın paketi 164/165 (`bobo` yükte bir kez; tek başına 3/3). Çevrimdışı deneme: ilerleme, masallar, boyama, 3D kasaba açılıyor, dış istek 0.
   - **Bobo:** silinmedi. Kod adları (`boboHtml`, `bobo-life.js`, `#wmBobo`…) ve eski paket metinleri duruyor; kullanıcıya tek soru soruldu.
1. **`.128` Sprint 39 (kullanıcı: "Başla" → K1 + 4. madde dahil)**
   - **1 Keşif'e 6 yeni oda** (`content/kesif.json`, 30 oda / 363 kart): ruzgar (S34), elma (S35), dere (S36), kelebek (S37), fener (S38), papatya (S39); her birinde iki grup (dostlar + eşyalar), rozetli / numaralı festival sahne ve çıkartmaları alınmadı. "Umi soruyor" yeni odalarda da çalışır; komşu oda (`atolye38` `KOMSU`, tek yön): ruzgar→ekspres, elma→carsi, dere→liman, kelebek→gozlem, fener→agacev, papatya→elma.
   - **K1 kapı düzeni** (`kesif-ekran.js` `YENI_ODA`): üstte "Yeni dünyalar" şeridi (6 büyük kapı), altta "Bütün odalar". 3–4 yaşta ilk ekranda yalnız 6 yeni kapı + büyük `#ksHepsi`; açılan liste Keşif'ten çıkana kadar açık kalır. Testler: 3–4 yaşta önce `#ksHepsi`'ye dokunur (akış uyarlaması; denetimler aynı).
   - **2 "Yeni!" rafı ve çıkartma:** `atolye37` `YENI`/`DUNYA`/`PG` S34–S39 ile; ebeveyn "Bu ay yeni" 12 dünya.
   - **3 Masal "Kâğıt Tekne Yolculuğu"** (`atolye39.js`, `kagit_tekne`, TALES'e çalışma anında): 4 sahne (boat, duck, butterfly, star), 2 soru; arka plan yeni odaların Studio sahneleri (`taleScene` sarılı, `kesif-svg.js` gecikmeli; yoksa masalın kendi göğü).
   - **A Akşam fener yürüyüşü:** uyku ritüelinin "bugünün 3 kelimesi" fenerlerde (`ritWordsShow` sarılı, `.rit-fener`); kendiliğinden sırayla yanar, dokununca hemen yanar ve kelime söylenir; üçü yanınca ateşböcekleri. Ritüel bekletilmez.
   - **B Piknik sepeti:** Papatya odasında "Piknik Sepeti" kartları `#ksSepet`'e girer (4 yuva, `#spYeni`), kayıt `P.at39.sepet`; ebeveyn `#pPiknik` evde gerçek sepet önerisi.
   - **Düzeltme (atolye37, Sprint 37'den kalma):** "Yeni!" rafı sayfa seçimini yazarken bütün profili hemen kaydediyordu; modül geç yüklenince dışarıdan yazılmış profili (testte dünkü kayıt) eziyordu (`gunluk` yükte düştü). Artık seçim yalnız bellekte, bir sonraki olağan kayıtla saklanır.
   - **4 Test süresi (ölçüldü, alınmadı):** yalnız azaltılmış hareket: erisim 183 → 172 sn, yol 96 → 87 sn (%6–10). Bekleme de "sakinleşince" kısaltılınca `yol` (12 sn'lik boşta ipucu) ve `erisim` düştü. Küçük kazanç için testlerin normal (hareketli) görünümü sınamaktan vazgeçmesine değmedi.
0. **Studio S34–S39 içe aktarma (Sprint 39 ile `.128`'de yayına çıkar)**
   - 6 paket, 300 varlık, 0 red; kod yok, çalıştırılmadı. Şartnameye aykırı: paket başına 33–35 (rozet çıkartmaları, adlarda üretim numarası, tema klasörsüz sayfa); şartname Studio'ya henüz iletilmedi.
   - Boyama 660 → 780 (12 yeni tema `tools/studio-boyama.mjs` `TEMA`'da: windmill_hill→weather, kite_meadow→air, apple_orchard→fruits, jam_kitchen/daisy_tea_house→kitchen, paper_boat_stream→water, bridge_workshop/lantern_workshop→makers, butterfly_conservatory/firefly_trail→bugs, dewdrop_garden→plants, picnic_meadow→meals). `adTemiz` genişletildi (arma, milestone, icon, pose, jübile, baştaki/sondaki bağlaç).
   - **Bekleyen:** S34–S39 çıkartma/sahneleri Keşif'e alınmadı, `atolye37` "Yeni!" rafına eklenmedi (Keşif odası olmadan sayfa bitince çıkartma veremez; ikisi birlikte yapılmalı).

1. **`.127` Sprint 38 (kullanıcı: "önerinden devam et" → 1 · 2 · O1 · A · B)**
   - **O1 (`atolye38.js`):** her Keşif odasında `#ksOyna` "▶ Oyna": Umi odadaki kartlardan birini sorar ("Where is the dolphin?"), çocuk dokunur; 3 soru, bant `#ksSoru` (yapışkan). Yanlış yok: başka karta dokunulunca o kartın sesi çalmaz, "keşfedildi" sayılmaz, doğrusu parlar (`.ks-dogru`) ve Umi adını söyler. Doğru dokunuş Keşif'in kendi işleyicisine gider. Kayıt `P.at38.log`.
   - **A:** oyun bitince `#ksGez`: aynı konuda başka oda (`KOMSU`: liman↔denizalti, sato↔masal, carsi↔esnaf, ekspres↔uzay, agacev↔gozlem, comlek↔muze; yoksa en az gezilen oda), tek dokunuşla geçilir.
   - **B:** ebeveyn `#pKesif` "Keşif'te öğrendikleri": bu hafta kaç oyun, hangi odalar, bulunan kelimeler, evde "Where is the …?" oyunu.
   - **2 Studio şartnamesi:** `docs/STUDIO-SARTNAME.md` (klasör yapısı, adda zorluk etiketi ve rakam yok, rozet çıkartması yok, dosya adı paketler arası benzersiz, `meb_skill` listesi). `tools/import-assets.mjs` raporunda yeni bölüm "Studio şartnamesine aykırı" (dosya alınır, listelenir); S24–S33'te paket başına 32–34 kayıt çıkar.
   - **1 Test hızı (ölçüldü, değişiklik alınmadı):** bütün takımda sürenin **%57'si** sabit bekleme (4039 sn'nin 2321'i; en büyükleri gezinti 2×123, erisim 2×70, yol 55). Denenen "sakinleşme beklemesi" (DOM durgun + bekleyen zamanlayıcı yok + inen dosya yok + süren geçiş yok; üst sınır eski süre): kapsamı koruyan sürüm yalnız %2 kazandırdı (erisim 155 → 152 sn), çünkü ekranlar o sürede gerçekten geçiş oynatıyor; daha hızlı sürümler daha az öğe taradı (atölye 231 → 172) ve geçiş ortasında yanlış kontrast hatası verdi. Takıma eklenmedi. Gerçek kazanç için: testleri azaltılmış hareket (reduced motion) ile çalıştırmak — davranış değişikliği olduğu için kullanıcı kararı.
   - **Test sonucu:** kaynak 163/163; yayın paketi 162/163: `firca` (fırça akıcılığı, mobil CPU benzetimi, eşik 60 FPS) bu makinede düşüyor. Karşılaştırma: aynı anda .126 (canlıdaki) 3/3 düştü, .127 2/3 düştü; makine boşken ikisi de kare başına ~19 ms (oturum başında 16,6 ms). Uygulama değil makine yavaşlamış; test gevşetilmedi.
1. **`.126` Sprint 37 (kullanıcı: "zipleri işle, Sprint 37 planla" → "önerilerinden devam et" → O1 · 2 · 3 · A · B)**
   - **Studio S24–S33 içe aktarma:** 10 paket, 500 varlık, 0 red; ZIP'ler ayrı klasörde açıldı, kod çalıştırılmadı. `tools/import-assets.mjs`: yeni beceri etiketleri açık eşlemeyle (ince_motor → hareket ve sağlık; dikkat_ve_odaklanma, bilissel → matematik), tema klasörsüz boyama yolu (S28–S32) manifest temasıyla yerleşir. Boyama sayfası 460 → 660 (`tools/studio-boyama.mjs` `TEMA` 20 yeni tema).
   - **Studio adları temizlendi (eski paketler dahil, 162 sayfa):** zorluk etiketi ("(medium)", "detailed", "(orta)", "detaylı") ve üretim kilometre taşı numaraları ("1,400 …", "30th sprint …", "pure svg") çocuğa görünmüyordu (S20 ve S23 canlıda öyleydi). Kimlik dosya adından geldiği için çocuğun boyamaları korunur; kolay/orta hâli tek ad altında toplanır.
   - **2 Keşif (`content/kesif.json`, `tools/kesif.mjs`):** 6 yeni oda (liman, sato, carsi, ekspres, agacev, comlek; 18 → 24 kapı). Her paketteki "rozet" çıkartmaları ve numaralı nesneler (Studio'nun kendi kilometre taşları: "1.200 Saf SVG Kaptan Arması", "25. Sprint Kahramanı") alınmadı. Farklı paketlerde aynı dosya adı (S13 ve S24 `stk_sea_turtle`) eski Denizaltı odasında yeni çizimi gösterecekti: sonraki pakete önek (`S24_stk_sea_turtle`), eski kimlikler aynı.
   - **O1 (`atolye37.js`):** boyama ekranında `#yeniRaf` "Yeni!": her gün yeni paketlerden 4 sayfa (telefonda 2×2), dünküler bugün başkasına yer verir (`P.at37.raf`). 3–4 yaşta 2 büyük sayfa ve resimlerin ALTINDA (`tests/yas.cjs`: ilk resimler ilk ekranda kalmalı).
   - **A:** yeni paketlerden bir sayfa bitince (`finish` sarılı) aynı paketin Keşif kartlarından biri çıkartma (`P.at37.stk`): bitiş penceresinde `#yrStk`, Hazinem'de `#hzYeni` "Boyadıkça topladıklarım". Aynı sayfa ikinci kez vermez.
   - **B:** ebeveyn `#pYeni` "Bu ay yeni": 6 dünya, çocuğun yaşına uygun sayfa sayısı; dünyaya dokununca (`P.at37.oner`) ertesi gün ana ekranda `#hubYeni` (4 gün geçerli, kullanılınca kalkar); Yeni! rafı o dünyayı öne alır. (Planda 20 tema yazıyordu; sayfalarda tema bilgisi tutulmadığı için 6 dünya, Keşif'le aynı adlar.)
   - **3 Test hızı:** `s5-ortak` 1300 ms sabit bekleme → sihirbaz bitince devam: açılış 3,35 → 3,11 sn. Ölçüm: en yavaş 8 testte sürenin %25–60'ı sabit `waitForTimeout` (ör. `yol` 95 sn'nin 55 sn'si). Asıl kazanç bunları koşula çevirmek (sıradaki tur).
   - **Taramaların yakaladıkları (düzeltildi):** Yeni! başlığı karanlık temada okunmuyordu (kontrast 1.04); telefonda 4 sütunda Türkçe sözcükler bölünüyordu; Keşif "Odalar" düğmesi 64 px sınırında (yük altında 63,x) → 68 px.
   - Açılış 1203 → 1224 KB (gzip 374 → 377 KB): yeni sayfa listesi ve Keşif adları açılışta. Bütçe içinde.
1. **`.125` Sprint 36 (kullanıcı: "önerilerinden devam et" → O1 · 2 · 3 · A · B)**
   - **O1 (`atolye35.js`):** selam dinlenince kartın altında `#alCevap` "Reply to Can!": 3 resim (kalp/yıldız/çiçek) ve mikrofon açıksa `#alCevapKayit` (3 sn). Cevap gönderenin ana ekranına "Ela replied to you!" / "Ela sent you a star!" olarak düşer.
   - **A Sessiz selam:** masal sonunda `#alSessiz` (mikrofon gerekmez, 96 px resimler) → `bds_alselam[alıcı].tip`. Gönderen dokunma anında belirlenir (kayıt ya da silme beklerken profil değişirse yanlış kişi adına yazılıyordu; test bunu denetler).
   - **2 (`atolye36.js`):** ebeveyn `#pSelam`: bekleyen selamlar (kimden → kime, ses/resim, görüldü), Dinle / Sil, "Selamlar açık / Kapalı" (`localStorage bds_selamoff`); kapalıyken çocuk ekranlarında selam kutusu ve kartı çıkmaz. Gizlilik notu kartta.
   - **B:** ebeveyn `#pAileHafta` "Aile haftamız": iki kahraman, haftanın aile masalı, birlikte okuma ve selam sayısı (`bds_selamlog`), masalın kelimeleri; Yazdır / Resim olarak kaydet.
   - **3 Test hızı:** bir uygulama açılışı 4,7 sn → 3,35 sn. Sihirbazın yaş önizlemesi 1,6 sn bekletiyordu; testler artık aynı yaşa ikinci kez dokunuyor (uygulamanın kendi davranışı, 61 dosya; yaş önizlemesini sınayan `ergonomi-duygu` hariç). Tam takım 18:20 → **16:35 dk** (161 test; kaynak ve yayın paketi, son temiz ölçüm). 14 dk hedefine ulaşılmadı; kalan sabit bekleme `s5-ortak` 1300 ms (ilk oturum akışı) ve testlerin kendi beklemeleri. Hızlanınca `atolye25` yük altında oyun başlamadan durum okuyordu: 5 yerde okumadan önce oyunun başlaması bekleniyor (denetim aynı).
   - **Hızlanmanın ortaya çıkardıkları (yayın paketi):** (a) `atolye33` kardeş hediye kartı tam stil gelmeden çiziliyordu (çocuk açılıştan hemen sonra çizime girerse kart bir an küçük): kart artık tam stili bekliyor; aynı yardımcı `BDS_KH.stil` olarak ortakta (atolye29/33/34 kullanıyor, atolye34 bekçisi kopyayı yakalar). (b) `kart` testi boşta yüklenen ek dosyaları kartın ağ isteği sanıyordu: kart üretiminden önce ağın durulması bekleniyor (kart yine ağa çıkmamalı). (c) `kahraman` testinde rastgele hedef "balık" olunca "başka şekil" olarak çizilen yağmur ilk 3'te balık çıkıyordu (eskiden beri olan rastlantı, tanıyıcıyla ölçüldü): o hedefte top çiziliyor. (d) Çizim hediye kartları (`#draw .dw-gift`) 96 px sınırında yuvarlamayla 95,99 ölçülebiliyordu: 100 px.
1. **`.124` Sprint 35 (kullanıcı: "önerilerinden devam et" → O1 · 2 · 3 · A · B)**
   - **O1 (`atolye34.js` `OLAY`):** aile masalına dört olay örgüsü: dost, piknik, kayıp top, yağmurlu gün. Her hafta sırayla biri gelir (`haftaNo() % 4`), kardeşler o hafta aynı masalı paylaşır. Masal kimliği `aile_<olay>_<ben>_<kardeş>`. Hepsi ben → kardeş → ben → kardeş sırasıyla ilerler; adlara Türkçe ek gelmez. Testte belli bir olay `BDS_AT34.zorla(k)` ile seçilir.
   - **2 Test hızı:** `erisim` ve `gezinti` iki parçaya bölündü (`TEST_PARCA`; `-2.cjs` eşleri). Tarama sayıları bölmeden öncekiyle aynı: 156+156=312, 240+240=480. Tek başına bütün tarama: `TEST_PARCA=hepsi`. **Ölçüm: tam takım yine 18:20 dk** (kaynak ve paket): dört kanal baştan sona dolu, darboğaz sondaki uzun test değil toplam iş. Hızlanma için testlerin kendisini kısaltmak gerekir (ör. aynı tarayıcıyı paylaşmak).
   - **3 (`atolye35.js`):** masal sonunda `#alSoru` "Where is the umbrella?" (3 resim, yanlış yok: yanlışta Umi doğrusunu gösterir). Aile masalında atolye27'nin "Kimi sevdin?" sorusu çıkmaz. Masalın kelimeleri iki çocuğun Kelime Rafım'ına "masalda" olarak işlenir; kardeşinkiler `localStorage bds_ailekel`'de bekler, kardeşin profili açılınca işlenir.
   - **A:** mikrofon açıksa (`micOn`) masal sonunda `#alKayit` 3 saniyelik selam kaydeder. Ses yalnız cihazda kalır (IndexedDB `alsel|<kardeş>`, bilgi `bds_alselam`) ve 3 günde silinir. Kardeşin ana ekranında `#hubSelam` çıkar; dinlenmemiş selam varken aile masalı kartı bekler (en çok 2 kahraman kartı kuralı).
   - **B:** ebeveyn "Bu hafta" kutusunda `.pbh-ail35`: haftanın aile masalı ve akşam sorusu.
   - Testler: yeni `tests/atolye35.cjs`, `erisim-2`, `gezinti-2`.
1. **`.123` Sprint 34 (kullanıcı: "önerilerinden devam et" → M1 · 2 · 3 · A · B)**
   - **Ölçüm:** Sihirli Garaj köprüsü (34 KB) ve okul yolu (23 KB) app.js'e sıkı bağlı; her birinden yalnız ~8 KB taşınabiliyor, bu yüzden ayrılmadı.
   - **2 Kod düzeni:** **`kahraman-ortak.js`** (`window.BDS_KH`: tcap, boya, hafta, sev, HEDIYE, hed(tuz), svgRenkli, tuvaleKoy, kapali); gec.js'te atolye27'den önce. atolye27/29/31/32/33'teki kopyalar kaldırıldı (davranış aynı; 29 ile 33'ün farklı hediye tohumu korundu). atolye34 testi kopyaların geri gelmesini denetler.
   - **M1 (`atolye34.js`):** iki kardeşin bu haftaki kahramanları farklıysa çalışma anında `TALES`'e 'aile_<ben>_<kardeş>' masalı (4 sahne, `kim: ben|kardes`, `aile:1`). Masallar `#alMasal` (#taFocus altı), ana ekran `#hubAile` (teşekkür kartı yoksa). Sahne rozeti `#alSira` "Can's turn! · Sıra: Can".
   - **A:** masal bitince (finishTale sarılı) iki çocuğa `localStorage bds_birlikte[pid]` → Hazinem `#hzBirlikte` "We read together!".
   - **3:** Ayarlar > Görünüm'de "Kahraman kartları" Açık/Kapalı (`#sKh`, `P.khOff`) → `html.kh-off` selam/teşekkür/hediye kartlarını gizler, oda kartı süslenmez; masallar, oyunlar, defter kalır.
   - **B:** atolye23 `KART` 'aile': iki kahramanlı boş boyama sayfası + iki ad.
   - Testler: yeni `tests/atolye34.cjs` (iki profil).
1. **`.122` Sprint 33 (kullanıcı: "önerilerinden devam et" → K1 · 2 · 3 · A · B)**
   - **2 Kod düzeni:** eski 10 oyun (balloon, star, find, memory, shapes, letter, trace, spell, read, speak) + yalnız onların kullandığı 5 yardımcı (hintMark, starSvg, mover, zap, letterShape; toplam 11 KB) **`oyun-turu.js`**'e. `const GAMES` tablosu app.js'te sarmalayıcılarla. atolye32 bekçisinin izin listesine bu 10 ad eklendi (yalnız sarmalayıcıdan çağrılır; denetim aynı). Ses listesi aynı; açılış 1203 KB / 374 KB gzip.
   - **K1 (`atolye33.js`):** Hazinem defterinde kardeşin bu haftaki kahramanı `.kd-sib` (kardeşin adıyla, cinsiyetli hitap yok); dokununca "Ela's hero is the lion!".
   - **A:** 5–7 yaşta Serbest çizde `#dwGiftSib` "Draw a hat for Ela's lion!": kayıtta 160 px küçük resim `localStorage bds_sibgift[kardeş]` (son 3); kardeşin ana ekranında `#hubTy33` "A gift from Can!" (bir kez, `P.at33.ty`).
   - **3:** ana ekranda en çok 2 kahraman kartı: iki teşekkür kartı (#hubTy31 + #hubTy33) varken oda kartı süslenmez (atolye29 `unFav`, `BDS_AT33.odaGizle`).
   - **B:** ebeveyn "Bu hafta" `.pbh-aile`: ailenin kahramanları (en az iki çocukta kahraman varsa).
   - Testler: yeni `tests/atolye33.cjs` (iki profil, `load('p2')` ile geçiş).
1. **`.121` Sprint 32 (kullanıcı: "önerilerinden devam et" → D1 · 2 · 3 · A · B)**
   - **2 Kod düzeni:** oyun bölümünün yalnız 13 yeni oyunu (feed, bubble, pattern, where, count, paint, more, bpop, add, habitat, feel, odd, gpick) ve onlara özel yardımcılar (~19 KB) **`oyun-turu.js`**'e taşındı (ebeveyn-panel.js'ten hemen sonra). Planda 44 KB denmişti: oyun motorunun geri kalanı (GAMES, praise, win, nextRound, eski oyunlar …) app.js'le iç içe ve açılışta kullanılıyor, yerinde kaldı. `GAMES` kaydı app.js'te `(...a)=>feedGame(...a)` sarmalayıcılarıyla (tablo açılışta eksiksiz). Bekçi `tests/atolye32.cjs`. Ses listesi aynı; açılış 1202 KB / 374 KB gzip.
   - **D1 (`atolye32.js`):** Hazinem'de `#kdDefter`: kahraman sırası (masal seçimleri + hediye çizilenler), sayfa `#kdSayfa` yalnız yaşanmış anılarla (📖 masal, 🖍️ boyandı, 🎁 hediyeler).
   - **3:** sayfada kelime `#kdSoz` (dinle); 5–7 + mikrofon açıksa `#kdMic` → app.js `sayCheck` (yıldızlı sonuç, `said`).
   - **A:** `#kdMasal`: kahramanın geçtiği başka masal (`TALL()` sahnelerinde `w/p`), dokununca `openTale`.
   - **B:** atolye23 `KART` 'kd' "Kahraman defteri": boyalı resim, anılar, hediye çizimleri (`GN_C`; ebeveyn paneli açılınca önbelleğe alınır), yazdır / PNG.
   - Testler: yeni `tests/atolye32.cjs`.
1. **`.120` Sprint 31 (kullanıcı: "önerinden devam et" → U1 · 2 · 3 · A · B)**
   - **2 Kod düzeni:** ebeveyn paneli (sofra kartı, 3 saniyede özet + birlikte 2 dakika, renderParent, ebeveyn hatırlatması, haftalık kartlar; 25 KB) app.js'ten **`ebeveyn-panel.js`**'e taşındı (masal-ekran.js'ten hemen sonra, açılış listesinde). Sınır baştan otomatik çıkarıldı: app.js'in kullandığı adlar ve bağımlılık zinciri (wkKey, wkBadge, wkApply, weekReport, cardName, LN, wkSched, weekText, weekRange; 2 KB) app.js'te kaldı; çıktı yardımcıları (printNow, a4Svg, outOpen …) de app.js'te. Bekçi `tests/atolye31.cjs` (izinli: renderParent, renderRem, remApply, togDone). 7 testin `__t` kancası `get` yazımına çevrildi (duyulan, ebeveyn-halka, kart, kopru-odev, ozet, sade, yol; denetimler aynı). Ses listesi birebir aynı; açılış 1202 KB / 373 KB gzip.
   - **U1 (`atolye31.js`):** uyku `#stopFav` kartında bugünkü hediye (`.sf-hd`, çocuğun çizimi); dokununca "The fox loves your crown!".
   - **3:** Sanat Duvarı'nın (Albüm içinde `#myArt`) üstünde "Kahramanlarıma hediyelerim" şeridi `#hdStrip`, dokunulan büyür.
   - **A:** ertesi gün (1–3 gün) ana ekranda `#hubTy31` "Thank you for my crown!" (bir kez; `P.at31.ty`).
   - **B:** ebeveyn "Bu hafta" `.pbh-yol`: kahramanın haftası (masal seçimi → boyama → hediye).
   - Hediye kaydı artık türünü de taşır (atolye29 `meta.hg`, `P.at29.hd[].g`). Testler: yeni `tests/atolye31.cjs`.
1. **`.119` Sprint 30 (kullanıcı: "önerinden devam et" → K1 · 2 · 3 · A · B)**
   - **2 Kod düzeni:** masal motoru (masal modu, kendi sesinle oku, masal sonrası anlama/sıralama; 25 KB) app.js'ten **`masal-ekran.js`**'e taşındı. index.html'de app.js'in hemen arkasında (açılış listesi `tests/acilis.cjs` ACILIS_BETIK'e bilerek eklendi). İlk denemede tam takım 4 testte gerçek bir hata yakaladı: dönen kullanıcıda app.js yüklenirken ana sayfayı çizip `tpic`/`bgSvg`'yi çağırıyordu. Bu yardımcılar (tpic, tFill, tl, sceneBg, skipFree, narT, bgSvg + sahne listeleri, ~4 KB) app.js'te kaldı; bağımlılık tek yönlü. `tests/atolye30.cjs` bekçisi app.js'in masal-ekran.js adlarından yalnız ekran/dokunma ile çalışan 5'ini kullanmasına izin verir. `tools/js-ilk.mjs` + `tools/build.mjs` artık ek dosyaları da böler (`app-ilk.json` → `ek['masal-ekran.js']`, gövdeler app-2.js'e): açılış 1202 KB / 373 KB gzip, değişmedi. 3 testin `__t` kancası `get` yazımına çevrildi (tur6, yas, haklar; denetimler aynı). Ses listesi birebir aynı.
   - **K1 (`atolye29.js` `hubFav`):** ana ekran `#hubOda` kartında sevilen kahraman oda resminin köşesinde (`.ho-fav`), "Tilki seni çağırıyor! · The fox wants to play!"; kart her çizimde yeniden süslenir (MutationObserver), kardeş önerisine dokunulmaz.
   - **3:** `#favBoya` resim boyanınca (`P.done`) "You painted the fox! 🎉"; ertesi gün aynı öneri çıkmaz (`P.at29.by`).
   - **A:** 5–7 yaşta Serbest çizde `#dwGift` ("Draw a crown for the fox!", günün hediyesi): kahraman tuvale konur, kayıtta eser kahramanın adıyla (`artPut` sarılı, `meta.w/hd`), `P.at29.hd`.
   - **B:** ebeveyn "Bu hafta" `.pbh-oyun`: akşam için 2 dakikalık kahraman oyunu.
   - Testler: yeni `tests/atolye30.cjs`.
1. **`.118` Sprint 29 (kullanıcı: "önerinden devam et" → U1 · 2 · 3 · A · B)**
   - **2 Kod düzeni:** 22 oda oyunu (`MINI`) `kitler.js`'ten yeni **`kesif-oyun.js`**'e taşındı (davranış aynı). kitler.js `window.BDS_KESIF_OYUN(H)` fabrikasını çağırır; köprü 7 ad verir (`box, cue, mgBtn, mgRow, tekil, mgCiz`, `MG` okuyucu), geri `MINI` ve `rnd` döner. Sınır kapsam çözümlemesiyle (eslint-scope) çıkarıldı. `gec.js`, `sw.js`, `tools/build.mjs` listelerinde kitler.js'ten önce; `tools/katalog-cikar.mjs` iki dosyayı birlikte okur (katalog çıktısı aynı).
   - **U1 (`atolye29.js`):** uyku ekranında `#stopFav` (.gun-c): sevilen kahraman + "Good night, fox!"; dokununca Umi "Bugün tilki seninleydi".
   - **A:** boyama ekranında (`#home`, `#buddy` altında) `#favBoya` → `openPic(id)`.
   - **3:** Kelime Rafım'da sevilen kahramanın kartında ❤️ (`.kr-fav`).
   - **B:** ebeveyn "Haftanın kartları"na `fav` sekmesi (atolye23 `KART`): boş çizgi boyama sayfası, çocuğun adı, yazdır / PNG.
   - Ortak kaynak: `BDS_AT27.sevilen()` (son seçim bu haftaysa o, yoksa haftanın favorisi). Testler: yeni `tests/atolye29.cjs`.
1. **`.117` Sprint 28 (kullanıcı: "önerinden devam et" → K1 · ilerleme · T1 · A · B)**
   - **K1 (`atolye27.js`):** masal sonu sorusunda seçilen kahraman `P.at27.fav` (+ haftalık `P.at27.sec`); bu hafta seçildiyse masal kapağında `#tlSelam` (resim + "Hello!" balonu, ≥ 96 px; dokununca Umi "The fox says hello!"). `openTale` sarılı.
   - **İlerleme (`atolye26.js` `ilerleme`):** "Bu hafta" kutusunda `.pbh-i`: bu hafta ikinci zorluğa geçen odalar (`P.at25.pas` ilk bitiş tarihi) + masallarda en çok sevdiği.
   - **A sesle seçim:** 5–7 yaşta, ebeveyn mikrofonu açtıysa (`micOn`, `canMic()`) `#tlSoru` ve `#k3Soru`'da "🎤 Söyle" (`.ses-mic`, 96 px); tanınan kelime en yakın seçeneği seçer (`lev`), anlaşılmazsa nazik tekrar. Testte sahte `webkitSpeechRecognition`.
   - **B Hazinem `#hzFav`:** haftanın en çok seçilen kahramanı (yalnız varsa). Resimler `paintWith(colorOf)` ile boyalı.
   - **T1:** kitler.js oyunlarını ayırma yapılmadı.
   - Testler: yeni `tests/atolye28.cjs`.
1. **`.116` Sprint 27 (kullanıcı: "önerilerinden devam et" → usta odalar · M1 · deneme · A · B)**
   - **İkinci zorluk 8 odada daha (`kitler.js` `usta(n)`, yalnız 5–7):** 101 her dost iki kez, 103 bilet sırası (`G.sira`, `.k3-sira`; yanlış durakta "Our ticket says…"), 105 dört renk + en az iki kristal,
     106 aletlerden önce boya rengi, 107 yavaştan hızlıya, 110 alçaktan yükseğe, 111 dere sırasıyla, 112 iki takımyıldız. Sıra dışında Umi ipucu verir, yıldız yok.
   - **B takımyıldız adı:** 112 bitince 5–7 yaşta üç ad (`data-mg="ad"`, `AD_LIST`) → `P.at23.ad[c]`; uyku göğünde (`atolye23` `adOf`) o adla.
   - **A kardeşin ezgisi:** kendi ezgisi `localStorage bds_ezgisib[pid]`; başka profilin son 4 günlük ezgisi uyku ekranında `#stopEzgiSib` ("Ada senin için bir ezgi yaptı").
   - **M1 masal sorusu (`atolye27.js`):** `finishTale` sarılı; masal sahnelerinin kelimesinden (`s.w`) iki resim, `#tlSoru` (`data-tlsoru`). 3–4 yaşta tek başına, 5–7 yaşta kelime avının ardından.
     Umi soruyu kutlama (`#cele`) ve "Sonuna kadar devam ettin" penceresi (`#win`) kapanınca sorar. Dikkat: app.js `rnd()` argümansız kesir döndürür (kitler.js'teki `rnd(a,b)` başka).
   - **Deneme haftası (`kayit.js`):** özetin her gününe "(N dk, N resim, N masal)"; kartta "Bugün kendiliğinden kaydedilen".
   - Testler: yeni `tests/atolye27.cjs`.
1. **`.115` Sprint 26 (kullanıcı: "önerdiğin sırayla yap" → Ö1 · Z1 · aile denemesi · A · B)**
   - **Ö1 (`atolye26.js`):** Özet sekmesinde `#pHl`'nin hemen altında "Bu hafta" kutusu (`#pBuHafta`: son 7 gün oynadığı gün, `SAYAC.resimHafta()`, ilk kez bu hafta görülen kelime (`P.wctx`), bu akşamın sohbet sorusu `BDS_GUN.lines()`).
     Katlanır kartlar (`.pk-kat`, başlık `role=button`, `aria-expanded`, Enter/Boşluk): pGun, pKamp, pHafta, pMail, pRo, pAy; açık olanlar `localStorage bds_pkat`. Kartlar yerinde, hiçbiri kaldırılmadı.
     Testlerde bu kartlara dokunan 5 test (atolye15/19/23/24, kelime-rafi) paneli "bölümler açık" (bds_pkat) açacak biçimde uyarlandı; kontroller aynı.
   - **Z1 (`kitler.js` `usta(n)`):** 5–7 yaşta oda bir kez bitince (`P.at25.pas[n]`) 102 Baloncuk 7, 104 Dondurma 4 top, 108 Rüzgâr Çanı 4 nota, 109 Yaprak Defteri 4 yaprak. 3–4 yaşta değişmez. 104'te iki yanlıştan sonra doğru tat parlar.
   - **A Umi'nin sorusu (`soruSor`):** oda bitince 1,7 sn sonra `#k3Soru`: odanın ilk rafından iki resim, "Which one did you like?"; seçince Umi kelimeyi tekrar eder (`heard`), yıldız yok.
   - **B Ezgi defteri:** 108'de "Kendi ezgin" (`data-mg="kendi"`), üç boru → `P.at26.ezgi`; uyku ekranında `#stopEzgi` (.gun-c) çalar.
   - **Aile denemesi:** `docs/DENEME-AILELERI.md`'ye "Bu sürümde yeni olanlar", yeni `docs/DAVET.md` (kısa davet metni). Gönderim kullanıcıda.
   - Testler: yeni `tests/atolye26.cjs`. `tests/kahraman.cjs` ara sıra düşüyordu (rastgele hedef gökkuşağıyken testin çizdiği yağmur yayı gökkuşağı tanınıyordu): hedef gökkuşağıysa test top çizer; kontrol aynı.
1. **`.114` Sprint 25 (kullanıcı: "önerinden devam et" → S1 · kitap · T1 · A · B)**
   - **S1 ana ekran oda önerisi (`kitler.js` `hubOda`, `#hubOda`, hubHero'nun altında):** bugün girilmemiş oyunlu bir Keşif odası (günlük, profile göre sabit; akşam `SAKIN_ODA`); dokununca `odaAc`+`odaGir` ile doğrudan açılır.
     Bugün girilen odalar `P.at25.gun` (odaGir yazar). 3–4 yaşta yazılar `html.quiet` ile gizli, kart sahne resmiyle ≥ 96 px.
   - **A kardeşin odası:** oda oyunu bitince `localStorage bds_odasib[pid]={n,d,nm}`; başka profil dün/bugün bitirdiyse öneri o oda ("Ada dün buradaydı!"), dokununca Umi söyler.
   - **Benim Haftam (`atolye18.js` `WT.oda`):** Kasaba Günlüğü `k:'oda'` anıları kitaba "Keşif'te … oyununu oynadın" sayfası (kelimenin PICS resmiyle), en fazla 2.
   - **B Keşif pasaportu (`atolye7.js` `odaPas`, Hazinem `#a7PasOda`):** yalnız oyunu bitirilmiş odaların damgası (`P.at25.pas[n]={d,em,t}`), boş kutu ve sayı yok.
   - Dikkat: öneri kartı 58+ kitlerini (studio-paketler-4.js) kendisi yüklemez (`paketler-58-72` testi bunu denetler); kit yoksa odanın simgesi, `bds-pk3` gelince sahne resmi.
   - **T1:** değer metinlerinin ertelenmesi yapılmadı (ölçüm: app.js'te 8 okuma, ~25 KB / ~8 KB gzip).
   - Testler: yeni `tests/atolye25.cjs`.
1. **`.113` Sprint 24 (kullanıcı: "önerinden devam et" → O1 · H1 · gök · ölçüm · A · B)**
   - **9 oda oyunu (kitler.js `MINI` 101–109, aynı kalıp; Keşif'te artık 22 mini oyun, oyunsuz oda yok):** 101 Salıncak (it → üç yükseklik, dört ağaç dostu), 102 Baloncuk (üfle/patlat, 3–4 yaş 3, 5–7 yaş 5; üflemeden patlatınca ipucu),
     103 Yıldız Treni (dört durak), 104 Dondurma (sipariş: 3–4 yaş 1, 5 yaş 2, 6–7 yaş 3 top; yanlış tatta "Let us find…"), 105 Kaleydoskop (dört palet), 106 Marangoz (aletler sırayla; yanlışta "First: …", iki yanlıştan sonra doğru alet parlar),
     107 Su Çarkı (yavaş/hızlı/çok hızlı), 108 Rüzgâr Çanı (ezgi tekrarı: 3–4 yaş 2, 5–7 yaş 3 nota; yanlışta yeniden dinletir, iki yanlıştan sonra doğru boru parlar), 109 Yaprak Defteri (3–4 yaş 2, 5–7 yaş 3 yaprak + damga).
     Testler oyun durumunu `window.BDS_MG()` ile okur.
   - **H1 Haftanın kartları (`atolye23.js` `#pKamp`):** Kamp (P.at23.cs) + Yıldız Treni bileti (P.at24.tr) + Minik Marangoz (P.at24.mr) + Yaprak Defteri (P.at24.yp); yalnız bu hafta kartı olanlar sekme (`data-pkt`), Yazdır / PNG.
   - **Gök dolsun (`#stopSky.cok`):** haftanın bütün takımyıldızları tek gökte (boş yer yok); dokununca sırayla parlar, Umi adlarını söyler.
   - **A:** oda bitince kelimesi (bird, rainbow, train, icecream, star, duck, water, cloud, leaf, kite, boat) Kelime Rafım'a ("Oyunda", `wctx(id,'oyun')`). Odanın resmi rafa taşınmadı (raf yalnız PICS resimlerini çizer).
   - **B:** oda bitince Kasaba Günlüğü'ne `k:'oda'` anı (atolye15 `GTXT.oda`); ebeveyn "Bu akşamın sohbet sorusu" odaya özgü soruyu `window.BDS_ODA_Q`'dan alır (ör. "Yarın dışarıda hangi yaprakları bulabiliriz?").
   - **Ölçüm (değişiklik yok):** data*.js ~250 KB. Resimler (PICS, 303) açılışta küçük koddan kuruluyor ve oyunların çoğu kullanıyor (açılışta 48'i okunuyor); data2 (değerler) / data3 (resim eklemeleri, tema göçü) app.js'ten doğrudan `const` olarak okunuyor.
     Güvenli ayırma app.js'te okuma yerlerini bir erişim işlevine çevirmeyi gerektirir; bu turda yapılmadı.
   - Testler: yeni `tests/atolye24.cjs`.
1. **`.112` Sprint 23 (kullanıcı seçimi: K1 ortak kalıp · H1 ebeveyn kartı · 3 açılış · A Gökyüzüm · B kardeşin teknesi)**
   - **Oda oyunları (kitler.js `MINI` 110–112, mevcut mini oyun kalıbı):** 110 Uçurtma (uçurtma + süs + rüzgâr; Uçur; üç rüzgârda da uçunca yıldız; "Low and slow / Higher / So high"),
     111 Kâğıt Tekne (tekne seç, durağa dokun; dört durak → yıldız; kayıt `localStorage bds_boats[pid]`), 112 Yıldızlı Kamp (eşya + takımyıldız; 5–7 yaşta yalnız sıradaki yıldız 96 px düğme `.k3-yd`,
     3–4 yaşta bütün gök tek düğme `.k3-gokb`; bitince `P.at23.cs` ← {c,g,d,t}). Oyunlar kartındaki sayı artık koddan: `${GRUP.length} köşe, ${ODA.length} oda, ${MINI} mini oyun`.
   - **B kardeşin teknesi:** son 4 günde başka profil tekne yolculuğunu bitirdiyse 111'de "Ada bu tekneyle yüzdü" kartı (`.k3-sib`, dokununca Umi söyler). Yarış yok.
   - **H1 `atolye23.js` `#pKamp`** (ebeveyn Özet, Benim Haftam'ın altında): bu haftanın son takımyıldızı Paket 112'nin 1200×800 kartında (çocuğun adı), Yazdır / Resim olarak kaydet. Kamp yoksa ipucu.
   - **A Gökyüzüm `#stopSky`** (uyku ekranı, `.gun-c`): bugünkü (yoksa son) takımyıldız küçük gökte; dokununca "Bunlar senin yıldızların". Kamp yoksa çıkmaz.
   - Dikkat: `dk()` biçimi sıfırsız (`2026-12-9`), tarih penceresi karşılaştırmayla değil `dkOff(i)` kümesiyle.
   - **Açılış (yalnız dist, `tools/build.mjs` `EK_BLOK`):** kapsam ölçümüyle (sabah/akşam, 3/6 yaş, dönen kullanıcı) açılışta hiç çalışmayan Studio blokları kendi eş dosyalarına (toplam 98 KB): `paket-acilis.js` → `acilis-ek.js`, `studio-paketler.js` → `studio-ek.js`:
     paket-1 theme-tokens, bobo-character, town-map-config; paket-2 terrarium-config; paket-4 emotion-regulation; studio 02 kasaba, 07 mevsim, 08 dostlar. Adları kendi dosyasında "bekçi" (getter; önceden tanımlı ada dokunmaz, testlerin "paketsiz" durumu bozulmaz): erken okunursa eş dosya o an
     eşzamanlı yüklenir, yoksa açılıştan 2,5 sn sonra arka planda. Açılışta kalanlar ve nedeni: boyama şablonları + fırça dokuları (kitap.js açılışta okur), 14 hareket (app.js açılışta CSS ekler), uyku ritüeli (BDS_SCENES).
     Açılış **1297 → 1199 KB, 396 → 371 KB gzip**. Yeni test `tests/acilis-ek.cjs` (test:dist): açılışta xhr yok, arka planda gelir, erken okumada yüklenir. Yeni bir blok eklemeden önce aynı ölçümü yap.
   - Testler: yeni `tests/atolye23.cjs`; kaynak ve yayın paketi tam takım.
1. **`.111` Studio paketleri 110–112 (kullanıcının "tüm paketler 7" zip'i)**
   - Zip ayrı klasörde açıldı, betikler çalıştırılmadı. Karşılaştırma: S1–S23'ün 1150 çizimi bizdekilerle aynı; yeni olanlar yalnız 110 Gökkuşağı Uçurtma Tepesi, 111 Kâğıt Tekne Deresi, 112 Yıldızlı Kamp Çadırı.
     Bizde farklı görünen eski dosyalar (paket-2/3, 81, drop-01, STUDIO_MANIFEST) bizim düzelttiğimiz sürümler; üstlerine yazılmadı. `android-bridge/` (Kotlin/TS) mağaza paketlemesi en sona bırakıldığı için alınmadı.
   - `tools/kod-paket-cevir.mjs` denetiminden geçti → `studio-paketler-4.js` (`BDS_PACK110..112`); konuşma işlevleri `CIKAR` ile çıkarıldı (uygulama kendi sesini kullanır).
   - Keşif odaları 36 → 39 (`kitler.js`): 110 Uçurtma Tepesi (Sanat ve Renkler), 111 Kâğıt Tekne Yolculuğu (Doğa ve Bilim; 97 Kâğıt Gemi Deresi'nden ayrı ad), 112 Yıldızlı Kamp (Masal ve Dil). Katalog ve `kesif-odalari` testi 112'ye kadar.
   - Kullanıcının gönderdiği "giriş kapağı" görseli S23'ün özet kartı; içerik (Kuş Gözlem Kulesi boyama sayfaları, çıkartmalar) zaten `.102`'de uygulamada.
1. **`.110` Sprint 22 "Ölç, sonra hafiflet" (kullanıcı seçimi K1 · Ç1 · S1; A + B plandaki gibi)**
   - **Ölçüm (S22-1):** ilk ekrana kadar app.js'in %78'i hiç çalışmıyor (753 KB kaynaktan 588 KB).
   - **Yayın paketinde bölme (S22-2):** `tools/js-ilk.mjs` (`npm run js-ilk`) tarayıcı kapsam ölçümüyle (giriş ekranı, 3 ve 6 yaş sihirbaz, dönen kullanıcı; gec.js modülleri engelli) açılışta çalışmayan üst düzey işlevleri `app-ilk.json`'a yazar (662 işlev, 422 KB).
     `tools/build.mjs` yalnız dist'te bu işlevlerin gövdesini `app-2.js`'e taşır, app.js'te `function ad(){return __lz(k,this,arguments)}` yönlendirici kalır. `app-2.js` gec.js listesinin başında yüklenir ve sw.js önbelleğine eklenir;
     ondan önce çağrılan işlev dosyayı eşzamanlı yükler (hiçbir çağrı kaybolmaz). Kaynak app.js değişmez; `app-ilk.json` eskiyse build bölmeyi atlar ve `acilis` testi düşer (`npm run js-ilk`).
     **Açılış 1679 → 1297 KB (gzip 529 → 396 KB).** Bütün takım yayın paketi üzerinde de çalıştırıldı: `npm run test:paket` (`BDS_DIST=1`).
   - **Kitapta kelime avı (S22-3):** `atolye22.js` (`BDS_AT22`), Kütüphane kitabının sonunda (5–7; hediye kitapta yok, orada teşekkür var); Benim Haftam'da çocuğun kendi kelimeleri. Av `BDS_AT21.huntBox` (masalla ortak).
   - **Büyüteç (A, Ç1):** bulunan kelimeler `P.at21.hw`; Kelime Rafım kartında 🔍 (`.kr-c.hunted`).
   - **Sevgi kalbi (S22-4, K1):** teşekkür duvarındaki çizimin altında kalp (`data-tylove`, 96 px) → `localStorage bds_love` → kardeşin ana ekranında uçan kalp `#hubLove`.
   - **Kardeş sabahı (B, S1):** günün ilk ana ekranında kardeşin dünkü anısı ince şeritte `#hubSib` (bds_sibmem), dokununca Umi okur ve kapanır, günde bir (`P.at22.sd`).
   - Test `tests/atolye22.cjs`; `atolye21` testi tuvalin yerini renk seçiminden sonra ölçüyor (sayfa kayınca fırça tuval dışına düşüyordu).
1. **`.109` Sprint 21 "Masalda kelimeler, kardeşten teşekkür" (kullanıcı "Başla": T1 · M1 · E1 · A · B)**
   - `atolye21.js` (`BDS_AT21`, gecikmeli). **Masalda kelimeye dokun (T1):** 5–7 yaşta `#tlNarr .kws .kw` noktalı alt çizgili düğme (44 px), sahnenin kelimesi (`sc.w`, `.key`) ana resmi parlatır (`.kw-glow`) ve `heard` yazar;
     3–4 yaşta yazı düğmesi yok, dinleme modunda ana resme dokununca kelime. Kelime işaretleme `#tlNarr` değişince (MutationObserver) yapılır; app.js'e dokunulmadı, `gecis` 300 ms altında.
   - **Kelime avı (A):** 5–7 yaşta `finishTale` sarılır; masal bitince 3 cümle (`#khBox`, `data-khw`), hedef kelime cümlede aynen geçen anahtar kelimeden; yanlışta Umi o kelimeyi okur, 2 yanlışta ipucu.
   - **Teşekkür çizimi (M1):** hediye kitabın sonunda `#a14Ty` (4 renk, kalın fırça, `data-tyc`, `#tySend`; boşsa göndermez). Resim IndexedDB `ty|alıcı|zaman`, liste `localStorage bds_thanks` (40). Hediye kitaplar artık `fromPid` taşır.
   - **Teşekkür zarfı (E1):** göndericinin ana ekranında `#hubTy` → `#tyOv` çizim + Umi; **Teşekkür duvarı (B):** Hazinem `#hzTy`.
   - **S21-3 açılış ayırma: yapılmadı.** Haftalık rapor / aile kartı / yazdırma işlevleri ana dosyada tek tek küçük (100–470 bayt) ve dağınık; "ebeveyn hatırlatması" bölümü 826 bayt. Taşıma kazancı birkaç KB, riski yüksek. Açılış 1679 KB.
   - Test `tests/atolye21.cjs`.
1. **`.108` Sprint 20 "Kitaplar ve kelimeler" (kullanıcı seçimi H1 · K1 · M1; A + B plandaki gibi)**
   - **Kardeşe hediye kitap (S20-1, H1):** kendi Benim Haftam'ının sonunda kardeş düğmeleri (`#a14Gf`, `data-gift`); kopya `localStorage bds_giftbook`'a (12 kayıt, ses kaydı yok).
     Kardeşin rafında kurdeleli kapak ("Kardeşimden · ad", `.a14-cov.gift`), Kütüphane açılınca Umi "X sana bir kitap gönderdi!". Hediye kitapta mikrofon ve kapak seçimi yok.
   - **Dokunulabilir kelimeler (S20-2, K1):** 5–7 yaşta sayfa cümlesi kelime kelime düğme (`.a14-w`, `data-kw`, noktalı alt çizgi); resmin kelimesi (`.key`) resmi parlatır ve `heard` yazar.
     3–4 yaşta yazı düğmesi yok; resme dokununca kelime söylenir (`#a14Pg.yg`, 96 px). Sayfa kelimesi `pg.w` (Benim Haftam anıları) ya da `pics[0]`.
   - **En sevilen sayfa (A):** 5–7 yaşta kendi kitabının sonunda sahnenin altında sayfa resimleri (`#a14Fv`, `data-kfv`); seçilen kapak olur (`BDS_AT18.setCover`, `fav` haftalık yeniden hesaplamada korunur).
   - **Uyku öncesi kitap (B):** uyku ekranında `#stopBook` (`.gun-c`, ritüelde görünür): haftanın kitabından günün sayfası, "Umi okusun".
   - **Benim kitaplarım (M1):** yatay kayan tek sıra, okunmamış başta.
   - **S20-3 açılış: yapılmadı.** app.js'teki ebeveyn kodu tek parça değil (profiller, macera yolu, ruh hâli sorusu ve açılışta bağlanan düğmelerle iç içe; testler `__t` ile bu adlara erişiyor). Güvenli ayırma ayrı bir sprint ister; açılış 1679 KB'ta kaldı.
   - Test `tests/atolye20.cjs`.
1. **`.107` Sprint 19 "Paylaşılan anılar" (kullanıcı "Planladığın gibi başla": Y1 · J1 · S1 · A · B)**
   - **Benim Haftam çıktısı (S19-1, Y1):** ebeveyn Özet sekmesi `#pHafta`: Yazdır (`#phPrint`) ve Resim olarak kaydet (`#phPng`), kitap gibi her yaprakta 2 sayfa (`BDS_AT18.bookSvg`); birden çok hafta varsa seçim.
   - **Kavanoz rafı (S19-2, J1):** 15 yıldızda kavanoz dolar; 15. bilmecede Umi tekerlemesi + kutlama (atolye17 `answer`), dolu kavanozlar Hazinem'de rafta (`.jar-shelf`, yeni dolan parlar; `P.at18.jc`).
   - **Sen de oku (A, S1):** ebeveyn izniyle (`P.kidRec`, `#phKid`) 5–7 yaş Benim Haftam'da her sayfada büyük mikrofon (`#a14Mic`, en çok 12 sn); kayıt IndexedDB `kv|pid|kitap|sayfa`, sayfa çocuğun sesiyle çalar (`window.BDS_KIDVOICE`). "Kayıtları sil" ebeveyn kartında. 3–4 yaşta yok.
   - **Kardeş bilmecesi (B):** `gunAdd` müze/foto/tamir anılarını `localStorage bds_sibmem`'e de yazar (4 gün, 12 kayıt); diğer çocuk profilinin bilmecesinde `src:'kardes'` ("Ada onun fotoğrafını çekti!").
   - **Açılış (S19-3):** `tools/kod-paket-cevir.mjs` `BOL`: Paket 09'un `terrarium-v2-scenes.js` dosyası `studio-paketler-1b.js`'e (teraryum ekranı zaten pk1b'yi bekliyor; boyama şablonları açılışta kalır) → **1698 → 1679 KB** (hedeflenen ~1660'a varılmadı).
   - **Test dayanıklılığı (S19-4):** `kahraman` arada düşüyordu: test hedef çizimi yalnız ilk noktadan buluyordu, yıldız ile ayın ilk noktası aynı. Artık bütün çizgiler karşılaştırılıyor.
   - Test `tests/atolye19.cjs` (sahte mikrofonla kayıt dahil).
1. **`.106` Sprint 18 "Kendi hikâyem" (kullanıcı "Başla" dedi; önerilen seçimler D2 · H1 · K1 · A · B)**
   - **Benim Haftam (A, H1)** `atolye18.js` (`BDS_AT18`, `window.BDS_MY_BOOKS`): her hafta çocuğun kendi kitabı; sayfalar o haftanın anıları (`P.at15.wk`, `gunAdd` artık haftalık da yazar) + boyadığı resimler (`P.days`).
     Kütüphane'de üstte "Benim kitaplarım" rafı (`#a14My`, yeni kitap parlar, Umi haber verir). Kitaplar `P.at18.wb`'de donar, anılar silinse de kalır.
   - **Bilmece kaynakları (S18-2):** Postane'de götürülen renkler (`P.at7.at14.pc`), Şenlik'e konan eşyalar (`P.at16.si`), okunan kitaplar (kapak resmiyle), 5–7 yaşta boyanan resimler.
     Az sorulan anı öne geçer (`P.at17.qs` çözülenler listesi). Soru metni kaynağa göre (`qText`).
   - **Bilmece kavanozu (S18-3, D2)** Hazinem'de `#hzJar`: doğru bilinen her bilmece kavanoza yıldız (en çok 15 görünür), 5–7 yaşta sayı; altında son 8 bilmecenin resmi (`data-jr`, dokununca Umi söyler).
   - **Akşam bilmecesi (B):** sofra kartında `#pSofQ`, ebeveynin yüksek sesle soracağı ipucu + cevap (yalnız ebeveyn tarafında). `renderSofra` sarılır.
   - **Ebeveyn kapı seçimi (S18-4, K1):** Plan sekmesi `#pKapi`, küçük resimlerden en çok 4 atölye (`data-kapi` → `P.at7.today`), "Umi seçsin" temizler; 3–4 yaş "Bugün için" bu kapıları gösterir.
   - **Açılış (S18-1):** Paket 13 (Meslekler) `studio-paketler-1b.js`'e (`tools/kod-paket-cevir.mjs` `B1`); oyun listesinde kalır, `openJobs` pk1b bekler → **1722 → 1698 KB**.
   - Test `tests/atolye18.cjs`; ad çakışması bekçisi atolye18'i de tarar.
1. **`.105` Sprint 17 "Düzen, derinlik ve hız" (tasarım seçimi Claude'a bırakıldı)**
   - **Atölye kapıları (S17-1):** `#at7` artık kapı ızgarası (`.a7-doors`). 3–4 yaşta önce "Bugün için" 4 büyük kapı (2×2) + "Tüm atölyeler" (`#a7All`, `BDS_AT7.showAll()`);
     5–7 yaşta bütün raflar. Önerilen oda parlar (`.a7-room.sug`, `BDS_AT7.suggest()`: gidilmemiş en yeni oda, yoksa en az gidilen); yeni oda varsa Umi davet eder (`.a7-tour`).
     Testlerde 3–4 yaşta listede olmayan oda beklenirken `BDS_AT7.showAll()` çağrılır.
   - **Kasaba Bilmecesi (S17-2)** `atolye17.js` (`BDS_AT17`, gecikmeli): ana ekranda günde bir soru `#hubQuiz`, çocuğun kendi anısından (Müzem, Doğa Albümü, tamir edilen oyuncak);
     anı yoksa çıkmaz. Seçenekler resimli (3–4 yaş 2, 5–7 yaş 3, `data-hq`); ilk yanlışta doğru seçenek parlar; doğru → `hw()` aralıklı tekrar, `P.at17.qd`.
   - **Aile Görev Kartı (B)** ebeveyn Plan sekmesi `#pGorev`: haftada bir ekran dışı görev, en çok gidilen yeni atölyeye bağlı, İngilizce kelimeleriyle; "Yaptık" → İyilik Ağacı yaprağı (`P.at17.gw`).
   - **Hız (S17-3):** Masallar geçişi kabuk.js `rafNav` (düzen ölçümü ve kopyalama kaldırıldı, değişiklik gözlemcisi 120 ms gecikmeli), app.js Umi şeridi ortalaması bir kare sonra,
     ilk masal ziyareti kaydı 400 ms sonra → 4× yavaş işlemcide ~250–290 ms'den belirgin düşüş, `gecis` art arda geçiyor.
     Açılış: `tools/studio-boyama.mjs` listeyi yoğun yazıyor (82 → 44 KB; uygulamanın gördüğü veri birebir aynı) → **1759 → 1722 KB** (hedef 1700'e 22 KB kaldı: kalan büyük parçalar açılışta kayıt yapıyor).
   - **Ad çakışması bekçisi (S17-4):** `tests/atolye17.cjs` atolye7/8/14/15/16/17'deki `closest('[data-…` adlarını tarar, iki dosyada aynı ad varsa düşer.
1. **`.104` Sprint 16 "Kasabada şenlik ve tamir" (tasarım seçimi Claude'a bırakıldı)**
   - `atolye16.js` (+ `atolye16-svg.js`, `npm run atolye16`; Keşif ve hikâye rafı): **Şenlik Meydanı** (tepsiden eşya ekle, sürükle, davul; 5–7 yaşta sayı görevi; Sanat Duvarı'na kaydet),
     **Oyuncak Tamiri** (iğne / tornavida / fırça; 3–4 yaş tek adım, 5–7 iki adım). Tamir edilen oyuncak Kütüphane'de "Teşekkürler dostum!" kitabıyla döner (`BDS_EXTRA_BOOKS`; sayfada `art` alanı).
   - Kardeş mektubu: Mektup Yaz'da aynı cihazdaki diğer çocuk profili alıcı (`localStorage bds_sibmail`, `data-msib`); kardeşin ana ekranında zarf hemen çıkar.
   - Aylık mektup (`kelime-rafi.js` `month().ex`): kitaplar, Müzem, Doğa Albümü, mektuplar, aile kaydı, tamir, şenlik. Günlük: şenlik / tamir anıları.
   - Test `tests/atolye16.cjs` (gec.js'teki her modül ve atölye görseli sw.js CORE'da: çevrimdışı denetimi dahil).
   - Ad çakışmaları dersi: `data-tl` Trafik'in, `data-ms` Mevsimler'in, `data-bk` Mühendis'in; yeni atölyede yeni ad seç.
1. **`.103` Sprint 15 "Kasabada yaşayan anılar" (kullanıcı seçimi Claude'a bıraktı: F1 · B1 · A · B)**
   - `atolye15.js` (+ `atolye15-svg.js`, `npm run atolye15`; Keşif ve hikâye rafı): **Doğa Fotoğrafçısı** (ortada sabit kare, hayvan geçer, deklanşör → Doğa Albümü; hareket azaltılmışsa adım adım),
     **Mektup Yaz** (resim + dost → ertesi gün ana ekranda zarf `#hubMail`, cevap `#mailOv`; P.at15.mail), **Kasaba Günlüğü** (`#stopGun` uyku ekranında, ritüelle birlikte; ebeveyn `#pGun` sohbet sorusu; anılar `BDS_GUN.add`),
     **Birlikte Oku** (ebeveyn `#pRo` sayfa sayfa kayıt → IndexedDB `ro|pid|kitap|sayfa`; Kütüphane'de "Ailem okusun", `BDS_FAM`). Ebeveyn `#pMail` haftanın mektupları.
   - Kukla Tiyatrosu'na S21 kuklaları + kukla sahnesi (`K3.sahne.puppet`); Hazinem'de 400 boyama tacı; `tools/test-paralel.mjs` `ozen`'i de yükte bir kez tek başına dener.
   - Test `tests/atolye15.cjs` (sahte mikrofonla kayıt dahil); atolye8 artık 5 kilometre taşı bekler.
1. **`.102` Sprint 14 "Kasabaya altı yeni yer" (kullanıcının seçtiği tasarımlar K2 · M1 · P1 · L2)**
   - Studio S18–S23 içe aktarıldı (300/300): boyama 340 → 460 sayfa (12 yeni tema eşlemesi `tools/studio-boyama.mjs` TEMA), Kahramanım kostümü 35 → 59 (`tools/studio-kasaba.mjs` KOST + `kahraman.js` KOST_TR). Yeni beceri adları `SK_ALIAS`'ta.
   - Keşif Merkezi 18 oda (`content/kesif.json`); ekran önce **oda kapıları ızgarası** (K2), kapı odayı açar, "Odalar" geri götürür (`kesif-ekran.js`, `#ksDoorsW` / `#ksRoom`).
   - Yeni atölye rafı "Keşif ve hikâye" (`atolye14.js` + `atolye14-svg.js`, `npm run atolye14`; `BDS_AT7.addRoom({raf:'kesfet'})`):
     Müze Atölyesi (toprağı parmakla süpür → fosil → Müzem rafı), Gökkuşağı Postanesi (renkli kapı; 5–7 yaşta numaralı), Kütüphane Köşesi (kapak ızgarası + Umi sayfa sayfa okur, yer imi).
   - Test `tests/atolye14.cjs`; kesif-kukla ve erisim kapı akışına uyarlandı, atolye8 üç raf bekler.
1. **`.101` A2 Kelime Rafım + B2 aylık mektup (kullanıcının seçtiği tasarımlar)**
   - `kelime-rafi.js` (gecikmeli): ekran `#kraf`, Hazinem'deki "Kelime Rafım" kartından açılır. Çocuğun bütün kelimeleri, boyadığı hâliyle resim, İngilizce + Türkçe,
     kaç farklı yerde karşılaştığı kadar yıldız (3–4 yaşta rakamsız). Süzgeç: Hepsi / Boyadı / Oyunda / Masalda / Atölyede. Karta dokununca Umi söyler.
   - Nerede duyuldu: app.js `wctx(id,c)` → `P.wctx` (heard: kaynağa göre masal/atölye/oyun, learn: oyun, finish: boya). Eski profillerde P.done ve P.learned'den tamamlanır.
   - Ebeveyn Özet sekmesi `#pAy` "Bu ay neler değişti?": Kelimeler / Atölyeler / Öneri kartları, Yazdır, Resim olarak kaydet (PNG, cihazda).
   - Test `tests/kelime-rafi.cjs`; erişilebilirlik taraması `#kraf`'ı yeni ekran kurallarıyla tarar.
1. **`.100` Sprint 13 + Umi'nin Boya Dersi (kullanıcının seçtiği C tasarımı)**
   - **Boya malzemeleri** `boya-malzeme.js` (gecikmeli): boyama ekranında resmin köşesindeki Fırça düğmesi → tepsi: Kova, Sulu boya, Pastel, Kara kalem, Keçeli + Umi'nin ders şeridi.
     Dokun = bölge malzemenin kendi uygulamasıyla boyanır (tarama, zikzak, ıslak leke + koyu kenar, paralel çizgi); sürükle = elle boyama; çizgi dışına taşmaz.
     "Umi göstersin" üç büyük bölgeyi boyar, sonra çocuğun resmine döner. 3 denemede "öğrendin". Katman çarpma karışımıyla, IndexedDB `md|profil|resim`; geri al, silgi, Baştan, Bitti/Sanat Duvarı katmanla birlikte.
     5+ yaşta (Doku düğmesiyle aynı kural); 3–4 yaşta araç sırası olduğu gibi. Sınıf öneki `bm-` (Meydan `md-` ile çakışıyordu).
   - **Atölye sözlüğü** `atolye-sozluk.js` (`npm run atolye-sozluk`, elle değiştirme): sözlükte olmayan 36 atölye kelimesi atölye çizimiyle `XPICS`'e; `byId`/`heard` bulur, oyun turlarında ve aralıklı tekrarda çıkar; boyama listesi ve sayılar değişmez; öbekler harf/heceleme oyunlarına gelmez.
   - **Okumadan gezinme:** 3 yaşta dokunarak ulaşılan 30 eski ekran `tests/erisim.cjs`'te; Karıştır ve Tekrar dinle simgeli.
   - **Koyu tema:** 46 ekran görüntüsüyle gözden geçirildi; Adım Adım Çiz kartları düzeltildi.
   - **Test düzeni:** `tools/test-paralel.mjs` süre ölçen testleri (gecis, firca, acilis) yükte düşerse bir kez tek başına dener, özette yazar; eşikler aynı.
   - **Sıradaki (.101):** kullanıcı seçti: A2 Kelime Rafı + B2 aylık mektup (telefonda üç kart). Tasarım: canvas "Kelime albümü ve aylık mektup: seçenekler".
   - Testler `tests/boya-malzeme.cjs`, `tests/s13-sozluk.cjs`.
1. **`.99` Sprint 12: Kalite denetimi ve öğrenmeyi bağlama**
   - **Erişilebilirlik taraması** `tests/erisim.cjs` (axe-core, `devDependencies`, yerel dosya): bütün çocuk ekranları + 9 atölye odası + 12 Keşif sekmesi + Kukla sahnesi,
     açık/koyu × 6/3 yaş (276 tarama). Kontrast, düğme adı, resim metni, etiket. **152 ihlal → 0** (90 kontrast, 50 düğme adı, 12 küçük dokunma hedefi).
     3 yaşta ayrıca: her çocuk ekranında 🏠 (harita, dur, gece bilerek hariç), yeni ekranlarda ≥ 96 px ve simgesiz yazılı düğme yok.
   - Sessiz modda (`html.quiet`) `.qtx` artık ekrandan gizli ama sesli okuyucuya açık (düğme adları buradan geliyordu).
   - Koyu tema: ana ekran rafı ve atölye raf başlıkları `light-dark()`; açık zeminli kartlarda (selam, tema albümü) yazı rengi sabit koyu.
   - **Atölye kelimeleri tekrara:** `hw(en,tr,src,a)` çizim kimliğini de saklar; `P.at7.w[k].r/lv` aralıklı tekrar (20 sa, 3, 7, 14, 30 gün).
     Bilgi Yarışması ilk 3 soruyu zamanı gelen atölye kelimelerinden atölye çizimiyle sorar (`BDS_AT7.revDue/revDone`). Sözlükte resmi olan 11 kelime zaten `heard()` ile oyun tekrarına giriyordu.
   - **Umi'nin işaret parmağı** atölyelerde, Keşif'te ve Kukla'da (`yol.js` idleTarget).
   - **Kasaba pasaportu** (öneri A): 9 atölye (ilk girişte damga + küçük damga anı) + 12 Keşif kategorisi, Hazinem'de; 3–4 yaşta sayı yok; ebeveyn panelinden yazdırılır.
   - **"Bu hafta neyi birlikte deneyelim?"** (öneri B, ebeveyn Plan sekmesi `#pTry`): en az girilen atölye + tekrar zamanı gelen kelime → evde 2 dakikalık tek öneri, hafta boyunca aynı.
   - Testler `tests/erisim.cjs`, `tests/s12-kalite.cjs`.
1. **`.98` Sprint 11: Açılışı küçült (ilk stil dosyası)**
   - **İlk stil** (`tools/css-ilk.mjs`, `npm run css-ilk`, ~3 dk): tarayıcı kapsam ölçümüyle (5 ekran × açık/koyu × 3 yaş + akşam, büyük yazı, az hareket, kardeş; her ekranda ayrı ölçüm)
     giriş / sihirbaz / ana ekran / Kim oynuyor? kuralları → `styles-ilk.css` (1069 kural, 91 KB). Açılışta yalnız o; tam `styles.css` ilk ekrandan sonra **en sona** (`gec.js` `fullCss`, kural sırası korunur).
     Kaynak tek: `styles.css` değişince `npm run css-ilk`; `tests/acilis.cjs` güncelliği denetler. Ana ekran ve giriş yalnız ilk stille piksel piksel aynı (4 durumda %0 fark).
   - **Önce → sonra:** 1984 KB / 586 KB gzip → **1735 KB / 538 KB gzip** (46 dosya). Test sınırı 1800 / 560 KB.
   - **Açılış ölçümü** artık ilk çocuk ekranının göründüğü karede sayfanın içinden alınır (reload 'load' olayını beklediği için arka plan yüklemeleri sayılıyordu).
   - **Bekçi:** `tests/acilis.cjs` `ACILIS_BETIK` — index.html'e yeni betik eklenirse test düşer (yeni modül `gec.js` listesine).
   - **Anında açılış resmi** (öneri A): Studio S4 açılış çizimi `index.html`'e gömülü `#bootSplash`; ilk ekran çizilince `gec.js` kaldırır.
   - **Cihaz sağlık kartı** (öneri B, Verilerim): kaplanan yer, boş yer, son 5 açılışın ortalaması (`bds_acilis`), yer azsa yedek uyarısı. Yalnız telefonda.
   - **Yapılmayanlar:** `app.js` bölümleri iç içe (Terzi/Garaj aralığında `heard`, teraryum, ressam da var; Garaj açılışta oyun listesine kaydoluyor); resim verileri (`data*.js`) elle yazılmış kaynak biçimini değiştirmeyi gerektiriyor.
   - Test `tests/s11-ilk.cjs`.
1. **`.97` Sprint 10: Hızlı açılış**
   - **Ölçüm düzeltildi** (`tests/acilis.cjs`): eskisi yanıt gövdelerini beklemeden topluyordu (57–1127 KB oynuyordu). Artık ilk ekran göründüğü andaki JS/CSS listesi alınır,
     boyutlar `dist/` (küçültülmüş) ve gzip ile hesaplanır. `ACILIS_LISTE=1` ile dosya dosya döküm.
   - **Önce → sonra:** 58 dosya / 2219 KB küçültülmüş / 667 KB gzip / ilk ekran 715 ms → **46 dosya / 1984 KB / 586 KB / ~600 ms** (4× yavaş işlemci, bu makine).
     Hedef 1000 / 350 KB'a ulaşılmadı: kalanın çoğu `app.js` (696 KB), `styles.css` (339 KB), veri dosyaları (`data*.js` 250 KB). Test sınırı geri gitmeyi yakalayacak şekilde 2050 / 600 KB.
   - `gec.js`: 13 ekran modülü (tema, tanıma, kahraman, keşif, kukla, atölyeler, verilerim, kayıt, kitler, meydan) ilk ekran çizilince sırayla arka planda; yüklenince yalnız onların kancaları o anki ekran için bir kez çalışır.
     Sokak tabelası `BDS_GEC.ready`'yi bekler. `studio-paketler-1b.js` (+paket 11) ve paket-masal (teraryum sahnesi) de ilk ekrandan sonra; `PK1B_SCR` album/gallery/terra/world eklendi.
     **Denenip geri alınanlar:** paket 09 (sihirli şablonlar açılışta PICS'e eklenir), 10 (arayüz ikonları açılışta yerleşir), 13 (Meslekler oyunu açılışta kaydolur), uyku sahnesi (akşam doğrudan Umi'yi Uyut açılır).
     **Yapılmayanlar:** stil dosyasını bölmek (yalnız 23 KB ekran kimlikli), `app.js` bölmek (ebeveyn kodu dağınık; Terzi+Garaj yalnız 48 KB).
   - **Çevrimdışı hazır** (öneri A, Verilerim): önbellekte kaç dosya var, "Hepsini şimdi indir". **Hafif mod** (öneri B): süs animasyonları/geçişler/gölgeler kapanır, açılışta uygulanır; yavaş telefon (ortanca kare > 50 ms) yalnız öneri yazar.
   - Test `tests/s10-hiz.cjs`.
1. **`.96` Sprint 9: Toparla ve parlat**
   - **Gerçek hata düzeltildi:** oyunlar (Bul bakalım vb.) Studio boyama sayfalarını kart olarak gösterebiliyordu ("turtle doctor"); `sibs()` artık yalnız `PICS`, `nextRound` Studio resmini oyun eşdeğerine (`gameP`) çevirir. `nazik` testinin ara ara düşmesinin sebebi buydu. Test `tests/oyun-studio.cjs`.
   - **Ana ekran** (`kasaba-raf.js`): Keşif / Atölyeler / Kahramanım / Tema kartları "Kasabada bugün" yatay rafında (kaldırılmadı, taşındı); haritanın altında Fırın / Klinik / Park tabelaları (96 px, atölyeyi doğrudan açar);
     haftanın atölyesi tabelası parlar (öneri B; tema okyanus → Veteriner, dinozor → Geri Dönüşüm, yoksa haftaya göre).
   - **Akşam kapanışı** (öneri A): `#stopStory` "Bugün kasabada" — o gün girilen atölyelerden en çok 3 kart + Umi'nin tek cümlelik anlatımı (`P.at7.day`).
   - **Ebeveyn Gelişim:** `#pAtolye` "Atölyelerde neler yaptı?" (tamamlanan atölyeler, keşif sayısı, bu hafta duyulan atölye kelimeleri `P.at7.w`, kelime köşesi sahneli yazdırma). Aferin kartına aile aferin ikonu.
   - **Studio görselleri:** şenlik sahneleri rozet kutlamasında, dünya mutfağı sofrası fırında ("pizza İtalya'dan…"), saat ustası Babi Günüm'de.
   - **Ses listesi** Sprint 4–9 modüllerini de okur (+130 cümle, 9.398). `kasaba-paket` testi sabit bekleme yerine duruma bakar.
1. **`.95` Sprint 8: "Sağlık ve doğa" rafı; Studio S16–S17**
   - S16–S17: 100 dosya, 0 kurala uymayan (yaş bandı / düz yol / bilim eşlemeleri raporda). 40 boyama sayfası → 340. Yeni tema eşlemeleri: eco_recycling→plants, traffic_vehicles→land, healthy_body→rooms, mini_doctor→helpers. 6 yeni kostüm (35).
   - Atölye ekranı (`atolye7.js`) iki raflı: "Kasaba işleri" + "Sağlık ve doğa"; başka modül `BDS_AT7.addRoom/addBadge/addMilestone` ve ortak yardımcılar `BDS_AT7.h` ile bölüm ekler.
   - `atolye8.js` (görseller `npm run atolye8` → `atolye8-svg.js`, gecikmeli 128 KB): Geri Dönüşüm Parkı (3–4 yaş 2 kutu, 5–7 yaş 5; park temizlenir; ev görevi = öneri A),
     Trafik (ışık dokununca değişir, süre yok; dur/geç), Minik Mühendis (blok ekle/sürükle, dişli/türbin döner, yapı Sanat Duvarı'na PNG olarak), Minik Doktor (oyuncak ayı, 4 araç) + Beş Duyu,
     Sağlıklı Gün (bugünü işaretle, 14 gün saklanır, seri yok) + 20 sn fırçalama tekerlemesi (öneri B).
   - Ebeveyn Plan sekmesi: "Aile aferin kartı" (`#pAferin`: bu hafta işaretlenen alışkanlıklar) + ev görevi "Yaptık ✓" → İyilik Ağacı'na yaprak (`vtAdd('leaf',…,'mission')`).
   - Hazinem: 4 yeni madalya + beş duyu rozeti; 320 / 340 boyama kalkanları kurdelenin sonraki basamakları. 800/850 armaları kullanılmadı.
   - Testler: `tests/atolye8.cjs` (yeni), `atolye7` kilometre taşı 4, gezinti `at8`.
1. **`.94` Sprint 7: Kasaba Atölyeleri (Fırın, Veteriner, Mevsimler/Günüm, Bilgi Yarışması); Studio S14–S15 + yaş bandı eşlemesi**
   - **S7-0 eşleme** (`tools/import-assets.mjs`, kullanıcı onayıyla): Studio yaş bandı zorluğa göre açıkça daraltılır (`3-5`+easy → 3-4, `5-7`+medium → 5, `5-7`+hard → 6-7);
     zorluk klasörü olmayan boyama yolu dosyadaki zorluğa göre `coloring/<tema>/<zorluk>/` altına yerleşir; meb_skill `zaman` → matematik, `saglik` → hareket ve sağlık. Hepsi raporda listelenir.
     S13–S15 yeniden alındı: 0 kurala uymayan. Boyama sayfası 300 (easy 130, medium 130, hard 40). Yeni tema eşlemeleri: bakery_world→kitchen, clocks_time→rooms, vet_animals→pets, seasons_calendar→weather.
   - **Kasaba Atölyeleri** (`atolye7.js`, ekran `#at7`, kasabada `#hubAt7`; görseller `npm run atolye7` → `atolye7-svg.js`, gecikmeli 128 KB):
     Fırın (first/then/last + Umi'nin İngilizce siparişi kadar tepsi, "Siparişi sen ver" aile siparişi = öneri A), Veteriner (4 bakım aracı → hayvan mutlu; 4 hayvan → rozet),
     Mevsimler (3–4 yaş 2 seçenek, 5–7 yaş 4; iki yanlışta ipucu) + Günüm (sabah→öğle→ikindi→uyku sıralama), Bilgi Yarışması (Babi sunucu, Umi aynı takımda; puan / geri sayım yok; 3–4 yaş 2, 5–7 yaş 3 seçenek).
   - **Mevsim penceresi (öneri B):** ana ekran kartı gerçek takvime göre mevsimi ve 3 kelimesini gösterir (`BDS_AT7.season`).
   - **Hazinem:** atölye rozetleri + 300 boyama kurdelesi + 50 kelime iki dil mührü (ilerleme çubuğu, baskı yok). 700/750 armaları kullanılmadı (çocuğa anlamlı bir ölçüye karşılık gelmiyor).
   - **Kostümler:** 8 yeni Studio pozu (fırıncı, saat ustası, veteriner, mevsim kâşifi, yarışma sunucusu) Kahramanım ve Kukla Tiyatrosu'nda (29 kostüm).
   - İçerik paketi `at7` (Verilerim'den kapatılabilir). Test `tests/atolye7.cjs`; gezinti `at7` ekranını da kapsar.
1. **`.93` Sprint 6: Keşif Merkezi, yeni giriş, Kukla Tiyatrosu, Verilerim; Studio ZIP S11–S13**
   - Içe aktarma: `tools/import-assets.mjs` artık meb_skill eşanlamlarını açıkça eşler ve raporlar (muzik→müzik, turkce/dil→türkçe, doga/bilim→fen, hareket→hareket ve sağlık, genel→beceri yok).
     S11 yeniden alındı (4 ikon artık var), S12 60 dosya (24 boyama), S13 40 dosya (10 boyama) alındı; **S13'ün 10 orta boyama sayfası alınmadı** (`age_band "5-7"` tanımsız; geçerli: 3-4, 5, 6-7). Toplam boyama 250.
   - **Keşif Merkezi** (`kesif-ekran.js`, ekran `#kesif`, kasabada `#hubKesif`): veri `content/kesif.json` → `npm run kesif` (`tools/kesif.mjs`) → `kesif.js` (açılış 19 KB) + `kesif-svg.js` (gecikmeli 264 KB).
     12 kategori sekmesi (Studio ikonları), sahne "gözlem penceresi", "N … Dostunu Keşfet" kart grupları (TR başlık + EN alt yazı, x/N sayaç); 134 kart. Dokununca iki dilli dinletilir, `P.kesif` + kelime defteri; ABC grubunda ilk harf söylenir.
   - **Yeni giriş + sihirbaz** (`styles.css` sonu + `giris.js`): tam ekran sahne, büyük "Maceraya Başla", ebeveyn notları kart; yatay tablette iki sütun. Sihirbazda Umi/Babi balonu, ilerleme çubuğu, yaş kartları ızgara. Test kimlikleri değişmedi.
   - **Kukla Tiyatrosu** (`kukla.js`, ekran `#kukla`; Atölye kartı `#kkGo`, Kahramanım'da "Kukla"): kendi kahramanı, 21 kostüm, 4 esnaf, deniz dostları, kendi resimleri arasından 3 kukla; perde açılır, sürükle, dokun → konuşur;
     Dans / Selam / Gölge (ışığa yaklaşan büyür, uzaklaşan küçülür; "big/small" görevleri) / Perde → alkış + günlük. Eski Gölge Tiyatrosu (meydan.js) aynen duruyor.
   - **Verilerim** (`verilerim.js`, Ayarlar → Veri ve gizlilik): profil özeti, profil başına dışa aktarma (başka cihazda yeni profil olur), güvenli geri yükleme (denetim + önizleme + onay; bozuk dosya reddedilir, hiçbir şey değişmez),
     Anı kutusu (çevrimdışı HTML, betiksiz), içerik paketleri (kapatılan bölüm çocuktan tamamen kalkar, eserler kalır). Hata kaydı 30 → 50.
   - **Android ikon/açılış**: `tools/ikon-uret.mjs` S4 marka dosyalarını kullanır (yatay/dikey açılış ayrı); PWA ikonları da yenilendi.
   - Gezinti taraması 1366×1024 görünümünü ve kesif/kukla ekranlarını da kapsar.
   - Testler: `tests/kesif-kukla.cjs`, `tests/verilerim.cjs` (yeni); `tests/ayarlar.cjs` geri yüklemede önizleme onayını tıklar.
1. **`.92` Sprint 5: çizim tanıma + kahraman + drama; Studio ZIP S10–S11**
   - S10 (şenlik, masal sahnesi, plaj, masal kurucu çıkartmaları, rozetler, 3 fırça dokusu) 57 dosya, 0 ihlal; S11 (bilim bahçesi, origami, galeri) 36 dosya alındı,
     **4 ikon alınmadı** (`ui_icon_seedling/origami/gallery/save`: manifestte meb_skill "genel" tanımsız). 32 yeni boyama sayfası → toplam 216; sihirli fırçalar 6 (Yıldızlar, Dalgalar, Kalpler eklendi).
   - **Cihazda çizim tanıma** (`tanima.js`): nokta bulutu eşleme, 20 şekil (hepsi PICS'te), ağ yok. Umi'nin canlı tahmini (`tahmin.js`) önce bunu kullanır. Birim testi `tests/tanima.cjs`.
   - **Kahramanım** (`kahraman.js`, ekran `#kahraman`, kasabada `#hubKahraman` kartı): 21 kostümlü Umi/Babi pozu (S7–S11) ya da çocuğun Sanat Duvarı resmi (160 px'e küçültülür) + 8 iki dilli ad (`P.hero`).
     Kasabada Umi'nin yanında yürür; masallara kendiliğinden girer (`openPtale` sarıldı, `heroCreation()`).
   - **Sahne (drama)**: 3 sahne (Deniz kenarında, Dinozor vadisi, Kasaba şenliği; S5/S10 sahneleri). Umi bir rolü, kahraman diğerini oynar; replik yaşa göre (3–4 tek kelime, 5 kısa cümle, 6–7 iki seçenek); hareket komutları (S5 pozları); perde + alkış.
     Ses kaydı yalnız ebeveyn açarsa (Plan → "Sahne: ses kaydı", `P.dramaRec`); bellekte, o an dinlenir, saklanmaz/gönderilmez.
   - **Çiz bakalım**: Umi bir kelime söyler, çocuk çizer, tanınırsa kelime öğrenilir; tanınmazsa "Ne güzel! … gibi geldi. Bir … daha çizelim mi?" (yanlış yok). **Umi çiziyor (öneri B)**: şekil yavaşça çizilir, çocuk resimden bulur.
   - **Kahramanın günlüğü (öneri A)**: `P.heroLog`; ebeveyn Gelişim sekmesinde "Çizerek ve oynayarak öğrendikleri" (`P.s5w`) + günlük.
   - Test: `tests/kahraman.cjs` (3 görünüm, kahraman yap, kasaba, masal, drama yaşa göre, ses izni, çiz bakalım, Umi çiziyor, ebeveyn).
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

- **Yeni (.134 sonrası):** (1) Flow hareket videolarını bağlamak; (2) `atolye25` Keşif oyunu testinin yük altındaki 8 sn beklemesini incelemek (oyunun açılış süresini ölçmek); (3) Kim söyledi? için 5–7 yaşta 2. zorluk (iki kelime, aynı karakter).
- **Önceki (.133 sonrası):** (1) Flow hareket videolarını bağlamak (aferin, tekrar-dene, dinle, uyku, güle güle); (2) Kelime Rafım'da kasaba kelimeleri karakter resmiyle; (3) kardeş hediyesine cevap ("Teşekkürler!" dostu geri gönderme).
- **Önceki (.132 sonrası):** (1) Flow hareket videolarını bağlamak (aferin, tekrar-dene, dinle, uyku, güle güle); (2) Sen söyle'yi kasaba dışına taşımak: masal ve teraryum kelimelerinde aynı düğme; (3) Haftalık rapora kasaba kelimeleri.
- **Önceki (.131 sonrası):** (1) Flow'dan gelecek hareket videolarını bağlamak (aferin, tekrar-dene, dinle, uyku, güle güle); (2) 3D karakterlerin kelimelerini Kelime Rafım ve haftalık rapora "Kasabada öğrendiği" başlığıyla taşımak; (3) Studio'ya şartnameyi iletmek.
- **Önceki (.130 sonrası):** (1) Flow'dan Umi'nin 5, Babi'nin 1 hareket videosu gelince `manifest.json` `animasyonlar`'a ekle (aferin, tekrar-dene, dinle, uyku, güle güle); uyku videosu gelince uyku pozlarını da 3D'ye geçir; (2) "Paylaşan Ayıcık Umi" masal metnini kanguru Umi'ye uyarla (kullanıcı kararı) ve orman-pikniği sahnesini bağla; (3) Studio'ya şartnameyi iletmek.
- **Önceki (.128 sonrası):** (1) Studio'ya `docs/STUDIO-SARTNAME.md`'yi iletmek (her pakette hâlâ 33–35 aykırı dosya); (2) Keşif odaları için ikinci masal ya da "Umi soruyor"un sesli sürümü (5–7: kelimeyi söyle, Umi bulsun); (3) Keşif'in 30 odası büyüdükçe ebeveyn panelinde oda/hafta özeti sadeleştirmesi.
- **Önceki (.127 sonrası):** (1) test süresi: testleri "azaltılmış hareket" ile çalıştırmak (geçişler kısalır; hareketi sınayan birkaç test eski hâliyle kalır) — karar gerekli; (2) Studio'ya şartnameyi iletmek, sonraki paketi raporla denetlemek; (3) yeni dünyalarda kısa masal ya da oda oyunu (S24–S33 sahneleri hazır).
- **Önceki (.126 sonrası):** (1) test hızı: en yavaş 15 testteki sabit beklemeleri koşula çevirmek (ölçüldü: sürenin yarısı bekleme); (2) Studio'ya geri bildirim: rozet/kilometre taşı çıkartmaları ve adlardaki zorluk etiketleri pakete hiç girmesin (şartnameye satır); (3) yeni dünyalarda kısa bir masal ya da oda oyunu (S24–S33 sahneleri hazır).
- **Önceki (.125 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) test hızı ikinci adım: `s5-ortak` 1300 ms beklemeyi koşula bağlamak ve en yavaş 10 testin kendi beklemelerini ölçmek; (3) kardeş selamlarını Hazinem'de küçük bir "posta kutusu" olarak toplamak (O2, istenirse).
- **Önceki (.124 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) kardeş selamına cevap verme (iki yönlü kısa sesli mektup) ve ebeveyne selamları dinleme/silme yeri; (3) test takımını gerçekten kısaltmak: en yavaş 15 testte tarayıcıyı ve sayfayı paylaşmak (bölme işe yaramadı, ölçüldü).
- **Önceki (.123 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) aile masalına üç farklı olay örgüsü (piknik, kayıp oyuncak, yağmur) ve haftaya göre dönüşüm; (3) test takımını hızlandırma (şu an ~18 dk, en yavaş 10 testi bölmek).
- **Yeni (.122 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) app.js'te kalan büyük bölümlerden (Sihirli Garaj köprüsü 34 KB, okul yolu 23 KB) birini aynı yöntemle ayırmak; (3) kardeşler için ortak "aile masalı": iki çocuğun kahramanı aynı masalda.
- **Yeni (.121 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) oyun motorunun çekirdeğini (GAMES + nextRound + eski oyunlar) ayırmak için önce açılışta okunan sayım/ana ekran kullanımlarını SAYAC'a çekmek; (3) Kahraman defterinde kardeşin kahramanları ("Ablanın kahramanı: aslan").
- **Yeni (.120 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) app.js'ten oyun turu / sürpriz oyunlar bölümünü (~30 KB) aynı yöntemle ayırmak; (3) Hazinem'de "kahraman defteri": her kahramanın masal, boyama, hediye anıları tek sayfada.
- **Yeni (.119 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) app.js'ten ebeveyn panelini aynı yöntemle (`js-ilk` ek dosya) ayırmak; (3) hediye çizimlerinin uyku ekranında "Tilkiye hediyen" olarak görünmesi.
- **Yeni (.118 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) app.js'teki masal motoru ya da ebeveyn panelinden bir bölümü aynı köprü yöntemiyle ayırmak; (3) sevilen kahramanın Keşif odası önerisinde de rol alması ("Tilki seni Yıldızlı Kamp'a çağırıyor").
- **Yeni (.117 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) kitler.js'teki 22 oda oyununu ayrı dosyaya almak (bakım; ortak yardımcılar bir köprüyle); (3) sevilen kahramanın Kelime Rafım'da ve uyku ekranında da görünmesi ("Bugün tilki seninleydi").
- **Yeni (.116 sonrası):** (1) aile denemesi notlarına göre düzeltme turu; (2) masal sorusunu masal kahramanı seçimine bağlamak (seçilen kahraman sonraki masalda selam versin); (3) ebeveyne 'usta odalar' notu (Bu hafta kutusunda hangi odaların ikinci zorluğa geçtiği).
- **Yeni (.115 sonrası):** (1) aile denemesinden gelen özetlere göre düzeltme turu (özet gelene kadar küçük işler); (2) ikinci zorluğu kalan odalara yaymak (101, 103, 105, 106, 107, 110–112) ve ebeveyne 'usta odalar' notu; (3) Umi'nin sorusunu masal sonuna da taşımak (masalda iki seçenekli kelime seçimi).
- **Yeni (.114 sonrası):** (1) gerçek ailelerle kısa deneme (docs/DENEME-AILELERI.md) ve gelen notlara göre düzeltme turu; (2) Keşif odalarına ikinci zorluk katmanı (5–7 yaş, aynı odada yeni hedef: ör. dondurmada 4 top, çanda 4 nota); (3) ebeveyn panelinde haftalık özetin tek sayfada sadeleşmesi (kartlar, kitap, sohbet sorusu bir arada).
- **Yeni (.113 sonrası):** (1) Keşif'teki 22 oyunu ana ekrandaki öneri kartına bağlamak (bugün oynanmamış bir oda önerilsin); (2) app.js'te değer/hikâye verisini (data2/data3) erişim işlevine çevirip ertelemek, önce okuma yerlerinin listesi; (3) Haftanın kartlarını Benim Haftam kitabına sayfa olarak eklemek.
- **Yeni (.112 sonrası):** (1) kalan Keşif odalarına (101–109) aynı kalıpla oyun; (2) uyku gökyüzünde haftanın bütün takımyıldızları (birikerek dolan gök, baskısız); (3) açılışta kalan büyük parça app.js (322 KB) ve data*.js: kelime verisini yaş bandına göre ayırma ölçümü.
- **Yeni (.110 sonrası):** (1) aynı kapsam yöntemiyle kabuk.js, studio-paketler.js ve paket-acilis.js'te açılışta çalışmayan parçalar (%34–42); (2) app.js'e dokunan her işten sonra `npm run js-ilk` (acilis testi hatırlatır); (3) içerik tarafında yeni masal / atölye.
- **Önceki (.109 sonrası):** (1) açılış için başka yol: app.js'i elle bölmek yerine derlemede ekran ekran ayıran bir araç (kaynak tek dosya kalır), önce ölçüm; (2) kelime avını Kütüphane kitaplarına da açmak; (3) teşekkür duvarından kardeşe "Ben de seni seviyorum" çıkartması.
- **Önceki (.108 sonrası):** (1) app.js ebeveyn kodunu ayırmak için önce adım adım taşıma: her parçayı `ebeveyn.js`'e alıp `__t`'ye köprü, her adımda tam takım; (2) dokunulabilir kelimeleri masal okuyucusuna da yaymak; (3) hediye kitaba kardeşin "teşekkür" çizimi ile cevap.
- **Önceki (.107 sonrası):** (1) Benim Haftam'ı kardeşe "hediye kitap" olarak göndermek (aynı cihaz); (2) Kütüphane'de kitap okurken kelimeye dokununca resmin parlaması (okuma öncesi beceri); (3) açılışta kalan en büyük parça app.js (~700 KB): ebeveyn paneli kodunu ayrı dosyaya almak.
- **Önceki (.106 sonrası):** (1) Benim Haftam'ı ebeveyn panelinden yazdırma / resim olarak kaydetme (aylık mektuptaki gibi); (2) kavanoz dolunca (15) Umi'nin küçük bir kutlama şarkısı ve yeni kavanoz; (3) açılış payını genişletmek için teraryum sahnelerini (Paket 09) de ekran açılınca yüklemek.
- **Önceki (.105 sonrası):** (1) Açılışı 1700 KB altına indirmek için Meslekler (Paket 13) ve teraryum sahnelerini oyun listesi/ekran açılınca kaydolacak şekilde gecikmeli dosyaya almak (kayıt sırasını değiştirdiği için ayrı ve dikkatli bir iş); (2) Kasaba Bilmecesi'ne Postane renkleri ve Şenlik eşyaları gibi yeni anı kaynakları, haftalık "bilmece defteri"; (3) 3–4 yaşta "Bugün için" kapılarının ebeveyn panelinden seçilebilmesi.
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
