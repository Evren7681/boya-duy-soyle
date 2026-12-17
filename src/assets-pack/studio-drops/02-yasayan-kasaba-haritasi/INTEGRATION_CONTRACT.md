# Paket 02 — Claude Code Entegrasyon Sözleşmesi (`02-yasayan-kasaba-haritasi`)

## 1. Paket İçeriği
- **`town-atmospheres.js`**: 4 atmosferli panoramik Yaşayan Kasaba SVG motoru (`renderLivingTownMapSvg`, `resolveTownAtmosphere`, `TOWN_ATMOSPHERES_4`, `TOWN_VIEWBOX`, `window.BDS_TOWN_PACK02`).
- **`town-landmarks.js`**: 6 ana durak (Sihirli Garaj dâhil), mikro-yaşam animasyonları, `renderStandaloneStopSvg` ve 5 `sir.js` gizli sürpriz verisi (`TOWN_STOPS_6`, `TOWN_SECRETS_5`).
- **`svg/town-*.svg` (4 dosya)**: Sabah (`morning`), Öğle (`day`), Gün Batımı (`sunset`) ve Gece (`night`) tam `1600×720` (`20:9`) harita dosyaları.
- **`svg/stop-*.svg` (6 dosya)**: Ana menü kartları, geçiş rozetleri ve odak vurgusu için bağımsız `260×240` durak illüstrasyonları.
- **`manifest.json`**: Tüm `assetSlot`, `aspectRatio`, `ageMode`, `pivot` ve 11 etkileşimli `hotspots` (6 durak + 5 `sir.js` sürprizi) koordinatı.
- **`preview.html`**: Sunucu gerektirmeden tarayıcıda açılabilen 4 atmosfer, 6 durak, 5 gizli sürpriz, Akşam Sakin Modu ve `390px` mobil ekran önizleme galerisi.

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
| Çekirdek Modül | Bağlantı Noktası | Davranış |
| :--- | :--- | :--- |
| `zaman.js` + `sure.js` | `resolveTownAtmosphere({ timePart, sunPhase })` | `morning` → Sabah polenleri, `day` → Öğle bulut/kuşlar, `sunPhase === 'set'` → Gün Batımı fenerleri, `sunPhase === 'done'` → Gece ateşböcekleri |
| Ana Kasaba Ekranı | `[data-town-stop="<stopId>"]` | 6 durak tıklama delegasyonu: `paint_studio → boyama`, `story_treehouse → masal`, `kindness_terrarium → teraryum`, `play_square → oyun`, `art_museum → muze`, `magic_garage → garaj` |
| `sir.js` (Gizli Sürprizler) | `[data-secret-id="<secretId>"]` | 5 dokunulabilir sürpriz: `secret_hollow_bunny`, `secret_pond_frog`, `secret_cloud_rainbow`, `secret_garden_firefly`, `secret_garage_horn` |
| Paket 01 Bobo Uyumu | `atm.boboPose` & `stop.boboPose` | Her atmosfer ve durak doğrudan Paket 01'deki ilgili Bobo pozunu önerir (`idle_wave`, `happy_jump`, `sleepy_yawn`, `sleeping_blanket`) |

---

## 3. Hızlı Kullanım Örneği (Claude Code)
```js
import {
  resolveTownAtmosphere,
  renderLivingTownMapSvg,
  TOWN_STOPS_6,
  TOWN_SECRETS_5,
} from './src/assets-pack/studio-drops/02-yasayan-kasaba-haritasi/town-atmospheres.js';

const atm = resolveTownAtmosphere({
  timePart: zaman.getPart(),       // 'morning' | 'day' | 'evening' | 'night'
  sunPhase: sure.getSunPhase(),    // 'high' | 'set' | 'done'
});

const container = document.getElementById('living-town-map');
container.innerHTML = renderLivingTownMapSvg(atm.id, { animated: true });

container.addEventListener('click', (event) => {
  const stopEl = event.target.closest('[data-town-stop]');
  if (stopEl) {
    const stop = TOWN_STOPS_6.find((s) => s.id === stopEl.dataset.townStop);
    if (stop) router.go(stop.targetScreen);
    return;
  }
  const secretEl = event.target.closest('[data-secret-id]');
  if (secretEl) {
    const secret = TOWN_SECRETS_5.find((s) => s.id === secretEl.dataset.secretId);
    if (secret) sir.trigger(secret.id, secret.reactionTr);
  }
});
```

### Erişilebilirlik & Performans Notu
- Tüm mikro-yaşam animasyonları (baca bulutçukları, sallanan fener, dönen rüzgâr gülü, ateşböcekleri) saf SVG/CSS ile çalışır ve `@media (prefers-reduced-motion: reduce)` kuralına otomatik uyar.
- `3–4` yaş modunda (`yas-uyum.js`), durak tıklama alanlarını büyütmek için `manifest.json` içindeki `xPercent` / `yPercent` koordinatlarına `min 64×64px` görünmez dokunma katmanı yerleştirilebilir.
