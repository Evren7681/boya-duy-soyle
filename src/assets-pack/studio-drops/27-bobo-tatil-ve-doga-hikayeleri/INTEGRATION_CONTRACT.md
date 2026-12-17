# Paket 27 — Doğa Pasaportu, Uçurtma Şenliği & 6 Yeni Hikâye (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 6 Yeni 4-Sahneli Hikâye + 1 ES Modülü)
- **8 Doğa Pasaportu Pulu (`EXPLORER_STAMPS_8`):** `stamp-tent-builder.svg`, `stamp-bird-watcher.svg`, `stamp-rainbow-painter.svg`, `stamp-color-wizard.svg`, `stamp-firefly-friend.svg`, `stamp-snow-sculptor.svg`, `stamp-kite-flyer.svg`, `stamp-forest-keeper.svg` (220×220).
- **2 Şenlik & Pasaport Sahnesi (`FESTIVAL_SCENES_2`):** `scene-kite-hill.svg` ve `scene-passport-desk.svg` (1280×720 · 16:9).
- **6 Yeni 4-Sahneli Kamp/Hava Durumu/Gökkuşağı Hikâyesi (`NATURE_RAINBOW_TALES_6`) + 6 Kapak SVG (320×220):** `camp_marshmallow_moon`, `camp_firefly_dance`, `weather_rain_puddle`, `weather_color_magic`, `nature_snow_bunny`, `nature_kite_breeze`.

## API & Bağlama Kuralları
- ES Modül: `import { EXPLORER_STAMPS_8, FESTIVAL_SCENES_2, NATURE_RAINBOW_TALES_6, getNatureRainbowTaleById, playStampUnlockCue, renderExplorerStampSvg, renderFestivalSceneSvg, renderNatureRainbowCoverSvg } from './nature-passport-and-tales.js'`
- Global köprü: `window.BDS_NATURE_PASSPORT_PACK27`
- Her pasaport puluna dokunulduğunda `playStampUnlockCue()` çalar ve çocuk pasaport koleksiyonunu tamamlar.
