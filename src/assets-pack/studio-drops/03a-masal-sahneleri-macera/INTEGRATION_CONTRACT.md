# Paket 03a — Claude Code Entegrasyon Sözleşmesi (`03a-masal-sahneleri-macera`)

## 1. Paket İçeriği
- **`adventure-scenes.js`**: 4 adet `16:9` (`1600×900`) Macera & Değer resimli kitap sahnesini üreten ES modülü (`renderAdventureSceneSvg`, `ADVENTURE_SCENES_4`, `SCENE_VIEWBOX`, `window.BDS_SCENES_03A`).
- **`svg/scene-*.svg` (4 dosya)**: Orman Açıklığı (`forest_clearing`), Gökkuşağı Köprüsü (`rainbow_bridge`), Deniz Feneri Koyu (`lighthouse_cove`) ve Paylaşım Pikniği (`sharing_picnic`).
- **`manifest.json`**: Her sahnenin `assetSlot`, `bobo-slot`, `magic-loop-hero-slot` koordinatları ve 16 adet çift dilli (`TR/EN`) `hotspots` verisi.
- **`preview.html`**: Sunucusuz tarayıcı galerisi (sahne seçici, Bobo & Magic Loop yuva kılavuzu, tıklanabilir Tap-to-Glow hotspot pinleri, akşam modu ve `390px` mobil ekran önizlemesi).

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
| Sahne `assetSlot` | Değer Odağı | Önerilen Bobo Pozu (Paket 01) | Magic Loop Kahraman Yuvası |
| :--- | :--- | :--- | :--- |
| `scene.adventure.forest_clearing` | Cesaret & Keşif | `bobo.curious_peek` | `data-slot="magic-loop-hero-slot"` (`1120,675`) |
| `scene.adventure.rainbow_bridge` | Yardımlaşma | `bobo.gentle_help` | `data-slot="magic-loop-hero-slot"` (`1160,668`) |
| `scene.adventure.lighthouse_cove` | Merak & Sabır | `bobo.happy_jump` | `data-slot="magic-loop-hero-slot"` (`1090,695`) |
| `scene.adventure.sharing_picnic` | Nezaket & Paylaşma | `bobo.proud_clap` | `data-slot="magic-loop-hero-slot"` (`1150,695`) |

---

## 3. Hızlı Kullanım Örneği (Claude Code)
```js
import {
  renderAdventureSceneSvg,
  ADVENTURE_SCENES_4,
} from './src/assets-pack/studio-drops/03a-masal-sahneleri-macera/adventure-scenes.js';

const stage = document.getElementById('story-stage');
stage.innerHTML = renderAdventureSceneSvg('forest_clearing', { animated: true });

// 1. Bobo ve Magic Loop çocuk eserini sahne yataklarına oturt
const sceneMeta = ADVENTURE_SCENES_4.find((s) => s.id === 'forest_clearing');
placeCharacterAtSlot('bobo-layer', sceneMeta.slots.bobo);
placeHeroAtSlot('magic-loop-hero-layer', sceneMeta.slots.hero);

// 2. Tap-to-Glow çift dilli hotspot tıklaması
stage.addEventListener('click', (event) => {
  const hsEl = event.target.closest('[data-hotspot-id]');
  if (!hsEl) return;
  const hotspot = sceneMeta.hotspots.find((h) => h.id === hsEl.dataset.hotspotId);
  if (hotspot) storyEngine.celebrateHotspot(hotspot); // wordTr, wordEn, reactionTr
});
```
