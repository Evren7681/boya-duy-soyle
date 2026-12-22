# Paket 61 — Keşif Dünyaları: Çiftlik, Okyanus & Uzay UI Seti v2 — Entegrasyon Sözleşmesi

- **Paket Klasörü:** `61-kesif-dunyalari-ciftlik-okyanus-uzay-v2`
- **JS Modülü:** `explorer-worlds-v2.js`
- **Toplam Bağımsız SVG:** 10
- **Art Bible Standardı:** `#3D322C` koyu espresso kontur + `_paper` suluboya kâğıt dokusu

## Özet
3 panoramik keşif sahnesi (Güneşli Çiftlik, Mercan Okyanusu, Yıldızlı Uzay), 6 çift dilli sesli keşif kartı ve 1 Dünya Kâşifi Pusulası rozeti.

## Kullanım & Bağlantı Notları
- renderExplorerSceneSvg(sceneId, uid) ile Çiftlik, Okyanus ve Uzay sahnelerini tam genişlikte çizin.
- renderExplorerCardSvg(cardId, uid) kartlarına dokunulduğunda playExplorerCue(worldKey) ve speakBilingualText() tetiklenir.
- Tüm 6 kart keşfedildiğinde badge_world_compass rozeti otomatik açılır.

## SVG Varlık Listesi
- `svg/scene_sunny_farm_barn.svg` (0 0 1280 720) — Güneşli Çiftlik Bahçesi
- `svg/scene_coral_ocean_reef.svg` (0 0 1280 720) — Mercan Okyanusu Koyu
- `svg/scene_twilight_space_sky.svg` (0 0 1280 720) — Yıldızlı Uzay Yolculuğu
- `svg/card_farm_cow.svg` (0 0 320 320) — İnek (Cow)
- `svg/card_farm_tractor.svg` (0 0 320 320) — Traktör (Tractor)
- `svg/card_ocean_dolphin.svg` (0 0 320 320) — Yunus (Dolphin)
- `svg/card_ocean_turtle.svg` (0 0 320 320) — Deniz Kaplumbağası (Sea Turtle)
- `svg/card_space_rocket.svg` (0 0 320 320) — Roket (Rocket)
- `svg/card_space_saturn.svg` (0 0 320 320) — Satürn (Saturn)
- `svg/badge_world_compass.svg` (0 0 320 320) — Üç Dünya Kâşifi Pusulası
