# Paket 53 — Duygu Pusulası & İyilik Ağacı Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `kindness-tree-mood-v2.js` (`window.BDS_KINDNESS_MOOD_PACK53`)
- Sabitler: `KINDNESS_SCENES_2`, `MOOD_MEDALLIONS_4`, `KINDNESS_BLOOMS_4`
- Render Fonksiyonları: `renderKindnessSceneSvg(id, uid)`, `renderMoodMedallionSvg(id, uid)`, `renderKindnessBloomSvg(id, uid)`, `playTreeBloomCue()`

## Kullanım Kuralları
1. **Ana Ekran Duygu Pusulası:** 4 duygu madalyonu çocuğun o günkü ruh hâlini dokunmatik yüzlerle seçmesini sağlar.
2. **Canlı İyilik Ağacı:** Çocuk paylaştığı, yardım ettiği veya teşekkür ettiği her adımı işaretlediğinde ilgili çiçek/yaprak/fener `scene_growing_kindness_tree` tepesinde canlı açar ve `localStorage` ile korunur.
