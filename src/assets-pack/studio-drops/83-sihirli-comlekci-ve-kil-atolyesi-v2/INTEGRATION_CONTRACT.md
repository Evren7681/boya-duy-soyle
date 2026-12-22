# Paket 83 — Sihirli Çömlekçi & Kil Atölyesi UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `magic-pottery-wheel-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** Dönen ahşap çarkta 4 kil formu şekillendirme, 4 pastel seramik sırı, 4 kabartma damga, sıcak fırında pişirme ve canlı seramik sergi rafı.
- **Dışa Aktarımlar:** `POTTERY_SCENES_2, POTTERY_SHAPES_4, POTTERY_GLAZES_4, POTTERY_STAMPS_4, renderPotterySceneSvg, renderPotteryShapeSvg, renderPotteryStampBadgeSvg, renderPotteryWheelStageSvg, playClaySpinCue, playStampTapCue, playKilnChimeCue, getMagicPotteryAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
