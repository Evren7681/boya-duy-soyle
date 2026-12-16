# Paket 2 — Entegrasyon Sözleşmesi (`INTEGRATION_CONTRACT.md`)

**Klasör:** `src/assets-pack/paket-2-magic-loop/`  
**Kapsam:** 15 Resimli Kitap Boyama Şablonu (`coloring-templates.js`), 5 Dokusal Fırça/Rulo Motoru (`brush-textures.js`), "Benim Canlı Teraryumum" Sahnesi (`terrarium-scene.svg` + `terrarium-config.js`) ve Magic Loop Köprüsü (`magic-loop-bridge.js`).

> **Altın Kural:** Mevcut çekirdek dosyaların (`canlan.js`, `bobo-bak.js`, `agac.js`, `yas-uyum.js`, `boya-arac.js`) iç kodu silinmez; Paket 2 bu modüllere ve Paket 1 Kasaba Haritası'na saf yardımcı çağrılarla bağlanır.

---

## 1. Dosya Envanteri ve Dışa Aktarımlar

| Dosya | Export / Global | Amaç |
|---|---|---|
| `coloring-templates.js` | `COLORING_TEMPLATES` (15 şablon), `TEMPLATE_CATEGORIES`, `getTemplateById()`, `renderTemplateSvg()` (`window.BDS_COLORING_TEMPLATES`) | `viewBox="0 0 400 400"`, `#3D322C` organik çizgiler, `data-region-id` / `data-label-en` / `data-label-tr` / `data-complexity="basic\|detail"`, `animType`, `pivotX/Y`, `storyRole` |
| `brush-textures.js` | `BRUSH_TEXTURES` (5 doku), `buildBrushDefsSvg()`, `buildBrushFiltersSvg()`, `resolveRegionFill()`, `applyTextureToSvgRegion()`, `createCanvasBrushPattern()` (`window.BDS_BRUSH_TEXTURES`) | `crayon`, `watercolor`, `sparkle`, `polka`, `rainbow` için hem SVG `<pattern>` hem HTML5 Canvas pattern desteği |
| `terrarium-scene.svg` | Inline SVG (`viewBox="0 0 800 500"`) | Gökyüzü, Çayır & Patika, Sihirli Gölet bölgeleri + `#terrarium-creatures-layer` + 3 bakım öğesi (`#care-watering-can`, `#care-fruit-basket`, `#care-wind-chime`) |
| `terrarium-config.js` | `TERRARIUM_ZONES`, `TERRARIUM_CARE_ITEMS`, `placeCreationsInTerrarium()` (`window.BDS_TERRARIUM_CONFIG`) | 12 habitat slotu ve 3 bakım öğesi reaksiyon tanımları |
| `magic-loop-bridge.js` | `extractDominantColors()`, `generateNaturalPraise()`, `buildPaintedCreationRecord()`, `savePaintedCreation()`, `loadPaintedCreations()`, `pickStoryCreation()`, `injectCreationIntoStorySvg()` (`window.BDS_MAGIC_LOOP`) | `paintedCreations` deposu, `bobo-bak.js` uyumlu renk analizi, doğal İngilizce övgü kalıpları ve Paket 3 masal enjeksiyonu |

---

## 2. Mevcut Modüllere ve Paket 1'e Bağlantı Kancaları (Claude Code İçin)

### A. `yas-uyum.js` → Yaşa Göre Otomatik Bölge Sadeleştirme
- Boyama ekranı (`#color`) şablonu yüklerken `renderTemplateSvg(templateId, { fills, age: age() })` çağrılır.
- `age <= 4` iken `data-complexity="detail"` alanlar otomatik olarak `mergeInto` ile tanımlı büyük `basic` alanın rengini paylaşır ve dokunma alanları büyür.
- `BRUSH_TEXTURES` içindeki `minAge` kuralıyla 3 yaşta ilk 3 doku (`crayon`, `watercolor`, `sparkle`), 4+ yaşta 5 dokunun tamamı gösterilir.

### B. `boya-arac.js` + `#color` & `#draw` → 5 Dokusal Fırça
- **Vektör Boyama (`#color`):** Bölgeye dokunulduğunda `BDS_BRUSH_TEXTURES.applyTextureToSvgRegion(svgEl, pathEl, curBrush, curHex)` çağır.
- **Serbest Çizim (`#draw`):** Canvas çizim context'inde `ctx.strokeStyle = BDS_BRUSH_TEXTURES.createCanvasBrushPattern(ctx, curBrush, curHex)` kullan.

### C. `bobo-bak.js` → Doğal Çift Dilli Övgü Kalıbı
Boyama tamamlandığında veya **"Bobo Baksın"** tetiklendiğinde:
```js
const record = BDS_MAGIC_LOOP.buildPaintedCreationRecord({
  template,
  fills,
  svgMarkup: currentSvgEl.outerHTML,
  age: age(),
});
BDS_MAGIC_LOOP.savePaintedCreation(pid, record);
// Örn: "A purple and yellow elephant! What a happy elephant!"
say(record.praiseEn);
```

### D. `canlan.js` → Canlı Teraryum & Paket 1 Kasaba Haritası (`İyilik Bahçesi` / `Sanat Müzesi`)
1. **Paket 1 İyilik Bahçesi (`#landmark-garden`)**: Tıklandığında `agac.js` İyilik Ağacı'nın yanında **"Benim Canlı Teraryumum"** sekmesi/paneli açılır.
2. **`terrarium-scene.svg` Yerleşimi:** `placeCreationsInTerrarium(loadPaintedCreations(pid))` çağrılır; her `{ creation, slot }` için `#terrarium-creatures-layer` içine `creation.svgDataUrl` yerleştirilir ve `canlan.js` hareket sınıfı (`hop`, `fly`, `float`, `swim`, `sway`) + `transform-origin: ${creation.pivotX}px ${creation.pivotY}px` uygulanır.
3. **3 Bakım Öğesi Etkileşimi:**
   - `#care-watering-can` → `SFX.mix()` + `#terrarium-bloom-layer` çiçek büyüme animasyonu + `say(item.enMessage)`
   - `#care-fruit-basket` → `SFX.ok()` + sahnedeki canlılara mutlu zıplama tetiği + `say(item.enMessage)`
   - `#care-wind-chime` → melodi tonu + sahnedeki tüm eserlere 2 saniyelik dans animasyonu + `say(item.enMessage)`
4. **Paket 1 Sanat Müzesi (`#landmark-museum`)**: `loadPaintedCreations(pid)` listesindeki eserler doğrudan çerçeveli sergi duvarında (`#album`) gösterilir.

### E. Paket 3 (Etkileşimli Masallar) Hazırlık Köprüsü
Paket 3'teki masal sahnelerinde `<g data-story-hero-slot>` yerleştirilir. Masal açıldığında:
```js
const hero = BDS_MAGIC_LOOP.pickStoryCreation(loadPaintedCreations(pid), { storyRole: 'hero' });
const res = BDS_MAGIC_LOOP.injectCreationIntoStorySvg(sceneSvgEl, hero);
if (res) say(res.enLine); // "Look! Your purple elephant came to help!"
```
