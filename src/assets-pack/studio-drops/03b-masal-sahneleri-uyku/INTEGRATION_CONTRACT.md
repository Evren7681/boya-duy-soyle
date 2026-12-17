# Paket 03b — Claude Code Entegrasyon Sözleşmesi (`03b-masal-sahneleri-uyku`)

## 1. Paket İçeriği
- **`bedtime-scenes.js`**: 4 adet `16:9` (`1600×900`) Akşam Sakin Modu uyku sahnesi ES modülü (`renderBedtimeSceneSvg`, `BEDTIME_SCENES_4`, `BEDTIME_VIEWBOX`, `window.BDS_SCENES_03B`).
- **`svg/bedtime-*.svg` (4 dosya)**: Ay Dede Bulut Yatağı (`moon_cloud_bed`), Fenerli Uyku Çadırı (`lantern_tent`), Yıldızlı Pencere Odası (`starry_window`) ve Ateşböceği Uyku Çayırı (`firefly_meadow`).
- **`manifest.json`**: `dimStages`, `breathCycleSeconds: 5.2`, `bobo-slot`, `magic-loop-hero-slot` ve 16 uyku hotspot koordinatı.
- **`preview.html`**: Sunucusuz Akşam Sakin Modu önizleme galerisi (canlı 3 kademeli Dim-to-Sleep ışık kısıcı + `390px` mobil ekran önizlemesi).

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
| Sahne `assetSlot` | Ritüel Adımı | `sure.js` Işık Aşaması (`dimLevel`) | Önerilen Bobo Pozu (Paket 01) |
| :--- | :--- | :--- | :--- |
| `scene.bedtime.moon_cloud_bed` | Sakinleşme & Esneme | `warm` | `bobo.sleepy_yawn` |
| `scene.bedtime.lantern_tent` | Güven & Huzur | `warm` → `dim` | `bobo.pajama_ready` |
| `scene.bedtime.starry_window` | İyi Geceler Ritüeli | `dim` → `sleep` | `bobo.sleeping_blanket` |
| `scene.bedtime.firefly_meadow` | Tatlı Rüyalar / Nefes | `dim` → `sleep` | `bobo.breathing_calm` |

---

## 3. Hızlı Kullanım Örneği (Dim-to-Sleep + 5.2sn Nefes Ritmi)
```js
import {
  renderBedtimeSceneSvg,
  BEDTIME_SCENES_4,
} from './src/assets-pack/studio-drops/03b-masal-sahneleri-uyku/bedtime-scenes.js';

let dimStage = 'warm'; // 'warm' -> 'dim' -> 'sleep'
const stageEl = document.getElementById('bedtime-stage');

function paintBedtime(sceneId) {
  stageEl.innerHTML = renderBedtimeSceneSvg(sceneId, {
    dimLevel: dimStage,
    animated: true, // 5.2sn nefes ritmi (prefers-reduced-motion uyumlu)
  });
}

// Çocuk gece lambasına veya yıldıza dokundukça ışığı bir kademe kıs
stageEl.addEventListener('click', (e) => {
  if (e.target.closest('[data-dimmable="true"]')) {
    dimStage = dimStage === 'warm' ? 'dim' : 'sleep';
    paintBedtime(stageEl.querySelector('svg').dataset.sceneId);
  }
});
```
