# Paket 16 — Bobo'nun Orman Müzik Grubu · Entegrasyon Sözleşmesi

## Kapsam (14 Bağımsız SVG + Web Audio Nota Sentezi)
- **Modül:** `forest-band-kit.js` (`INSTRUMENTS_8`, `CONCERT_SCENES_2`, `SOUND_QUIZ_CARDS_4`, `playInstrumentNote`, `playSoundQuizCue`, `window.BDS_MUSIC_BAND_PACK16`)
- **8 Enstrüman SVG (300×300):** `svg/inst-*.svg` — her biri dokunulduğunda `playInstrumentNote(id, { lullaby })` ile harici ses dosyası gerektirmeden sıcak nota çalar.
- **2 Konser Sahnesi (16:9 · 1280×720):** `svg/concert-day-meadow.svg` (gündüz) ve `svg/concert-night-lullaby.svg` (akşam ninni). `bandSlots` koordinatlarına Paket 14 canlı karakterleri (Bobo, Pipo, Lulu, Toto) yerleştirilir.
- **4 "Bu Kimin Sesi?" Kartı:** `svg/quiz-*.svg` + `playSoundQuizCue(id)`.

## Bağlama Kuralı
- Kasabadaki Müzik/Konser durağından veya ana menüden açılır; akşam saatlerinde (`zaman.js`) otomatik `night_lullaby` ve `lullaby: true` yumuşak ses moduna geçer.
- Mevcut çekirdek dosyalara dokunmadan izole modül olarak bağlanır.
