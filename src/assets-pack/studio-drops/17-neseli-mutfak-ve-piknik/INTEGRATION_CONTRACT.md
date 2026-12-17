# Paket 17 — Bobo'nun Neşeli Mutfağı & Piknik · Entegrasyon Sözleşmesi

## Kapsam (18 Bağımsız SVG + 4 Komik Tadım Tepkisi)
- **Modül:** `joyful-kitchen-kit.js` (`INGREDIENTS_12`, `KITCHEN_TOOLS_4`, `TASTE_REACTIONS_4`, `KITCHEN_SCENES_2`, `evaluateRecipeTaste`, `window.BDS_KITCHEN_PACK17`)
- **12 Malzeme SVG (240×240):** `svg/ing-*.svg` — tatlı/ekşi/çıtır/sıcacık çift dilli kelime etiketli.
- **4 Mutfak Aracı SVG (280×280):** `svg/ktool-*.svg` — Karıştır, Fırınla, Bızz Çırp, Süsle eylemleri.
- **2 Sahne (16:9 · 1280×720):** `svg/scene-cozy-kitchen.svg` ve `svg/scene-garden-picnic.svg`.

## Bağlama Kuralı
- Çocuk 1–3 malzeme ve bir mutfak aracı seçip `evaluateRecipeTaste(ingredientIds, toolId)` sonucunu Bobo/Pipo/Lulu/Toto'ya ikram eder.
- Dönen tepkinin `motion` alanı (`joy_bounce`, `giggle_wiggle`, `curious_lean`, `sleepy_yawn`) doğrudan Paket 14 hareket motoruna bağlanır.
