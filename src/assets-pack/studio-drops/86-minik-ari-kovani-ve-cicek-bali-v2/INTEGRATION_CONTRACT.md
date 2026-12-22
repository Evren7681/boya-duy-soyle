# Paket 86 — Minik Arı Kovanı & Çiçek Balı Bahçesi UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `honeybee-hive-meadow-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** Sıfır korku ilkesiyle gülümseyen tüylü arıyı 4 kır çiçeğine uçurma, tozlaşma doğa bilgilerini TR/EN dinleme ve 4 aşamalı altın bal kavanozunu doldurma.
- **Dışa Aktarımlar:** `BEEHIVE_SCENES_2, MEADOW_BLOSSOMS_4, BEE_HONEY_ITEMS_4, renderBeehiveSceneSvg, renderMeadowBlossomSvg, renderBeeItemSvg, renderBeehiveMeadowStageSvg, playBeeHumChime, playHoneyHarvestCue, speakBeeFact, getHoneybeeHiveAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
