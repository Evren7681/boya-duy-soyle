# Paket 51 — Çıkartma Sandığı & Magic Loop Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `sticker-chest-magic-loop-v2.js` (`window.BDS_STICKER_MAGIC_PACK51`)
- Sabitler: `ALBUM_SCENES_2`, `MILESTONE_STICKERS_6`, `MAGIC_LOOP_FRAMES_2`
- Render Fonksiyonları: `renderAlbumSceneSvg(id, uid)`, `renderMilestoneStickerSvg(id, uid)`, `renderMagicLoopFrameSvg(id, uid)`, `playStickerFanfareCue()`

## Kullanım Kuralları
1. **Magic Loop ("Canlandır!"):** Boyama Atölyesi’nden "Canlandır & Kasabaya Gönder!" tıklandığında çocuğun kendi boyadığı eser `livingArtwork` olarak saklanır, `sticker_golden_brush` açılır ve eser Yaşayan Kasaba gökyüzünde canlı süzülür.
2. **6 Ödül Çıkartması:** Boyama, Masal, Kasaba, Müzik, Uyku ve Atölye adımları tamamlandıkça çıkartmalar `scene_velvet_sticker_album` içinde kilitsiz ve parlayan hâle gelir; tüm ilerleme `localStorage` (`bds_child_progress_v1`) ile korunur.
