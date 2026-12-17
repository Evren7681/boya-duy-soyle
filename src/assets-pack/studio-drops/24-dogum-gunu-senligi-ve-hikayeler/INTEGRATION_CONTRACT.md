# Paket 24 — Doğum Günü & Arkadaşlık Şenliği + 6 Yeni Hikâye (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 6 Yeni 4-Sahneli Hikâye + 1 ES Modülü)
- **8 Parti & Kutlama Öğesi (`PARTY_ITEMS_8`):** `party-birthday-cake.svg` (`candlesLit` destekli), `party-balloon-bunch.svg`, `party-gift-box.svg`, `party-hat.svg`, `party-confetti-popper.svg`, `party-pinata-star.svg`, `party-lemonade-jug.svg`, `party-friendship-banner.svg` (240×240).
- **2 Parti Bahçesi Sahnesi (`PARTY_SCENES_2`):** `party-garden-stage.svg` ve `party-lantern-evening.svg` (1280×720 · 16:9).
- **6 Yeni 4-Sahneli Rutin/Oyun/Parti Hikâyesi (`PARTY_ROUTINE_TALES_6`) + 6 Kapak SVG (320×220):** `routine_bubble_beard`, `routine_tidy_race`, `play_triangle_hat`, `play_counting_balloons`, `party_surprise_cake`, `party_star_pinata`.

## API & Bağlama Kuralları
- ES Modül: `import { PARTY_ITEMS_8, PARTY_SCENES_2, PARTY_ROUTINE_TALES_6, getPartyRoutineTaleById, playPartyFanfareCue, renderPartyItemSvg, renderPartySceneSvg, renderPartyRoutineCoverSvg } from './birthday-party-and-tales.js'`
- Global köprü: `window.BDS_PARTY_PACK24`
- Pasta mumlarını üflemek için `renderPartyItemSvg('birthday_cake', { candlesLit: false })` ve `playPartyFanfareCue()` çağrılır.
- 6 hikâyenin her biri `3-4` ve `5-7` yaş çift dilli metinlerine, `boboMotion` / `friendMotion` Paket 14 hareket anahtarlarına ve 4. sahnede 2 çocuk seçimine sahiptir.
