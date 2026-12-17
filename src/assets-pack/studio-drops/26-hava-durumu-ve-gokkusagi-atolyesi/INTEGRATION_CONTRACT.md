# Paket 26 — Gökkuşağı & Hava Durumu Laboratuvarı (Entegrasyon Sözleşmesi)

## Kapsam (16 Bağımsız SVG + Canlı Renk Karıştırıcı + 1 ES Modülü)
- **6 Hava Durumu Arkadaşı (`WEATHER_FRIENDS_6`):** `weather-sunny.svg`, `weather-fluffy-cloud.svg`, `weather-gentle-rain.svg`, `weather-rainbow.svg`, `weather-soft-snow.svg`, `weather-breezy-wind.svg` (240×240).
- **6 Boya Kavanozu (`COLOR_JARS_6`):** `jar-red.svg`, `jar-yellow.svg`, `jar-blue.svg` + karışım sonuçları `jar-orange.svg`, `jar-green.svg`, `jar-purple.svg` (220×220).
- **2 Hava Durumu Aksesuarı (`WEATHER_GEAR_2`):** `gear-rainbow-umbrella.svg`, `gear-cozy-scarf.svg` (220×220).
- **2 Gökyüzü Gözlem Sahnesi (`SKY_SCENES_2`):** `sky-rainbow-hill.svg` ve `sky-snowy-meadow.svg` (1280×720 · 16:9).

## API & Bağlama Kuralları
- ES Modül: `import { WEATHER_FRIENDS_6, COLOR_JARS_6, WEATHER_GEAR_2, SKY_SCENES_2, mixPrimaryColors, playWeatherChimeCue, renderWeatherFriendSvg, renderColorJarSvg, renderWeatherGearSvg, renderSkySceneSvg } from './weather-rainbow-lab.js'`
- Global köprü: `window.BDS_WEATHER_PACK26`
- Çocuk 2 ana rengi (`red|yellow|blue`) seçtiğinde `mixPrimaryColors(c1, c2)` fonksiyonu karışım rengini (`orange|green|purple`) ve neşeli mesajını döndürür.
