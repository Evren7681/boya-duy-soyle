# Paket 84 — Çiçekçi Dükkânı & Sevgi Buketi Atölyesi UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `florist-bouquet-studio-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** 4 vazo/sepet + 4 mevsim çiçeğiyle buket tasarımı, sulama damlası efekti, 4 sevgi notu alıcısı ve indirilebilir 1200x850 kişiselleştirilmiş Sevgi Buketi Hediye Kartı (.svg).
- **Dışa Aktarımlar:** `FLORIST_SCENES_2, SEASONAL_FLOWERS_4, BOUQUET_VASES_4, GIFT_RECIPIENTS_4, renderFloristSceneSvg, renderFlowerStemSvg, renderVaseOptionSvg, renderBouquetStageSvg, buildLoveBouquetCardSvg, playFlowerPickCue, playWaterSprinkleCue, playBouquetGiftChime, getFloristBouquetAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
