# Paket 07 — Claude Code Entegrasyon Sözleşmesi (`07-mevsimsel-kasaba-ozel-gunler`)

## 1. Paket İçeriği
- **`seasonal-overlays.js`**: `1600×720` (`20:9`) şeffaf mevsim ve özel gün katmanı üreten ES modülü (`renderSeasonalOverlaySvg`, `resolveSeasonByDate`, `SEASONS_5`, `window.BDS_SEASONS_PACK07`).
- **`svg/season-*.svg` (5 dosya)**: Bahar Çiçek Yağmuru, Yaz Şenliği & Köpükler, Sonbahar Yaprak Dansı, Kış Kar Taneleri & Sıcak Fenerler, Çocuk Şenliği (23 Nisan) & Yıldız Balonları.
- **`manifest.json`** + **`preview.html`**: Takvim eşlemesi, 5 mevsimsel hotspot ve sunucusuz kasaba üstü katman önizlemesi.

## 2. Claude Code Bağlantı Kancası
Paket 02 (`02-yasayan-kasaba-haritasi`) harita kabının içine ikinci bir `position: absolute; inset: 0; pointer-events: none;` katmanı ekle ve `resolveSeasonByDate(new Date())` sonucunu `renderSeasonalOverlaySvg(season.id)` ile yerleştir; `[data-season-hotspot]` elemanına `pointer-events: auto` vererek `sir.js` sürpriz tepkisine bağla.
