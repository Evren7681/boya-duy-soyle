# Paket 09 — Magic Loop 2.0 (Canlı Teraryum & 12 Organik Boyama Şablonu) · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/09-magic-loop-teraryum/` klasörü, eski `paket-2-magic-loop/` prototipini **ART_BIBLE.md** (`#3D322C`, kâğıt greni, organik bezier, Calm Tech gündüz/gece paleti) standardına yükseltir.
- **2 adet `16:9` (1280×720) Canlı Teraryum 2.0 sahnesi:** `terrarium-v2-day.svg`, `terrarium-v2-twilight.svg` (`data-zone="sky|meadow|pond"` ve 12 slot koordinatı).
- **3 adet etkileşimli bakım aracı (`240×240`):** `care-watering_can.svg`, `care-fruit_basket.svg`, `care-wind_chime.svg`.
- **2 adet mikro widget (`240×240`):** `widget-color_dice.svg` (Bobo Renk Zarı) + `widget-sensory_particles.svg` (Duyusal Parçacık Buketi).
- **12 adet organik boyama şablonu (`400×400`):** 6 adet `3-4` yaş (az ve büyük bölgeli) + 6 adet `5-7` yaş (zengin bölgeli), tümü `data-region` boyama bölgeleri ve Teraryum mikro-hareketi için `data-pivot` gruplarıyla.

## 2. Claude Code Bağlama Kuralları
1. **Teraryum Ekranı:** `terrarium-v2-scenes.js` içindeki `renderTerrariumV2Svg(isEvening ? 'twilight' : 'day')` çıktısını `terrarium-scene.svg` yerine bağla; canlıları `TERRARIUM_V2_ZONES` slotlarına (`sky|meadow|pond`) yerleştir.
2. **Bakım Araçları:** `CARE_PROPS_3` koordinatlarına (`xPct`, `yPct`) 3 bakım SVG'sini yerleştir; tıklandığında `reactionType` (`water_bloom|feed_bounce|chime_dance`) ve duyusal parçacık efektini tetikle.
3. **Boyama Ekranı & Sihirli Zar:** `coloring-templates-v2.js` içindeki `COLORING_TEMPLATES_V2_12` listesini çocuğun yaş moduna (`3-4` veya `5-7`) göre filtrele; "Bobo Renk Önersin" düğmesinde `widget-color_dice.svg` ve `pickBoboColorDiceRoll()` fonksiyonunu kullan.
4. **Dokunmatik Koruma:** Tuval üzerinde `touch-action: none; user-select: none` ve renk dairelerinde minimum `48×48px` hedef boyutunu koru.
