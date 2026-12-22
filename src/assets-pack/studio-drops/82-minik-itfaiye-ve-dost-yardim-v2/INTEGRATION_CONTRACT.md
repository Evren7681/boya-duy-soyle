# Paket 82 — Minik İtfaiye & Dost Yardım Ekibi UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `mini-fire-rescue-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** Sıfır korku ilkesiyle 4 dostça yardım görevi (kedi kurtarma, ayçiçeği sulama, ördek köprüsü, sincap uçurtması), 4 yardım aracı, itfaiye çanı WebAudio tınısı ve TR/EN seslendirme.
- **Dışa Aktarımlar:** `FIRE_STATION_SCENES_2, RESCUE_MISSIONS_4, RESCUE_TOOLS_4, renderFireStationSceneSvg, renderRescueMissionSvg, renderRescueToolSvg, renderFireRescueStageSvg, playFireBellCue, playRescueSuccessCue, speakRescueLine, getMiniFireRescueAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
