# Paket 3 — Entegrasyon Sözleşmesi (`INTEGRATION_CONTRACT.md`)

**Klasör:** `src/assets-pack/paket-3-etkilesimli-masallar/`  
**Kapsam:** 6 Resimli Kitap Masal Sahnesi (`story-scenes.js`), 20 Oynanabilir Etkileşimli Masal (`playable-tales-20.js`), Saf Masal Motoru (`story-engine.js`) ve Seslendirme Manifestosu (`voiceover-manifest.js`).

> **Altın Kural:** Mevcut çekirdek dosyaların (`sure.js`, `zaman.js`, `agac.js`, `yas-uyum.js`, `app.js`) çalışan iç mantığına zarar verilmez; Paket 3, Paket 1'deki **Masal Ağaç Evi** (`#landmark-treehouse`) ve Paket 2'deki **Magic Loop** (`paintedCreations`) üzerine ince bir adaptörle bağlanır.

---

## 1. Dosya Envanteri ve Dışa Aktarımlar

| Dosya | Export / Global | Amaç |
|---|---|---|
| `story-scenes.js` | `STORY_SCENES` (6 sahne), `getStoryScene()`, `renderStorySceneSvg()` (`window.BDS_STORY_SCENES`) | `viewBox="0 0 800 450"` resimli kitap sahneleri; her sahnede `<g data-story-hero-slot>` ve `<g data-story-bobo-slot>` bulunur |
| `playable-tales-20.js` | `TALE_CATEGORIES` (4 kategori), `PLAYABLE_TALES_20` (15 gündüz + 5 uyku masalı), `getTaleById()` (`window.BDS_PLAYABLE_TALES`) | Her biri 3 sayfa, 3 tıklanabilir sıcak nokta (hotspot), 2 karar seçeneği, yaşa uyumlu TR/EN metinler, değer yaprağı ve Magic Loop rolü içeren 20 tam masal |
| `story-engine.js` | `getRecommendedTales()`, `getAgeText()`, `getAgeHotspots()`, `resolveStoryHero()`, `createStorySession()`, `tapHotspot()`, `chooseBranch()`, `advancePage()` (`window.BDS_STORY_ENGINE`) | Sıfır bağımlılıklı etkileşimli masal motoru; `sure.js`, `yas-uyum.js`, `agac.js` ve Paket 2 köprüleriyle doğrudan çalışır |
| `voiceover-manifest.js` | `buildVoiceoverManifest()`, `exportVoiceoverCsv()` (`window.BDS_VOICEOVER_MANIFEST`) | İleride yapılacak stüdyo/uygulama seslendirmeleri için 20 masalın tüm `audio_id` ve duygu tonu dökümü |

---

## 2. Mevcut Modüllere ve Paket 1–2'ye Bağlantı Kancaları (Claude Code İçin)

### A. Paket 1 Kasaba Haritası (`#landmark-treehouse`) → Masal Kütüphanesi
- `#landmark-treehouse` (`show('tales')`) açıldığında `getRecommendedTales({ sunPhase, timePart })` çağrılır.
- **Akşam / Oyun Güneşi Azalırken (`sure.js` `phase === 'set'` veya `'done'`, ya da `zaman.js` `evening`):** 5 sakin **Uyku Masalı** (`isBedtime: true`) listenin en üstünde, yumuşak gece vurgusuyla önerilir.

### B. Paket 2 Magic Loop (`paintedCreations`) → Masal Kahramanı Enjeksiyonu
- Masal oturumu açılırken `createStorySession(taleId, { age: age(), paintedCreations: loadPaintedCreations(pid) })` çağrılır.
- Sahne `renderStorySceneSvg(tale.sceneId, { creation: session.heroCreation, boboSvgDataUrl })` ile çizilir.
- Çocuğun boyadığı uygun eser (`hero` / `vehicle` / `companion`) sahnedeki `<g data-story-hero-slot>` içine yerleşir ve `say(session.heroIntroEn)` (örn. *"Look! Your purple elephant joined the story!"*) çalınır.

### C. Paket 1 Yaşayan Bobo (`bobo-character.js`) → Canlı Masal Tepkileri
- Her sayfada, her sıcak nokta dokunuşunda ve her çocuk kararında `session.boboPose` otomatik güncellenir (`curious_peek`, `thinking`, `gentle_help`, `proud_clap`, `celebrate_dance`, `sleepy_yawn`, `sleeping_blanket`).
- Sahnedeki `<g data-story-bobo-slot>` içine `renderBoboSvg({ pose: session.boboPose, accessory: P.boboAcc })` basılır.

### D. `yas-uyum.js` → Yaşa Göre Otomatik Masal Akışı
- `getAgeText(page, age())`: 3–4 yaşta kısa, ritmik 1 cümle (`age34Tr` / `age34En`); 5–7 yaşta zengin masal cümlesi (`age57Tr` / `age57En`) gösterir.
- `getAgeHotspots(tale, age())`: 3–4 yaşta 2 büyük dokunma noktası, 5–7 yaşta 3 sıcak nokta + 2 seçenekli karar kartı sunar.

### E. `agac.js` → Masal Sonu İyilik Ağacı Yaprak Ödülü
- Son sayfada `advancePage(session)` çağrıldığında `session.completed === true` olur ve `session.kindnessLeaf` döner:
```js
if (nextSession.completed && nextSession.kindnessLeaf) {
  // agac.js yaprak ekleme kancasına bağla:
  if (window.Agac && typeof Agac.addLeaf === 'function') {
    Agac.addLeaf(nextSession.kindnessLeaf.valueId, nextSession.kindnessLeaf.leafColor);
  }
  SFX.ok();
  say(nextSession.kindnessLeaf.messageEn);
}
```
