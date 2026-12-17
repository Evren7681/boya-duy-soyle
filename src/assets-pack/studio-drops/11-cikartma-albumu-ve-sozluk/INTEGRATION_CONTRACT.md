# Paket 11 — Bobo'nun Çıkartma Albümü & Çift Dilli Resimli Sözlük · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/11-cikartma-albumu-ve-sozluk/` klasörü, çocuğun uygulamaya merak ve koleksiyon duygusuyla dönmesini destekleyen çıkartma albümünü ve masal hotspot'larıyla bağlantılı çift dilli resimli kelime kartlarını sunar.
- **24 adet Die-Cut Koleksiyon Çıkartması (`200×200`):** 4 kategori (`dostlar`, `doga`, `macera`, `iyilik` × 6 çıkartma) — `sticker-album-24.js`.
- **1 adet Açık Albüm Panosu (`1200×800`):** `svg/sticker-album-board.svg` üzerinde 24 adet `data-sticker-slot="<id>"` yuvası.
- **12 adet Çift Dilli Resimli Kelime Kartı (`320×320`):** `bilingual-word-cards-12.js` (`apple`, `sun`, `moon`, `star`, `tree`, `flower`, `cloud`, `rainbow`, `butterfly`, `bird`, `rocket`, `heart`) — illüstrasyon içinde metin yoktur, TR/EN kelimeler ve kısa İngilizce kalıp (`phraseEn`) arayüzden temiz tipografiyle basılır.

## 2. Claude Code Bağlama Kuralları
1. **Çıkartma Albümü Ekranı:** `sticker-album-board.svg` panosunu yerleştir; çocuğun açtığı çıkartma ID'lerini `localStorage` (veya mevcut ilerleme deposu) üzerinden okuyup ilgili `data-sticker-slot` koordinatında `svg/sticker-<id>.svg` olarak göster (kilitli olanlar hafif siluet kalsın, puan/rekabet baskısı koyma).
2. **Masal & Sofra Kelime Kartları:** Masallardaki hotspot'lara (`wordEn`) dokunulduğunda veya Resimli Sözlük açıldığında `WORD_CARDS_12` eşleşmesini bulup `svg/word-<id>.svg` illüstrasyonunu büyük TR/EN etiketi ve sesli okuma düğmesiyle aç.
