# Geliştirme notu (başka bir araçta / yapay zekâyla devam ederken önce bunu oku)

**Boya · Duy · Söyle**: 3–7 yaş çocuklar için İngilizce öğreten boyama uygulaması. Çerçeve kullanılmıyor: düz HTML + CSS + JavaScript.

| Bilgi | Değer |
|---|---|
| Depo | https://github.com/Evren7681/boya-duy-soyle |
| Klonlama adresi | https://github.com/Evren7681/boya-duy-soyle.git |
| Dal | `main` |
| Canlı site | https://billowing-art-1395.evren-zak.workers.dev |
| Android uygulama kimliği | `com.boyaduysoyle.app` (Capacitor 7) |
| Sürüm numarası | `index.html` içindeki `bds-build` (ör. `2026-12-15.50`) |

## Nerede ne var
- `index.html`: tüm ekranlar (`<section class="scr" id="...">`).
- `styles.css`: bütün görünüm (renkler, boyutlar, düğmeler). **Görsel iyileştirmelerin çoğu burada yapılır.**
- `app.js`: uygulamanın mantığı. Tek ve büyük bir blok; yeni kodu dosyanın en sonundaki `}` işaretinin **içine** ekle.
- `data*.js`: boyama resimleri (SVG) ve kelimeler. `chars.js`: maskotlar (Bobo).
- `damga.js`, `sozluk.js`, `agac.js`, `sure.js` ...: küçük, saf yardımcı modüller.
- `audio/`: kayıtlı sesler. `ses-efekt.js`: dokunma, boyama gibi efekt sesleri.
- `android/`: Android projesi. **`android/app/src/main/assets/public` klasörünü elle değiştirme**: `npm run cap:sync` her çalıştığında üzerine yazılır.
- `tests/`: 43 otomatik test (`npm test`).

## Yeni bir `.js` dosyası eklersen
Dosyayı şu üç yere de ekle: `index.html` (script satırı), `sw.js` (`CORE` listesi), `tools/build.mjs` (`JS` listesi).

## Uygulamanın ilkeleri (lütfen koru)
- Sakin tasarım: geri sayım, seri baskısı, reklam ve süre baskısı yok.
- 3–4 yaş için hedefler büyük olmalı ve okuma gerektirmemeli. Çocuğun dokunduğu düğmeler en az 48 piksel olmalı.
- Ekranda önce İngilizce kelime, Türkçe açıklama ikinci planda.
- Başka uygulamaların görsellerini veya karakterlerini kopyalama.

## Değişiklikleri göndermek
Değişikliği `main` dalına gönder (commit + push). Testler, derleme ve canlıya alma Claude tarafında yapılır.
