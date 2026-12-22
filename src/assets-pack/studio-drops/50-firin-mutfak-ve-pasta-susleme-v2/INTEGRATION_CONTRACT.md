# Paket 50 — Sıcak Fırın & Pasta Süsleme Atölyesi Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `warm-bakery-studio-v2.js` (`window.BDS_BAKERY_STUDIO_PACK50`)
- Sabitler: `BAKERY_SCENES_2`, `BAKERY_TREATS_4`, `BAKERY_TOOLS_4`
- Render Fonksiyonları: `renderBakerySceneSvg(id, uid)`, `renderBakeryTreatSvg(id, uid)`, `renderBakeryToolSvg(id, uid)`, `playOvenDingCue()`

## Kullanım Kuralları
1. **Süsleme Tezgâhı:** `scene_cookie_decorating_table` sahnesinde 4 tatlıdan biri seçilir; `btool_vanilla_icing` ve `btool_strawberry_topping` dokunuşlarıyla katmanlar eklenir.
2. **Taş Fırın Pişirme:** `btool_oven_mitt` ("Fırında Pişir") basıldığında `scene_warm_stone_oven` sıcak ışıltısı gösterilir ve `playOvenDingCue()` çalınır.
3. **Art Bible:** Tüm konturlar `#3D322C`, sıcak taş fırın ve pastel şekerleme paleti.
