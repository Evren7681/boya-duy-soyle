# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-17.63` (Paket 01 Bobo: 12 poz + 5 eşya yuvası); 2026-12-17'de yayınlandı, 41 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-17.64` (büyük zip görselleri: drop-01 eksikleri + drop-02 Uyku Yıldızları); kullanıcı "canlıya al" dedi |
| **`main` üzerinde** | `.64` (72 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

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
`01-bobo-duygu-ve-pozlar` (kod paketi) bağlı: `bobo-pack01.js`.

**Bekleyen (kullanıcının getirdiği büyük zip `tum-paketler_3`, henüz işlenmedi):** `drop-01-bobo-hepsi` içinde eksik 6 görsel
(ressam Bobo, terzi seti, gökkuşağı çayırı, alacakaranlık koyu, itfaiye çizgisi, teraryum öğeleri), yeni `drop-02-uyku-yildizlari`
(uyku görselleri + yeni masal + yıldız roket), `ART_BIBLE.md`, `STUDIO_MANIFEST.md`, `CLAUDE_CODE_MASTER_PLAN.md`. Kullanıcı onayıyla işlenecek.

## Sıradaki önerilen tur (Sprint 2, onay bekliyor)

1. **Terzi & Kuaför bakım zinciri:** yıka → kurut → tara → giydir; garajdaki kelime-anahtar kalıbı (`Garaj.CARE`) ortak bir modüle taşınıp yeniden kullanılır.
2. **Ebeveyn ilk 15 saniye + şeffaf "Aile paketi" taslağı:** ilk açılışta 3 kartlık değer önerisi (reklamsız, takipsiz, sakin); ebeveyn köşesinde
   ne ücretsiz / ne ücretli / nasıl iptal edilir sayfası (bayrak kapalıyken görünmez).
3. **app.js'i bölmeye başlamak:** ekran kayıt defteri + garaj ekran kodunun `garaj-ekran.js`'e taşınması (davranış aynı, testler kanıtlar).
