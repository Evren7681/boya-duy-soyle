# Geliştirme notu (başka bir araçta / yapay zekâyla devam ederken önce bunu oku)

> Claude Code ile çalışırken çalışma kuralları ve kaldığımız yer: **`CLAUDE.md`**.

**Boya · Duy · Söyle**: 3–7 yaş çocuklar için İngilizce öğreten boyama uygulaması. Çerçeve kullanılmıyor: düz HTML + CSS + JavaScript.

| Bilgi | Değer |
|---|---|
| Depo | https://github.com/Evren7681/boya-duy-soyle |
| Klonlama adresi | https://github.com/Evren7681/boya-duy-soyle.git |
| Dal | `main` |
| Canlı site | https://billowing-art-1395.evren-zak.workers.dev |
| Android uygulama kimliği | `com.boyaduysoyle.app` (Capacitor 7) |
| Sürüm numarası | `index.html` içindeki `bds-build` (ör. `2026-12-26.115`) |

## Nerede ne var
- `index.html`: tüm ekranlar (`<section class="scr" id="...">`).
- `styles.css`: bütün görünüm (renkler, boyutlar, düğmeler). **Görsel iyileştirmelerin çoğu burada yapılır.**
- `app.js`: uygulamanın mantığı. Tek ve büyük bir blok; yeni kodu dosyanın en sonundaki `}` işaretinin **içine** ekle.
- `studio-paketler.js`: stüdyo kod paketleri 01–15, açılışta yüklenir; `studio-paketler-2.js`: 16 ve sonrası, Oyunlar/Masallar ekranında yüklenir (ikisi de üretilir: `npm run paketler`, elle değiştirme). Uygulama ikonu ve Android açılış görseli Paket 12'den: `npm run ikon`.
- `data*.js`: boyama resimleri (SVG) ve kelimeler. `chars.js`: maskotlar (Bobo).
- `damga.js`, `sozluk.js`, `agac.js`, `sure.js` ...: küçük, saf yardımcı modüller.
- `audio/`: kayıtlı sesler. `ses-efekt.js`: dokunma, boyama gibi efekt sesleri.
- `android/`: Android projesi. **`android/app/src/main/assets/public` klasörünü elle değiştirme**: `npm run cap:sync` her çalıştığında üzerine yazılır.
  Bu klasör depoya dahildir: her sürümde `npm run cap:sync` ile yenilenip gönderilir, böylece klonlayınca uygulamanın güncel web kopyası hazır gelir. Android Studio'da derlemek için yine de bir kez `npm install` gerekir (Capacitor'ın Android kütüphanesi `node_modules` içinden okunur).
- `src/assets-pack/`: Paket 1 (kasaba haritası, Bobo karakteri, atmosfer) ve Paket 2 (15 resimli kitap şablonu, dokulu fırçalar, Magic Loop, teraryum), Paket 3 (20 etkileşimli masal) ve Paket 4 (uyku ritüeli, duygu araçları, sofra kartları, hatıra kartı) kaynakları. **Bunları düzenledikten sonra `node tools/paket-cevir.mjs` çalıştır**: tarayıcının okuduğu `paket.js` bu kaynaklardan üretilir, `paket.js`'i elle değiştirme.
- `kitap.js`: 15 şablonu boyama kataloğuna bağlayan ince köprü (3–4 yaşta bölgeler sadeleşir).
- `terzi-kuafor.js` (Masal Terzisi & Kuaför, `#tailor`) ve `sihirli-garaj.js` (Bobo'nun Sihirli Garajı, `#garage`): yaratıcı oyunların saf çizim/kural modülleri; ekran mantığı `app.js` sonundaki blokta.
- `src/assets-pack/studio-drops/`: stüdyoda üretilen görseller (Bobo pozları, masal sahneleri). `npm run studio` (ya da `npm run build`) bunları doğrulayıp `studio/` ve `studio-manifest.js` üretir; `varlik.js` görsel varsa onu, yoksa koddaki SVG'yi kullanır. Ayrıntı: klasördeki `BENIOKU.md`. `studio/` ve `studio-manifest.js`'i elle değiştirme.
- `haklar.js`: ücret ve özellik bayrakları (şimdilik kapalı). Kilitli içerik çocuğa gösterilmez, listelerden sessizce çıkar; çocuk ekranında fiyat/satın alma sözü yok (`tests/haklar.cjs`). `tiers.js` yalnız içeriklere `tier` alanı dağıtır.
- `tests/`: 70 otomatik test. Tam takım: `npm run test:paralel` (4 iş paralel, ~6–7 dk; çıktılar `.test-cikti/`) ya da sıralı `npm test` (~13 dk); hızlı grup: `npm run test:hizli` (~1 dk, 7 test); yalnız birim: `node tests/birim.cjs` (~1 sn).
- Stüdyo görselleri: `npm run studio` (tara), `npm run studio:onizle` (`studio-onizleme.html`: gelen / bekleyen / hatalı yuvalar) ve `npm run studio:durum` (tüm görsel yuvaları: stüdyo / bekliyor / yedek çizim). Yeni paket sözleşmesi: `studio-drops/SOZLESME-SABLONU.md`. Sıradaki görsel siparişi: `src/assets-pack/studio-drops/drop-02-bobo-sahneler/SARTNAME.md`.

## Yeni bir `.js` dosyası eklersen
Karakter adı: eski "Bobo" artık **Umi** (ikiz kardeşi **Babi**). Yeni paket metinleri `tools/ad-umi.mjs` ile çevrilir (Türkçe ekler + she/her);
çeviri araçları bunu kendiliğinden yapar, elle: `node tools/ad-umi.mjs --kaynak` / `--testler`. Kabuk: `kabuk.js` (giriş, `#hub` ana ekran, alt çubuk, akşam akışı, Zaman Kapısı, Saklambaç); app.js'e `window.BDS_APP` köprüsü ve
`hooks.show` / `hooks.wz` kancalarıyla bağlanır, konuştuğu cümleler `KABUK_SES` dizisinde. Testlerde saat: `tests/serve.cjs` (öğlen), `page.clock` (`tests/s5-ortak.cjs`).
Kayıt Stüdyosu (`kayit.js`): aile sesi cihazda kaydedilir; `.zip` → `node tools/ses-ice-aktar.mjs <klasör>` (webm/m4a/ogg/wav → mp3, ffmpeg gerekir).

Dosyayı şu üç yere de ekle: `index.html` (script satırı), `sw.js` (`CORE` listesi), `tools/build.mjs` (`JS` listesi).

## Uygulamanın ilkeleri (lütfen koru)
- Sakin tasarım: geri sayım, seri baskısı, reklam ve süre baskısı yok.
- 3–4 yaş için hedefler büyük olmalı ve okuma gerektirmemeli. Çocuğun dokunduğu düğmeler en az 48 piksel olmalı.
- Ekranda önce İngilizce kelime, Türkçe açıklama ikinci planda.
- Başka uygulamaların görsellerini veya karakterlerini kopyalama.

## Değişiklikleri göndermek
Değişikliği `main` dalına gönder (commit + push). Testler, derleme ve canlıya alma Claude tarafında yapılır.
