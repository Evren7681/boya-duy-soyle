# Paket 23 — Eğlenceli Şekil, Sayı & Oyun Parkı (Entegrasyon Sözleşmesi)

## Kapsam (18 Bağımsız SVG + 1 ES Modülü)
- **6 Gülümseyen Şekil Arkadaşı (`SHAPE_FRIENDS_6`):** `shape-circle.svg`, `shape-square.svg`, `shape-triangle.svg`, `shape-star.svg`, `shape-heart.svg`, `shape-crescent.svg` (240×240).
- **10 Sayılabilir Noktalı Sayı Balonu (`NUMBER_BALLOONS_10`):** `num-01.svg` – `num-10.svg` (220×220, görsel içi metin olmadan saf sayma noktaları).
- **2 Oyun Parkı & Yapboz Masası Sahnesi (`PLAY_SCENES_2`):** `play-treehouse-park.svg` ve `play-wooden-puzzle.svg` (1280×720 · 16:9).

## API & Bağlama Kuralları
- ES Modül: `import { SHAPE_FRIENDS_6, NUMBER_BALLOONS_10, PLAY_SCENES_2, playCountNote, renderShapeFriendSvg, renderNumberBalloonSvg, renderPlaySceneSvg } from './shapes-numbers-play-kit.js'`
- Global köprü: `window.BDS_PLAY_PARK_PACK23`
- Sayı balonlarına dokunulduğunda `playCountNote(balloon.freqHz)` artan majör nota skalası çalar; metin etiketleri (`trName` / `enName`) HTML/UI katmanında gösterilir.
- Şekil oyununda `play-wooden-puzzle.svg` üzerindeki kesikli yuvalara şekil arkadaşları eşleştirilebilir.
