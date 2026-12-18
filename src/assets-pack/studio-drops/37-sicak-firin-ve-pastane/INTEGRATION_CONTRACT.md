# Paket 37 — Bobo'nun Sıcak Fırını & Masal Pastanesi

- **Modül:** `warm-bakery-patisserie.js` (`window.BDS_BAKERY_PACK37`)
- **Toplam Varlık:** 16 SVG (6 taze ürün + 6 fırıncı aracı + 2 ikram/kutu + 2 16:9 sahne)
- **Ses Motoru:** `playBakeryDingCue(freq)` (fırın zili tınısı)
- **Dışa Aktarılan Sabitler & Renderlar:**
  - `BAKERY_TREATS_6`, `renderBakeryTreatSvg(id)`
  - `BAKERY_TOOLS_6`, `renderBakeryToolSvg(id)`
  - `BAKERY_EXTRAS_2`, `renderBakeryExtraSvg(id)`
  - `BAKERY_SCENES_2`, `renderBakerySceneSvg(id)`
- **Entegrasyon Notu:** Tezgâh ve fırın sahnesinde ürünleri seçince `playBakeryDingCue(item.noteFreq)` çalın; Paket 14 hareket motoruyla Bobo önlüklü/neşeli tepki versin.
