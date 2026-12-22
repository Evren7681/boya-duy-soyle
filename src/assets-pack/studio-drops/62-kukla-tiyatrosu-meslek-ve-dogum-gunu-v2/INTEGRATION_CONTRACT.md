# Paket 62 — Kukla Tiyatrosu, Meslekler & Doğum Günü Şenliği UI Seti v2 — Entegrasyon Sözleşmesi

- **Paket Klasörü:** `62-kukla-tiyatrosu-meslek-ve-dogum-gunu-v2`
- **JS Modülü:** `puppet-theater-party-v2.js`
- **Toplam Bağımsız SVG:** 10
- **Art Bible Standardı:** `#3D322C` koyu espresso kontur + `_paper` suluboya kâğıt dokusu

## Özet
Kadife Kukla Sahnesi, Bahçe Doğum Günü Şenliği sahnesi, 4 meslek kuklası ve 4 etkileşimli şenlik/tiyatro öğesi.

## Kullanım & Bağlantı Notları
- renderPuppetActorSvg(actorId, uid) ile seçilen iki meslek kuklası sahnede sesli diyalog oynatır.
- renderPartyStageItemSvg("item_birthday_cake_candles", litCandles, uid) 0..3 yanan mum durumunu canlı çizer.
- playStagePartyCue("curtain" | "candle" | "celebrate" | "wheel") yumuşak WebAudio sahne ve kutlama tınısı üretir.

## SVG Varlık Listesi
- `svg/scene_velvet_puppet_stage.svg` (0 0 1280 720) — Kadife Kukla Tiyatrosu Sahnesi
- `svg/scene_birthday_garden_party.svg` (0 0 1280 720) — Bahçe Doğum Günü Şenliği
- `svg/actor_astronaut_bobo.svg` (0 0 320 320) — Astronot Bobo (Uzay Kâşifi)
- `svg/actor_chef_bobo.svg` (0 0 320 320) — Şef Bobo (Pastacı Şef)
- `svg/actor_vet_pipo.svg` (0 0 320 320) — Veteriner Pipo (Hayvan Dostu)
- `svg/actor_captain_lulu.svg` (0 0 320 320) — Kaptan Lulu (Deniz Kaptanı)
- `svg/item_birthday_cake_candles.svg` (0 0 320 320) — Doğum Günü Pastası (Birthday Cake)
- `svg/item_party_balloon_bunch.svg` (0 0 320 320) — Şenlik Balonları (Party Balloons)
- `svg/item_story_wheel_spinner.svg` (0 0 320 320) — Masal Çarkı (Story Wheel)
- `svg/item_celebration_confetti.svg` (0 0 320 320) — Kutlama Konfetisi (Celebration Confetti)
