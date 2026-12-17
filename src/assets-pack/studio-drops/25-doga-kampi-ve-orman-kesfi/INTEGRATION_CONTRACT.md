# Paket 25 — Bobo'nun Doğa Kampı & Yıldızlı Çadırı (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 1 ES Modülü)
- **8 Kamp & Doğa Aracı (`CAMP_GEAR_8`):** `camp-tent.svg`, `camp-lantern.svg`, `camp-binoculars.svg`, `camp-compass.svg`, `camp-campfire.svg`, `camp-magnifying-glass.svg`, `camp-backpack.svg`, `camp-firefly-jar.svg` (240×240).
- **6 Orman Keşif Hazinesi (`WOODLAND_FINDS_6`):** `find-pinecone.svg`, `find-acorn.svg`, `find-ladybug.svg`, `find-mushroom.svg`, `find-feather.svg`, `find-maple-leaf.svg` (220×220).
- **2 Doğa Kampı Sahnesi (`CAMP_SCENES_2`):** `camp-pine-clearing.svg` ve `camp-starlight-fire.svg` (1280×720 · 16:9).

## API & Bağlama Kuralları
- ES Modül: `import { CAMP_GEAR_8, WOODLAND_FINDS_6, CAMP_SCENES_2, playCampNatureCue, renderCampGearSvg, renderWoodlandFindSvg, renderCampSceneSvg } from './nature-camp-kit.js'`
- Global köprü: `window.BDS_CAMP_PACK25`
- Her kamp aracına dokunulduğunda `playCampNatureCue(gear.freqHz)` çalar ve Bobo Paket 14 hareket motoruyla `gear.motion` hareketini yapar.
