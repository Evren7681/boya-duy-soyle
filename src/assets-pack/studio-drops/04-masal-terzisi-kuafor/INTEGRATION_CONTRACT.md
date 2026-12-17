# Paket 04 — Claude Code Entegrasyon Sözleşmesi (`04-masal-terzisi-kuafor`)

## 1. Paket İçeriği
- **`tailor-fabrics-and-hair.js`**: 4 canlı kumaş dokusu (`solid`, `sparkle`, `polka`, `rainbow`), 8 Calm Tech boya rengi (`TAILOR_DYE_PALETTE`) ve 6 boyanabilir saç/taç/duvak/şapka öğesi (`data-dye-region` tutam bölgeli).
- **`tailor-costumes-library.js`**: 18 Terzi & Kuaför öğesini (`TAILOR_ITEMS_18`) üreten ES modülü (`renderTailorItemSvg`, `renderTailorLayerFragment`, `window.BDS_TAILOR_PACK04`).
- **`svg/tailor-*.svg` (18 dosya)**: Paket 01 Bobo (`viewBox="0 0 400 400"`) ile birebir hizalanmış 18 bağımsız giydirme katmanı.
- **`manifest.json`**: Tüm `assetSlot`, `slot`, `anchor`, `pivot`, `textures` ve çift dilli `hotspots` verileri.
- **`preview.html`**: Sunucusuz canlı Terzi & Kuaför giydirme provası (katman üst üste giydirme, akşam modu ve `390px` mobil ekran önizlemesi).

---

## 2. Bobo 5-Slot + Ayakkabı Katman Sırası (`z-index` / SVG Sırası)
Tüm öğeler `viewBox="0 0 400 400"` içinde Bobo'nun ortak ankraj noktalarına oturur; üst üste dizilim sırası şu şekilde olmalıdır:
1. **`neck`** (`200,210`): Pelerin (`neck_velvet_cape`) arka katman olarak Bobo gövdesinin arkasına veya yaka olarak önüne oturur.
2. **Bobo Temel Gövde** (Paket 01 `01-bobo-duygu-ve-pozlar/bobo-library.js`).
3. **`shoes`** (`200,342`): Masal ayakkabısı veya macera botu.
4. **`outfit`** (`200,255`): Balo elbisesi, tül elbise, kahraman tuniği veya terzi tulumu.
5. **`pouch`** (`200,276`): Kanguru kesesi eşlikçisi (`pouch_mini_dragon`, `pouch_flower_bouquet`) — kese ağzı çizgisi önünde kalır.
6. **`head`** (`200,118`): Boyanabilir saç tutamları (`hair_*`) veya taç/duvak/şapka.
7. **`hand`** (`136,246`): Yıldızlı asa veya sihirli kuaför tarağı.

---

## 3. Hızlı Kullanım Örneği (Canlı Boyama + Kumaş Dokusu)
```js
import {
  renderTailorPatternDefs,
  renderTailorLayerFragment,
} from './src/assets-pack/studio-drops/04-masal-terzisi-kuafor/tailor-costumes-library.js';

// 1. Bobo SVG <defs> içine canlı kumaş dokularını ekle
const defsMarkup = renderTailorPatternDefs('dressup', '#B8A1D9');

// 2. Seçilen kostümü sim/puantiye/gökkuşağı dokusuyla üret
const gownLayer = renderTailorLayerFragment('outfit_sparkle_gown', {
  color: '#B8A1D9',
  accent: '#F2CC8F',
  texture: 'sparkle', // 'solid' | 'sparkle' | 'polka' | 'rainbow'
  u: 'dressup',
});

// 3. Boyanabilir saç tutamlarına ayrı ayrı renk uygula
const hairLayer = renderTailorLayerFragment('hair_wavy_strands', {
  strandColors: {
    strand_left: '#E07A5F',
    strand_top: '#F2CC8F',
    strand_right: '#6BA3BE',
  },
  u: 'dressup',
});
```
