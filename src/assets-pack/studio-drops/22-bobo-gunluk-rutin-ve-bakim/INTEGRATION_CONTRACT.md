# Paket 22 — Bobo'nun Sabah-Akşam Neşeli Rutinleri (Entegrasyon Sözleşmesi)

## Kapsam (14 Bağımsız SVG + 1 ES Modülü)
- **8 Etkileşimli Rutin Adımı (`ROUTINE_STEPS_8`):** `routine-toothbrush.svg`, `routine-bubble-soap.svg`, `routine-warm-towel.svg`, `routine-sunny-breakfast.svg`, `routine-toy-basket.svg`, `routine-cozy-pajamas.svg`, `routine-story-lamp.svg`, `routine-goodnight-pillow.svg` (260×260).
- **2 Ev İçi Sıcak Sahne (`HOME_SCENES_2`):** `home-bubble-bath.svg` ve `home-cozy-bedroom.svg` (1280×720 · 16:9).
- **4 Rutin Başarı Madalyonu (`ROUTINE_BADGES_4`):** `badge-sparkle-teeth.svg`, `badge-clean-hands.svg`, `badge-tidy-room.svg`, `badge-dream-keeper.svg` (240×240).

## API & Bağlama Kuralları
- ES Modül: `import { ROUTINE_STEPS_8, HOME_SCENES_2, ROUTINE_BADGES_4, playRoutineCheerCue, renderRoutineStepSvg, renderHomeSceneSvg, renderRoutineBadgeSvg } from './daily-routine-kit.js'`
- Global köprü: `window.BDS_ROUTINE_PACK22`
- Her rutin adımına dokunulduğunda `playRoutineCheerCue(step.freqHz)` çalınır, Bobo Paket 14 hareket motoruyla `step.motion` hareketini yapar ve ilişkili `step.badgeId` madalyonu açılır.
- Sabah/Akşam filtresi `step.period` (`morning` | `evening` | `both`) ile `zaman.js` saatine bağlanabilir.
