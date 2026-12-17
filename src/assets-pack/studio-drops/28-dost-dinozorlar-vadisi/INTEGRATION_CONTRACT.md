# Paket 28 — Bobo'nun Dost Dinozorlar Vadisi (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 1 ES Modülü)
- **6 Gülümseyen Dost Dinozor (`FRIENDLY_DINOS_6`):** `dino-bronto.svg`, `dino-trice.svg`, `dino-stego.svg`, `dino-ptero.svg`, `dino-ankylo.svg`, `dino-baby-rex.svg` (240×240).
- **6 Fosil & Yumurta Keşif Öğesi (`DINO_FINDS_6`):** `find-spotted-egg.svg`, `find-ammonite.svg`, `find-fern-leaf.svg`, `find-footprint.svg`, `find-dino-brush.svg`, `find-amber-gem.svg` (220×220).
- **2 Dinozor Besleme Öğesi (`DINO_TREATS_2`):** `treat-leaf-bunch.svg`, `treat-berry-bowl.svg` (220×220).
- **2 Vadi & Fosil Kazı Sahnesi (`DINO_SCENES_2`):** `dino-sunny-valley.svg`, `dino-fossil-camp.svg` (1280×720 · 16:9).

## API & Bağlama Kuralları
- ES Modül: `import { FRIENDLY_DINOS_6, DINO_FINDS_6, DINO_TREATS_2, DINO_SCENES_2, playDinoCheerCue, renderFriendlyDinoSvg, renderDinoFindSvg, renderDinoTreatSvg, renderDinoSceneSvg } from './friendly-dino-valley.js'`
- Global köprü: `window.BDS_DINO_PACK28`
- Çocuk dinozorlara `favTreat` ile uyumlu ikram yaptığında `playDinoCheerCue` çalar ve Bobo alkış dansı yapar.
