# Paket 46 — Canlı Müzik & Ritim Sahnesi UI Seti v2 (Claude Code Sözleşmesi)

## Kapsam (10 Bağımsız UI SVG + ES Modülü)
- **2 Konser Sahnesi (`1280×720`):** `stage_sunny_glade_concert`, `stage_firefly_lullaby_concert`
- **6 Çalınabilir Enstrüman (`220×220`):** `inst_wood_xylophone`, `inst_forest_drum`, `inst_leaf_harp`, `inst_sun_tambourine`, `inst_bird_flute`, `inst_star_kalimba`
- **2 Melodi/Ritim Kartı (`420×260`):** `card_happy_rhythm_loop`, `card_sleepy_lullaby_box`

## Entegrasyon Kuralları
1. Ana Ekrandaki "Müzik & Ritim" portalı tıklandığında `renderMusicStageSvg` ile sahneyi açın ve 6 enstrümanı `playInstrumentNote` ile gerçek dokun-çal nota tepkisine bağlayın.
2. `playMelodySequence` ile çocukların tek dokunuşta ritim veya ninni dinlemesini sağlayın.
