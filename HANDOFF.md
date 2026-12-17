# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-17.65` (stüdyo kod paketleri 02–08); 2026-12-17'de yayınlandı, 42 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-17.66` (Sprint 4 "Derinlik ve sağlamlık"); deneme yayını hazır, kullanıcı onayı bekleniyor |
| **`main` üzerinde** | `.66` (74 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.66` Sprint 4 "Derinlik ve sağlamlık":**
   - **Kuaför bakım zinciri:** ortak modül `bakim.js` (garaj da kullanır). Bobo aleti İngilizce ister (şampuan, duş, saç kurutma makinesi, tarak),
     çocuk dinleyip bulur (3–4 yaşta 2, büyüklerde 4 seçenek; yanlış alet yalnız kıpırdar), sonra saçı ovalar. Adım şeridi cevabı göstermez.
     **Bobo'nun saç tutamlarını boyama:** renkli tutam rengini seç, tutama dokun (3–4 yaşta sahneye dokunmak sıradaki tutamı boyar), "Pink hair!".
   - **Pist:** araç Paket 05 pistinin gerçek yolunu izler (köprü, rampa); varışta kutlama takından konfeti.
   - **Kod toparlama:** paketlerin bağlama tabloları `studio-baglar.js`'te (`window.StudioBag`, salt veri). Bağlama işlevlerinin `app.js`'ten
     çıkması paylaşılan durumun açılmasını gerektiriyor → "app.js'i bölme" adımına bırakıldı. Paket dosyası açılışı yavaşlatmıyor
     (CPU 4×'te fark ölçüm gürültüsü içinde); ertelenmiş yüklemeye gerek görülmedi, sınır testte (`sprint4`) izleniyor. Paket dosyası yoksa eski çizimler çalışır.
   - **Ebeveynin ilk 15 saniyesi:** karşılama kartları artık güven vaadi (Reklam yok, satın alma yok · Takip yok · Sakin oyun); ürün kartları "Neler farklı?"da.
     **Aile paketi bilgi sayfası** (ebeveyn paneli > Plan): ne ücretsiz / ne ücretli / nasıl iptal; düğme yok; ücret bayrağı kapalıyken görünmez.
   - **Dostların Görevi (öneri A):** günün ekran dışı görevini bir dost verir (renk → Lulu, bul → Pipo, diğer → Toto); yapılınca sevinir, kasabada teşekkür eder (bir kez).
   - **Mevsim boyaması (öneri B):** mevsim noktası "boya" düğmesi açar (kışta kardan adam, 23 Nisan balon…); boyanan eser o mevsim kasabada asılı durur, dokununca adını söyler.
   - Testler: yeni `sprint4`; `terzi-kuafor` ve `odak-tanitim` yeni akışa göre (amaç aynı). 74 test; paralelde `nazik` yük altında bir kez düştü
     (.63'te de görülen "hedef balon yok"; tek başına 2/2 geçti). dist, sunucu, birim, axe 0, çevrimdışı tamam.
1. **`.65` Stüdyo kod paketleri 02–08 bağlandı** (zip'ler: `paket-02-03`, `paket-04-05-06`, `paket-07-08`):
   - **Tek çevirici:** `tools/kod-paket-cevir.mjs` (`npm run paketler`) `studio-drops/NN-*` kod paketlerini okur, kodu çalıştırmadan denetler
     (ağ, eval, depolama, DOM, zamanlayıcı yok; `window` yalnız `window.BDS_*` ataması), klasör içi import'ları sıralar ve tek düz dosya üretir:
     **`studio-paketler.js`** (01–08, ~200 KB). Paket 01'in ayrı dosyası (`bobo-pack01.js`) bu dosyaya taşındı.
   - **02 Yaşayan Kasaba:** harita yeni çizimle; `zaman.js` + `sure.js` → sabah / öğle / gün batımı / gece (20:00 sonrası gece; Oyun Güneşi batarken
     gün batımı, bitince gece + uyuyan Bobo). 6 durak (garaj durağı dahil, düğmeler ölçülen kutulara oturur), 5 `sir.js` sırrı (dokununca iki dilli).
   - **03a/03b masal sahneleri:** orman → orman açıklığı, deniz koyu → deniz feneri, çayır → paylaşım pikniği, köy → gökkuşağı köprüsü; 5 uyku masalı
     masal başına bir uyku sahnesinde. Bobo `bobo-slot`'ta, çocuğun eseri `magic-loop-hero-slot`'ta; sahnenin çift dilli noktaları.
     **Dim-to-Sleep:** uyku sahnesinde lamba / yıldız noktasına dokununca ışık kısılır (warm → dim → sleep), "Lights down… sleepy time." Stüdyo resmi olan sahne önce gelir.
   - **04 Terzi:** "Bobo" seçilince Paket 01 Bobo'su; kostümler 5 yuva + ayakkabıya sözleşme sırasıyla oturur (elbise/tunik/tulum, pelerin, cam pabuç/bot,
     taç/çelenk, buket kesede, saç modelleri boyanır); kumaş dokuları (düz, simli, puantiyeli, gökkuşağı). Kuaförde elde tarak, bitince yıldızlı asa.
     Kahraman / tavşan / kedi eski çizimle kalır.
   - **05 Garaj:** 5 araç kartı paketten; yıkarken 3 aşama şeridi (Çamurlu → Köpüklü → Tertemiz); pist köprü + gökkuşağı rampası + kutlama takı,
     5 çift dilli nokta; pistte çocuğun boyadığı/süslediği araç.
   - **06:** İyilik Ağacı 4 evrede büyür (fidan → ışıltılı); yaprak/meyve/çiçek/kuş/sakinleşme damlası yerlerine oturur, rozet ve "yeni" açılışı aynı.
     Nefes Balonu paketin 5,2 sn ritimli sahnesi, Bobo sepette sakin nefes pozunda. Ebeveyn alanında haftalık hatıra kartı 2×2 çerçeveyle,
     yeni **Kartpostal** (son eser) düğmesi; PNG cihazda üretilir.
   - **07:** haritanın üstünde tarihe göre mevsim katmanı (Bahar, Yaz, Sonbahar, Kış; 20–25 Nisan Çocuk Şenliği); mevsimin gizli noktası konuşur.
   - **08:** Pipo (Masal Ağaç Evi), Lulu (Boya Atölyesi), Toto (İyilik Bahçesi) duraklarının yanında; dokununca kısa iki dilli cümleler (her dokunuşta sıradaki),
     akşam/gece uykulu. Sır bulununca Pipo sevinir. 3–4 yaşta görünmez 96 px dokunma alanı.
   - Yeni test: `tests/kod-paketleri.cjs`. `yasayan` ve `kasaba-paket` Paket 1 haritasını (Paket 02 yokken yedek) sınamaya devam eder;
     `masal-uyku` ve `gorsel-gelince` motoru koddaki sahnelerle sınar (paket sahneleri yeni testte). `duvar-agac` yeni ağaçla geçer
     (1. evrede küçük taç için süsler büyütüldü, en yakın süse 44 px içinde dokunma). Ses listesi paket cümlelerini de toplar.
   - Testler: 73 test paralel 8:15 dk hepsi geçti; dist, sunucu, birim, axe 0, çevrimdışı tamam.
   - Bilinen eski durum: geniş ekranda harita kutusunun sağında boşluk (eski haritada da vardı).
1. **`.64` Büyük zip görselleri (drop-01 eksikleri + drop-02 "Uyku Yıldızları"):**
   - Drop-01'in eksik 6 görseli geldi: Ressam Bobo, terzi başlıkları (4 hücre), gökkuşağı çayırı ve alacakaranlık tepesi (Kayıp Gökkuşağı masalı),
     itfaiye boyama sayfası, teraryum süsleri (6 hücre).
   - **Teraryum süsleri artık kutu değil:** tarayıcı ızgara hücrelerinin düz kâğıt zeminini kenardan taşma dolgusuyla saydamlaştırır
     (`cutout`, yalnız teraryum alanı; çizgiyle kapalı açık renkli iç alanlar, ör. bulut, korunur).
   - **Drop-02 Uyku Yıldızları:** yeni `bedtime` alanı. Uyku ritüeli adım düğmeleri resimli: pijamalı Bobo, yıldızlı yorgan, yıldız lamba (okumadan anlaşılır).
     **Yeni uyku masalı "Bobo ve Uykulu Ay Dede"** (5 sayfa, 3. sayfada seçim, değer: huzur): stüdyo masal biçimi (`scenes[]`) tarayıcıda uygulama biçimine
     çevrilir (`studioTale`); aynı sahneyi paylaşan sayfalar kendi dokunma noktalarını gösterir (`page`). Çocuğun eseri yoksa kahraman **Yıldız Roketi** SVG'si
     ("senin kahramanın" denmez). Gouache yatak odası 20 masalın `starlight_bedroom` sahnesine de geldi (drop-02-bobo-sahneler'in beklediği yuva).
   - **Akşam sakin saatte teraryum gece bahçesi:** gökyüzü lavanta geceye döner, güneş hilal ay olur, yıldızlar parlar; süsler gece karşılıklarına döner
     (uyuyan baykuş, yıldız fener, ateşböceği kavanozu, gece çiçekleri), dokununca İngilizcesi söylenir.
   - Yer bekleyenler: uyku setinden peluş ayı ve uyku bandı, Yıldız Roketi boyama sayfası (garajda roket araç yok). Yeni test: `tests/uyku-yildizlari.cjs`.
1. **`.63` Paket 01 "Bobo İfade & Eylem Kütüphanesi"** (`studio-drops/01-bobo-duygu-ve-pozlar/`):
   - Paketin ES modülleri okunup denetlendi (yalnız SVG metni üretiyor) ve `tools/bobo01-cevir.mjs` ile düz betiğe çevrildi: **`bobo-pack01.js`**
     (üretilen dosya, elle değiştirme; `npm run bobo01`). Test, dosyanın kaynakla aynı olduğunu da denetler. `studio-tara` bu kod paketini hata saymaz.
   - Kod Bobo'su artık paketten çizilir (stüdyo resmi gelirse yine o önce). Ekran bağları: harita karşılaması `idle_wave` · sır bulununca `curious_peek`
     · boyama bitince `proud_clap` (elde fırça) · ipucunda `gentle_help` · canlanmada `happy_jump` · yeni renk karıştırınca `surprised`
     · İyilik Ağacı'na yaprak/kuş/çiçek (günlük görev dahil) eklenince köşede `celebrate_dance` (sakinleşme çiçeğinde `breathing_calm`)
     · Nefes Balonu sırasında `breathing_calm` · Oyun Güneşi batarken `sleepy_yawn`, bitince `sleeping_blanket`
     · uyku ritüelinde Bobo esner → pijamayı giyer (`pajama_ready`) → yorganda uyur.
   - **5 eşya yuvası:** Bobo'nun Dolabı'nda "Bobo'nun eşyaları" rafı (12 eşya, kilit yok, 96 px; eşyanın İngilizce adı söylenir ve kelime defterine
     "duyuldu" yazılır). Eski dolap şapkası/atkısıyla aynı yuvaya çakışmaz. Seçilmemiş yuvalar bağlama göre dolar: uykuda başlık, pijamada yıldız yastık,
     alkışta fırça. **Kese:** kese eşyası seçilmemişse çocuğun son boyadığı eser Bobo'nun cebinden bakar (uykuda ve nefeste yok).
   - Paket 1'in eski seçimleri taşınır: sihirbaz şapkası ve güneş gözlüğü (pakette karşılığı yok) rafta duruyor ve dolap çizimiyle aynı yuvaya oturur;
     pelerin, uyku başlığı, bere vb. paketteki eşdeğerine geçer.
   - Hareket azaltılınca nefes/kulak/göz kırpma animasyonu kapalı. Yeni test: `tests/bobo-paket01.cjs`.
2. **`.62` Sprint 1 "Sağlam temel":**
   - **Hak ve bayrak katmanı** (`haklar.js`): ücret bayrağı kapalı. Açılırsa premium içerik çocuğa "kilitli" diye gösterilmez, listelerden
     sessizce çıkar; aile paketi hakkıyla geri döner. Test, çocuk ekranlarında fiyat/satın alma/abonelik sözü olmadığını denetler (`tests/haklar.cjs`).
   - **Görsel yuva kaydı:** `npm run studio:durum` 28 yuvayı listeler (2 stüdyo, 22 bekliyor, 4 yedek çizim); paket sözleşmesi şablonu
     `studio-drops/SOZLESME-SABLONU.md` (`tests/yuva-durum.cjs`).
   - **Boyama araçları 3–4 yaş:** 96 px; tablette Geri al, Silgi, Baştan; dar telefonda Geri al + Silgi (Baştan sığmıyor). Damga ve Doku
     boyamada 5 yaştan itibaren (3–4 yaş damgaları Serbest Çiz'de duruyor). Kısa telefonda tuval en az 260 px'e küçülür ki oklar ve kelime kartı örtülmesin.
   - **Garaj bakım zinciri:** köpürt (sünger) → durula (su) → kurula (havlu, yeni: su damlaları) → tamir (anahtar). Her adımda Bobo aleti
     İngilizce sorar ("Find the towel!"); çocuk dinleyip doğru aleti bulur (3–4 yaşta 2, büyüklerde 4 seçenek); yanlış alet yalnız kıpırdar,
     ipucu verir. Adım şeridi cevabı göstermez. Üst üste binen lekelerde süngerin işlemediği hata da düzeltildi.
   - **Gölge Parmak** (öneri): mevcut "Bobo'nun İşaret Parmağı" genişledi: 3–4 yaşta 8 sn boşta kalınca yarı saydam el sıradaki adımı gösterir;
     garajda cevabı değil "bir daha dinle"yi gösterir (`tests/golge-parmak.cjs`).
   - **Eserin Yolculuğu** (öneri): Sanat Duvarı'nda eserin gittiği yerler küçük pullarla: 🏁 pist, 🌿 teraryum, 📖 masal (`tests/eser-yolculugu.cjs`).
3. **Belge turu:** kalıcı hafıza (CLAUDE.md anayasa, HANDOFF.md, ROADMAP.md).

## Testler (`.63`)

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

`npm run studio:durum` ile güncel liste. Özet: `drop-01` bağlı (garaj itfaiye SVG'si + kayıp gökkuşağı masalı), `drop-02` bekliyor
(10 Bobo pozu, 6 masal sahnesi; `SARTNAME.md`), terzi aksesuarları yedek çizimle. Yeni paket: `SOZLESME-SABLONU.md` → `INTEGRATION_CONTRACT.md`.
Kod paketleri `01`–`08` bağlı: `studio-paketler.js` (`npm run paketler`).

**Bekleyen (kullanıcının getirdiği büyük zip `tum-paketler_3`, henüz işlenmedi):** `drop-01-bobo-hepsi` içinde eksik 6 görsel
(ressam Bobo, terzi seti, gökkuşağı çayırı, alacakaranlık koyu, itfaiye çizgisi, teraryum öğeleri), yeni `drop-02-uyku-yildizlari`
(uyku görselleri + yeni masal + yıldız roket), `ART_BIBLE.md`, `STUDIO_MANIFEST.md`, `CLAUDE_CODE_MASTER_PLAN.md`. Kullanıcı onayıyla işlenecek.

## Sıradaki önerilen tur (öneri)

1. **app.js'i bölme 1. adım:** ekran kayıt defteri + paylaşılan durum için küçük bir köprü (`P`, `guide`, `say`…); ardından paket bağlama işlevleri `studio-baglar.js`'e.
2. **Yaşa göre otomatik zorluk:** kuaför/garaj/pist seçenek sayısı ve ipucu sıklığı çocuğun başarısına göre sessizce ayarlansın (`bakim.js` üzerinden).
3. **Akşam ritüeli tek akış:** Bobo'yu Uyut + Sofra Kartı + bugünün kelimeleri + dostların uykulu iyi geceleri.
