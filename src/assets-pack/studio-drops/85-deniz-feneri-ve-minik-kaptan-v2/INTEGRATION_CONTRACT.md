# Paket 85 — Deniz Feneri & Minik Kaptan Limanı UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `lighthouse-harbor-captain-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** Fener ışığıyla 4 dost tekneyi güvenle limana yönlendirme, 4 yelken arması seçimi, 4 kıyı liman damgası, liman çanı WebAudio tınısı ve TR/EN seslendirme.
- **Dışa Aktarımlar:** `LIGHTHOUSE_SCENES_2, HARBOR_BOATS_4, SAIL_EMBLEMS_4, HARBOR_STAMPS_4, renderLighthouseSceneSvg, renderHarborBoatSvg, renderHarborStampSvg, renderLighthouseHarborStageSvg, playHarborBellCue, playWaveDockCue, speakHarborLine, getLighthouseHarborAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
