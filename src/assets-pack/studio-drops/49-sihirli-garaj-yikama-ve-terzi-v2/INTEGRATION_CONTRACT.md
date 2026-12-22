# Paket 49 — Sihirli Garaj Yıkama & Masal Terzisi Aynası Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `garage-wash-and-tailor-v2.js` (`window.BDS_GARAGE_TAILOR_PACK49`)
- Sabitler: `GARAGE_TAILOR_SCENES_2`, `GARAGE_TAILOR_TOOLS_4`, `GARAGE_TAILOR_ITEMS_4`
- Render Fonksiyonları: `renderGarageTailorSceneSvg(id, uid)`, `renderGarageTailorToolSvg(id, uid)`, `renderGarageTailorItemSvg(id, uid)`

## Kullanım Kuralları
1. **Sihirli Garaj:** `scene_bubble_wash_bay` arka planı üzerine `item_sparkle_firetruck` ile 4 dokunmatik çamur noktası yerleştirin; çocuk `tool_soap_sponge` veya `tool_rainbow_hose` ile dokundukça köpük ve temizlik kutlaması tetikleyin.
2. **Masal Terzisi:** `scene_tailor_mirror_stage` aynasının önüne Bobo karakterini konumlandırıp `item_explorer_hat`, `item_star_crown` ve `item_rainbow_cape` aksesuarlarını canlı olarak takıp çıkarın.
3. **Art Bible:** Tüm konturlar `#3D322C`, tüm dokunma hedefleri `>= 44px`.
