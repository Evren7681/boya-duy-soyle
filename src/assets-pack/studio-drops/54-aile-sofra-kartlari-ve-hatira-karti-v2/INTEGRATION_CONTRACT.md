# Paket 54 — Aile Sofra Kartları & Hatıra Kartpostalı Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `family-dinner-keepsake-v2.js` (`window.BDS_FAMILY_KEEPSAKE_PACK54`)
- Sabitler: `FAMILY_SCENES_2`, `DINNER_CARDS_4`, `KEEPSAKE_STAMPS_4`
- Fonksiyonlar: `renderFamilySceneSvg`, `renderDinnerCardSvg`, `renderKeepsakeStampSvg`, `buildKeepsakePostcardSvg`, `playCardFlipCue`

## Kullanım Kuralları
1. **Akşam Sofrası Sohbet Kartı:** Ebeveyn Köşesinde tek dokunuşla yeni soru kartı çevrilir ve ebeveyn ipucu gösterilir.
2. **İndirilebilir Hatıra Kartpostalı:** `buildKeepsakePostcardSvg` çocuğun adı, çıkartma/iyilik/masal özetiyle anında cihazda `1080×720` SVG kartpostal üretir.
