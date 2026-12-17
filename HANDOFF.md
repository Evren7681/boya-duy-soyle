# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-17.62` (Sprint 1 "Sağlam temel" + `.61` Büyük parmaklar); 2026-12-17'de yayınlandı, 40 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | yok |
| **`main` üzerinde** | `.62` + test listesi düzeltmesi (`package.json`: 70 test, her biri bir kez). `boya-61-62.zip` uygulandı |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.62` Sprint 1 "Sağlam temel":**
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
2. **Belge turu:** kalıcı hafıza (CLAUDE.md anayasa, HANDOFF.md, ROADMAP.md).
3. **`.61` Büyük parmaklar:** 3–4 yaşta 14 ekranda dokunma hedefleri 96 px (`tests/buyuk-parmak.cjs`).

## Testler (`.62`)

- 70 test. Paralel koşularda her seferinde farklı tek bir test zaman aşımına düşebiliyor (`kasaba-paket`, `oyunlar`; tek başına her biri geçiyor;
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

## Sıradaki önerilen tur (Sprint 2, onay bekliyor)

1. **Terzi & Kuaför bakım zinciri:** yıka → kurut → tara → giydir; garajdaki kelime-anahtar kalıbı (`Garaj.CARE`) ortak bir modüle taşınıp yeniden kullanılır.
2. **Ebeveyn ilk 15 saniye + şeffaf "Aile paketi" taslağı:** ilk açılışta 3 kartlık değer önerisi (reklamsız, takipsiz, sakin); ebeveyn köşesinde
   ne ücretsiz / ne ücretli / nasıl iptal edilir sayfası (bayrak kapalıyken görünmez).
3. **app.js'i bölmeye başlamak:** ekran kayıt defteri + garaj ekran kodunun `garaj-ekran.js`'e taşınması (davranış aynı, testler kanıtlar).
