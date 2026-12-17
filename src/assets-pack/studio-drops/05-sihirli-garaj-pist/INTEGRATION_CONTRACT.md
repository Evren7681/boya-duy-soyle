# Paket 05 — Claude Code Entegrasyon Sözleşmesi (`05-sihirli-garaj-pist`)

## 1. Paket İçeriği
- **`garage-vehicles.js`**: 5 araç gövdesi (`firetruck`, `excavator`, `rocket_car`, `monster_truck`, `race_car`), 3 kademeli yıkama katmanı (`muddy` 5 çamur lekesi, `soapy` sabun köpüğü, `clean` yıldız cilası), 3 tekerlek stili (`classic|monster|star`) ve 4 tavan parçası (`none|siren|wings|flag`).
- **`adventure-track.js`**: `16:9` (`1600×900`) köprülü ve gökkuşağı rampalı macera pisti (`renderAdventureTrackSvg`, `TRACK_HOTSPOTS_5`, `window.BDS_GARAGE_PACK05`).
- **`svg/vehicle-*.svg` (5 dosya)** + **`svg/track-adventure_bridge.svg` (1 dosya)**: Doğrudan kullanılabilir 6 bağımsız SVG.
- **`manifest.json`** + **`preview.html`**: Koordinat sözleşmesi ve sunucusuz garaj önizleme galerisi.

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
1. **Yıkama Aşaması (`data-mud-spot="1..5"`):** Sünger parmakla/imleçle `data-mud-spot` öğelerine değdikçe ilgili lekeyi `opacity: 0` yap; 5/5 temizlenince `washStage: 'soapy'` → ardından `washStage: 'clean'` geçişini tetikle.
2. **Parça & Boya Özelleştirme:** `renderGarageVehicleSvg(id, { bodyColor, wheelStyle, topAddon, washStage: 'clean' })` ile çocuğun tasarladığı aracı üret.
3. **Macera Sürüşü (`svg/track-adventure_bridge.svg`):** Üretilen aracı pist içindeki `#trk05_drive_path` yolu boyunca `offset-path` veya `getPointAtLength` ile sür; köprü, rampa ve bitiş konfeti takına gelince `TRACK_HOTSPOTS_5` tepkilerini tetikle.
