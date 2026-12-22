# Paket 58 — Şekil, Sayı & Renk Karışım Oyun Parkı (INTEGRATION_CONTRACT)

## Kapsam (10 Bağımsız SVG)
- **2 adet 16:9 Sahne:** `scene_playground_counting_meadow`, `scene_color_mixing_atelier`
- **4 adet Gülümseyen Şekil & Sayı Arkadaşı:** `friend_circle_sun` (1), `friend_triangle_tent` (3), `friend_square_gift` (4), `friend_star_kite` (5)
- **4 adet Ana Renk & Karışım Kavanozu:** `jar_red_berry`, `jar_yellow_sun`, `jar_blue_sky`, `jar_rainbow_mix`

## API & Etkileşim Sözleşmesi
- `resolveColorMix(colorA, colorB)` iki ana rengi canlı karışım sonucuna (Turuncu / Yeşil / Mor) dönüştürür.
- `renderColorJarSvg('jar_rainbow_mix', mix.hex)` karışım kâsesini canlı renkle çizer.
- `playPlaygroundMarimbaCue(freq)` her dokunuşta yumuşak WebAudio marimba tınısı çalar.
