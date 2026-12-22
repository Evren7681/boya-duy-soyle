# Paket 87 — Açık Hava Masal Sineması & Hatıra Bileti UI Seti v2 · Entegrasyon Sözleşmesi

- **Modül:** `open-air-story-cinema-v2.js`
- **Bağımsız SVG Sayısı:** 10 (`svg/*.svg`)
- **Özet:** Yıldızlı çayırda 4 adet 3-karelik TR/EN sesli masal filmi, fenerleri kısma, 4 ikram seçeneği ve indirilebilir 1200x640 kişiselleştirilmiş Masal Sineması Hatıra Bileti (.svg).
- **Dışa Aktarımlar:** `CINEMA_SCENES_2, MINI_FILMS_4, CINEMA_SNACKS_4, renderCinemaSceneSvg, renderFilmPosterSvg, renderCinemaSnackSvg, renderCinemaScreenStageSvg, buildCinemaTicketSvg, playCinemaProjectorCue, playTicketChimeCue, speakCinemaFrame, getOpenAirCinemaAssets`

## Art Bible & Calm Tech Kuralları
- Tüm konturlar `#3D322C` mürekkep tonunda, yuvarlak uçlu ve `_paper` kâğıt greni filtrelidir.
- WebAudio ve SpeechSynthesis çağrıları global `soundOn` anahtarına saygı gösterir; tarayıcı engeline karşı sessiz fallback içerir.
- Dokunma hedefleri en az `44px` yüksekliğindedir; panik veya korku unsuru içermez.
