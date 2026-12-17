# Paket 29 — Bobo'nun Renkli Masal Treni & Ulaşım Dünyası (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + 1 ES Modülü)
- **6 Birleştirilebilir Vagon (`TRAIN_CARS_6`):** `train-engine.svg`, `train-passenger.svg`, `train-music.svg`, `train-garden.svg`, `train-picnic.svg`, `train-caboose.svg` (260×200).
- **6 Gezi Aracı (`TRAVEL_VEHICLES_6`):** `travel-hot-air-balloon.svg`, `travel-sailboat.svg`, `travel-bicycle.svg`, `travel-wooden-plane.svg`, `travel-scooter.svg`, `travel-cable-car.svg` (240×240).
- **2 İstasyon Öğesi (`STATION_PROPS_2`):** `prop-golden-ticket.svg`, `prop-station-bell.svg` (220×220).
- **2 Demiryolu & Liman Sahnesi (`TRAVEL_SCENES_2`):** `travel-bridge-meadow.svg`, `travel-harbor-station.svg` (1280×720 · 16:9).

## API & Bağlama Kuralları
- ES Modül: `import { TRAIN_CARS_6, TRAVEL_VEHICLES_6, STATION_PROPS_2, TRAVEL_SCENES_2, playTrainWhistleCue, renderTrainCarSvg, renderTravelVehicleSvg, renderStationPropSvg, renderTravelSceneSvg } from './storybook-train-travel.js'`
- Global köprü: `window.BDS_TRAIN_PACK29`
- Çocuk vagonları seçip kendi tren dizisini oluşturabilir; `playTrainWhistleCue('whistle' | 'bell')` ile tren düdüğü ve istasyon zili çalar.
