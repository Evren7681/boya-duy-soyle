# Paket 4 — Entegrasyon Sözleşmesi (`INTEGRATION_CONTRACT.md`)

**Klasör:** `src/assets-pack/paket-4-duygu-ebeveyn/`  
**Kapsam:** Duygu Pusulası & Regülasyon Motoru (`emotion-regulation-engine.js`), Ağlatmayan "Bobo'yu Uyut" Ekran Kapanışı (`bedtime-ritual-scene.svg` + `bedtime-ritual.js`), 30 Günlük Akşam Sofrası Sohbet Kartları (`dinner-cards-30.js`), Ebeveyn+Çocuk Co-Play Oyunları ve Cihazda Üretilen Haftalık Hatıra Kartı (`coplay-and-keepsake.js`).

> **Altın Kural:** Mevcut çekirdek dosyaların (`sure.js`, `agac.js`, `yas-uyum.js`, `app.js`) çalışan iç mantığına zarar verilmez; Paket 4, süre bitimi kapanışına, duygular köşesine ve Ebeveyn Kapısı arkasına temiz adaptörlerle bağlanır.

---

## 1. Dosya Envanteri ve Dışa Aktarımlar

| Dosya | Export / Global | Amaç |
|---|---|---|
| `emotion-regulation-engine.js` | `EMOTION_COMPASS` (5 duygu), `BREATH_BALLOON_CONFIG`, `SCRIBBLE_RAINBOW_CONFIG`, `createBreathSession()`, `advanceBreathCycle()`, `renderBreathBalloonSvg()`, `sweepCanvasToRainbow()` (`window.BDS_EMOTION_REGULATION`) | Nefes Balonu (4sn al/ver, yaşa göre 2 veya 3 tur) + Öfke Karalama → Sihirli Süpürge Gökkuşağı |
| `bedtime-ritual-scene.svg` | Inline SVG (`viewBox="0 0 800 480"`) | 3 adım ilerledikçe canlanan uyku sahnesi (`#ritual-pajama-layer`, `#ritual-blanket-layer`, `#ritual-lamp-glow`, `#ritual-eyes-asleep`, `#ritual-zzz-layer`) |
| `bedtime-ritual.js` | `BEDTIME_RITUAL_STEPS` (3 adım), `BEDTIME_CLOSING_COPY`, `createBedtimeRitualSession()`, `completeRitualStep()`, `applyRitualToSvg()` (`window.BDS_BEDTIME_RITUAL`) | `sure.js` süresi bittiğinde ağlatmayan 3 adımlı ekran kapanışı durum yöneticisi |
| `dinner-cards-30.js` | `DINNER_CARDS_30` (30 kart), `getTodayDinnerCard()`, `filterDinnerCards()` (`window.BDS_DINNER_CARDS`) | 20 MEB değerine ve günlük İngilizce kalıplara bağlı 30 günlük aile sohbet kartı |
| `coplay-and-keepsake.js` | `COPLAY_GAMES` (3 oyun), `renderWeeklyKeepsakeCanvas()` (`window.BDS_COPLAY_KEEPSAKE`) | Ekran-dışı birlikte oyunlar + Paket 2 `paintedCreations` SVG'lerini gömen %100 cihaz içi PNG Hatıra Kartı üreticisi |

---

## 2. Mevcut Modüllere ve Paket 1–3'e Bağlantı Kancaları (Claude Code İçin)

### A. `sure.js` → Ağlatmayan Ekran Kapanışı ("Bobo’yu Uyut")
- Mevcut `sure.js` akışında `phase === 'done'` (oyun güneşi battı) olduğunda sert kilit ekranı yerine `bedtime-ritual-scene.svg` ve 3 adım kartını göster:
```js
let ritual = BDS_BEDTIME_RITUAL.createBedtimeRitualSession();
BDS_BEDTIME_RITUAL.applyRitualToSvg(ritualSvgEl, ritual);

// Çocuk her adıma dokunduğunda:
ritual = BDS_BEDTIME_RITUAL.completeRitualStep(ritual, stepId);
BDS_BEDTIME_RITUAL.applyRitualToSvg(ritualSvgEl, ritual);
say(ritual.lastMessageEn);
// ritual.isAllAsleep === true olduğunda sakin iyi geceler ekranında kal ve ebeveyn kapısını sun.
```

### B. Duygular Köşesi + `yas-uyum.js` → Nefes Balonu & Öfke Gökkuşağı
- Çocuk `EMOTION_COMPASS` üzerinden bir duygu seçtiğinde:
  - `uzgun`, `korkmus`, `heyecanli` → **Nefes Balonu** açılır (`createBreathSession(age())`: 3–4 yaş = 2 nefes, 5–7 yaş = 3 nefes).
  - `kizgin` → **Öfke Karalama** tuvali açılır; çocuk karaladıktan sonra Sihirli Süpürgeye basınca `sweepCanvasToRainbow(canvasEl)` çalışır ve `say(SCRIBBLE_RAINBOW_CONFIG.afterSweepEn)` okunur.
  - Bobo pozu Paket 1 `renderBoboSvg({ pose: emotion.boboPose, accessory: P.boboAcc })` ile eşzamanlı güncellenir.

### C. Ebeveyn Kapısı Arkası → Akşam Sofrası Kartı, Co-Play ve Haftalık Hatıra Kartı
1. **Günün Sohbet Kartı:** `getTodayDinnerCard()` ile o günün değer sorusu, 1 dakikalık oyunu ve İngilizce kalıbı ebeveyn özetinde öne çıkarılır.
2. **Co-Play Oyunları:** `COPLAY_GAMES` listesi ebeveyn panelinde "Birlikte Oyna" sekmesinde gösterilir.
3. **Haftalık Hatıra Kartı (`PNG` İndirme):**
```js
const pngUrl = await BDS_COPLAY_KEEPSAKE.renderWeeklyKeepsakeCanvas({
  childName: P.name || 'Minik Sanatçı',
  creations: BDS_MAGIC_LOOP.loadPaintedCreations(pid),
  dinnerCard: BDS_DINNER_CARDS.getTodayDinnerCard(),
  completedTalesCount: completedTales.length,
  leavesCount: treeLeaves.length,
});
```
Hiçbir veri sunucuya gönderilmez; kart tamamen çocuğun cihazında üretilir ve ebeveyn isterse kaydedip paylaşabilir.
