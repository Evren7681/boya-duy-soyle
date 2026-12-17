# Paket 13 — Bobo'nun Meslekler Dünyası (8 Meslek + 4 Atölye Sahnesi) · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/13-bobo-meslekler-dunyasi/` klasörü, 3–7 yaş çocukların cinsiyet kalıpları olmadan hayal gücüyle rol yapabileceği 8 tam meslek Bobo kostümünü, 8 meslek aletini ve 4 adet `16:9` atölye sahnesini sunar.
- **8 Rig'li Meslek Bobo SVG (`400×400`):** `vet_doctor`, `chef_baker`, `firefighter`, `astronaut`, `gardener`, `captain`, `musician`, `architect` — tümü Paket 14 hareket motoru için `data-rig="body|head|ear-l|ear-r|eyes|tail|arm-l|arm-r|tool"` gruplarını içerir.
- **8 Meslek Aleti / Rozeti (`200×200`):** `svg/tool-<id>.svg`.
- **4 Etkileşimli Meslek Atölyesi (`1280×720`):** `cozy_clinic`, `warm_bakery`, `star_station`, `captain_deck` (`bobo-slot`, `friend-slot` ve dokunulabilir neşeli hotspot'lar).

## 2. Claude Code Bağlama Kuralları
1. **Meslek Seçim / Rol Oyunu Ekranı:** `PROFESSIONS_8` listesinden seçilen mesleği `renderProfessionBoboSvg(id)` ile ilgili atölye sahnesindeki (`WORKSHOPS_4`) `bobo-slot` alanına yerleştir.
2. **Alet Kullanımı:** Çocuk meslek aletine (`svg/tool-<id>.svg`) veya sahnedeki hotspot'a dokunduğunda Paket 14'teki `tool_action` veya `joy_bounce` hareketini tetikle ve `phraseTr` / `phraseEn` konuşma balonunu göster.
