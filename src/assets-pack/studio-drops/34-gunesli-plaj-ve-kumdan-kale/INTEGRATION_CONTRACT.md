# Paket 34 — Bobo'nun Güneşli Plajı & Kumdan Kale Atölyesi (Entegrasyon Sözleşmesi)

## Kapsam (16 SVG + ES Modülü)
- `SANDCASTLE_PARTS_6`: 6 kumdan kale parçası (`main_tower`, `shell_gate`, `waving_flag`, `star_turret`, `wood_bridge`, `starfish_badge`).
- `BEACH_ITEMS_6`: 6 plaj dostu & oyun (`beach_ball`, `bucket_spade`, `friendly_crab`, `happy_seagull`, `beach_umbrella`, `duck_floatie`).
- `BEACH_TREATS_2`: `watermelon_slice`, `spiral_seashell`.
- `BEACH_SCENES_2`: 2 adet 16:9 sahne (`sunny_sand_bay`, `sunset_lighthouse_beach`).
- Web Audio tınısı: `playBeachWaveCue(freq)`.

## Bağlama Kuralları
- Kumdan kale atölyesinde 6 parçayı tek dokunuşla birleştirip sahneye ekle; her dokunuşta `playBeachWaveCue` çal.
- Tüm karakter etkileşimlerinde Paket 14 (`MOTION_KEYFRAMES_CSS`) hareket motorunu kullan.
