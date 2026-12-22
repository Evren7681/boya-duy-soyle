# Paket 52 — Origami & Kâğıt Sanatı Atölyesi Entegrasyon Sözleşmesi

## Modül & API
- Dosya: `origami-craft-studio-v2.js` (`window.BDS_ORIGAMI_STUDIO_PACK52`)
- Sabitler: `ORIGAMI_SCENES_2`, `ORIGAMI_MODELS_4`, `ORIGAMI_PAPERS_4`
- Render Fonksiyonları: `renderOrigamiSceneSvg(id, uid)`, `renderOrigamiModelSvg(id, fillHex, uid)`, `renderOrigamiPaperSvg(id, uid)`, `playPaperFoldCue(step)`

## Kullanım Kuralları
1. **3 Adımlı Katlama:** Çocuk 4 desenli kâğıttan ve 4 origami modelinden birini seçer; "Katla! (1/3 → 3/3)" düğmesine her basışta `playPaperFoldCue` çalınır.
2. **Kâğıt Tekne Deresi:** 3/3 katlama tamamlandığında arka plan `scene_paper_boat_stream` sahnesine geçer ve eser derede süzülür.
