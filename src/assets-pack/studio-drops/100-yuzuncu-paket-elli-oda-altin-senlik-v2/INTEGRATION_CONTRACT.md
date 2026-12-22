# Paket 100 — 100. Paket & 50. Oda Büyük Altın Şenlik Salonu (INTEGRATION_CONTRACT)

## Kapsam & Dönüm Noktası
- **Paket No:** 100 / 100 (Toplam 1.211 Art Bible SVG · 50 Canlı Oda)
- **ES Modülü:** `hundredth-pack-fifty-room-jubilee-v2.js`
- **Canlı Oda Bileşeni:** `src/components/Faz32CenturyJubileeRoom.tsx` -> `CenturyJubileeHallRoom` (`view: "jubilee100"`)
- **İçerik (10 SVG):** 2 adet `16:9` Altın Şenlik Salonu sahnesi + 4 Yüzyıl Kilometre Taşı Madalyonu + 4 Tematik 50-Oda Anı & Şenlik Zili + indirilebilir `1200x850` Kişiselleştirilmiş Büyük Altın Başarı Diploması (`.svg`).

## Exported API
- `JUBILEE_SCENES_2`, `CENTURY_MEDALLIONS_4`, `JUBILEE_MEMORIES_4`
- `renderCenturyJubileeStageSvg({ memoryId, litMemories, activeBellIdx, bellTick, bellsRungCount, totalStars, childName, nightMode })`
- `buildCenturyGoldDiplomaSvg({ childName, totalStars, litMemories, bellsRungCount })`
- `playJubileeBellCue(bellIdx, soundOn)`, `playGrandJubileeFanfare(soundOn)`, `speakJubileeMemoryLine(memoryId, lang, soundOn)`
- `exportAllCenturyJubileeSvgs()`

## Kalıcılık Alanları (`bds_child_profiles_v2`)
- `jubileeBellsRungCount`: number
- `jubileeMemoriesLit`: string[]
- `jubileeDiplomasDownloaded`: number

## Art Bible & Calm Tech
- Mürekkep kontur `#3D322C`, `_paper` kâğıt greni, `>=44px` dokunma hedefleri, `tabular-nums`, `soundOn` uyumlu WebAudio + TR/EN `SpeechSynthesis`.
