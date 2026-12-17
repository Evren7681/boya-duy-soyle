# Paket 30 — Küçük Bilim Bahçesi & 6 Yeni Hikâye (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 6 Yeni 4-Sahneli Hikâye + 1 ES Modülü)
- **4 Aşamalı Tohumdan Güneş Çiçeğine Seti (`PLANT_STAGES_4`):** `plant-01-seed.svg`, `plant-02-sprout.svg`, `plant-03-bud.svg`, `plant-04-sunflower.svg` (220×220).
- **4 Bilim & Keşif Aracı (`SCIENCE_TOOLS_4`):** `sci-watering-can.svg`, `sci-magnet.svg`, `sci-prism.svg`, `sci-balance-scale.svg` (220×220).
- **2 Sera & Keşif Masası Sahnesi (`SCIENCE_SCENES_2`):** `sci-glass-greenhouse.svg`, `sci-discovery-bench.svg` (1280×720 · 16:9).
- **6 Yeni 4-Sahneli Dinozor/Tren/Bilim Hikâyesi (`GRAND_DISCOVERY_TALES_6`) + 6 Kapak SVG (320×220):** `dino_egg_surprise`, `dino_leaf_picnic`, `train_music_express`, `travel_balloon_clouds`, `sci_sunflower_seed`, `sci_prism_rainbow`.

## API & Bağlama Kuralları
- ES Modül: `import { PLANT_STAGES_4, SCIENCE_TOOLS_4, SCIENCE_SCENES_2, GRAND_DISCOVERY_TALES_6, getGrandDiscoveryTaleById, playScienceSparkCue, renderPlantStageSvg, renderScienceToolSvg, renderScienceSceneSvg, renderGrandDiscoveryCoverSvg } from './science-garden-and-tales.js'`
- Global köprü: `window.BDS_SCIENCE_PACK30`
- Bahçe süzgecine dokunuldukça `PLANT_STAGES_4` 1→2→3→4 aşamaları sırayla büyür ve `playScienceSparkCue` çalar.
