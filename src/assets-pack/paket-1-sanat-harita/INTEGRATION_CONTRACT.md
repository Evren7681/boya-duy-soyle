# Paket 1 — Entegrasyon Sözleşmesi (`INTEGRATION_CONTRACT.md`)

**Klasör:** `src/assets-pack/paket-1-sanat-harita/`  
**Kapsam:** Resimli Kitap Tasarım Sistemi (`theme-tokens.js`), Yaşayan Bobo SVG Kütüphanesi (`bobo-character.js`), Bobo'nun Yaşayan Kasabası (`town-map.svg` + `town-map-config.js`) ve Magic Loop ortak veri şeması (`paintedCreations`).

> **Altın Kural:** Mevcut çekirdek dosyaların (`zaman.js`, `sure.js`, `agac.js`, `canlan.js`, `sir.js`, `yas-uyum.js`, `app.js`) iç mantığı silinmez; Paket 1 bu modüllere yalnızca ince köprü (adapter) kancalarıyla bağlanır.

---

## 1. Dosya Envanteri ve Dışa Aktarımlar (Exports)

| Dosya | Export / Global | Amaç |
|---|---|---|
| `theme-tokens.js` | `STORYBOOK_PALETTE`, `ATMOSPHERES`, `BRUSH_PATTERNS`, `resolveAtmosphere()`, `applyAtmosphereVars()`, `buildBrushDefsMarkup()`, `PAINTED_CREATION_SCHEMA`, `createPaintedCreation()`, `validatePaintedCreation()` (`window.BDS_THEME_TOKENS`) | 4 atmosfer paleti, 5 organik SVG fırça deseni ve Magic Loop `paintedCreations` şeması |
| `bobo-character.js` | `BOBO_POSES` (10 poz), `BOBO_ACCESSORIES` (8 aksesuar + `none`), `renderBoboSvg({ pose, accessory, uid, className })` (`window.BDS_BOBO_CHARACTER`) | Tek `viewBox="0 0 320 320"` oranında organik SVG Bobo ve `<g id="bobo-accessory-slot">` giydirme sistemi |
| `town-map.svg` | Statik/inline SVG (`viewBox="0 0 1600 720"`) | Yatay kaydırılabilir 5 duraklı + 6 gizli sürprizli + `#garden-creatures-layer` katmanlı kasaba panoraması |
| `town-map-config.js` | `TOWN_LANDMARKS` (5 durak), `TOWN_SECRET_SPOTS` (6 sürpriz), `GARDEN_CREATURE_SLOTS` (8 slot), `TOWN_AGE_RULES`, `assignCreaturesToSlots()` (`window.BDS_TOWN_MAP_CONFIG`) | Harita tıklama koordinatları, mevcut ekran eşlemeleri ve bahçe gezinme slotları |

---

## 2. Magic Loop Ortak Veri Birliği (`paintedCreations`)

Tüm paketler boyunca (Paket 1 Harita, Paket 2 Masallar, Paket 3 Boyama, Paket 4 Hatıra Kartı) çocuğun boyadığı eserler şu standart şemayla `localStorage` (`bds_paintedCreations_v1_${profileId}`) altında tutulur:

```json
{
  "id": "pc_elephant_1765800000000",
  "wordEn": "elephant",
  "wordTr": "fil",
  "dominantColors": ["purple", "pink"],
  "svgDataUrl": "data:image/svg+xml;charset=utf-8,...",
  "createdAt": 1765800000000,
  "motion": "hop"
}
```

---

## 3. Mevcut Modüllere Bağlantı Kancaları (Claude Code İçin)

### A. `zaman.js` + `sure.js` → Canlı Kasaba Atmosferi
`applyCalm()` veya `show('town')` çalıştığında şu köprüyü çağır:
```js
const timePart = window.Zaman ? Zaman.part() : 'day';
const sunPhase = window.Sure ? Sure.phase(day().sec, P.limit * 60) : 'high';
const atm = BDS_THEME_TOKENS.resolveAtmosphere({ timePart, sunPhase });
BDS_THEME_TOKENS.applyAtmosphereVars(townSvgEl, atm.id);

// SVG iç katman opaklıklarını ve güneş konumunu güncelle:
townSvgEl.querySelector('#layer-moon-stars').setAttribute('opacity', atm.moonOpacity);
townSvgEl.querySelector('#layer-fireflies').setAttribute('opacity', atm.firefliesOpacity);
townSvgEl.querySelector('#layer-lantern-glow').setAttribute('opacity', atm.lanternGlowOpacity);
townSvgEl.querySelector('#layer-sun').setAttribute('opacity', atm.sunPos.opacity);
townSvgEl.querySelector('#town-sun-disc').setAttribute('cx', atm.sunPos.cx);
townSvgEl.querySelector('#town-sun-disc').setAttribute('cy', atm.sunPos.cy);
townSvgEl.querySelector('#town-sun-halo').setAttribute('cx', atm.sunPos.cx);
townSvgEl.querySelector('#town-sun-halo').setAttribute('cy', atm.sunPos.cy);
```

### B. `app.js` Ekran Yönlendirme (`TOWN_LANDMARKS`)
`town-map.svg` inline bağlandıktan sonra her `[data-landmark]` grubuna tıklama dinleyicisi ekle:
- `atelier` → `show('atelier')`
- `treehouse` → `show('tales')`
- `garden` → `show('values')`
- `playground` → `show('games')`
- `museum` → `show('album')`

### C. `sir.js` Gizli Sürprizler (`TOWN_SECRET_SPOTS`)
Haritadaki 6 `[data-secret]` grubu (`secret-cloud`, `secret-mailbox`, `secret-hollow`, `secret-bush`, `secret-bridge`, `secret-easel`) tıklandığında:
1. `SFX.ok()` çal ve `say(spot.enReveal)` seslendir.
2. `sir.js` içindeki rastgele sürpriz görselini kısa bir zıplama animasyonuyla o koordinatta göster.

### D. `canlan.js` + `agac.js` → Bahçede Gezinen Boyalı Canlılar
`#garden-creatures-layer` içine `assignCreaturesToSlots(paintedCreations)` ile dönen her `{ creation, slot }` için `<image href="${creation.svgDataUrl}" x="${slot.x - 42}" y="${slot.y - 42}" width="84" height="84" />` yerleştir ve `canlan.js` hareket sınıfını (`hop` / `fly` / `swim`) uygula. Dokunulduğunda:
`say(\`Look! Your \${creation.dominantColors[0] || ''} \${creation.wordEn}!\`)`

### E. `yas-uyum.js` Yaş Uyumluluğu
- `age() <= 4` (`TOWN_AGE_RULES.mini`): Yapıların üstündeki metin tabelalarını gizle, tek dokunuşta Bobo sesli rehberlik etsin, harita başlangıç kaydırmasını `atelier` üzerine ortala.
- `age() >= 5` (`TOWN_AGE_RULES.big`): Kısa çift dilli tabelalar (`Boya Atölyesi · Paint Atelier`) göster.

### F. `bobo-life.js` + `nazik.js` → 10 Pozlu Bobo ve Aksesuarlar
- `nazik.js` 2. yanlışta `renderBoboSvg({ pose: 'gentle_help', accessory: P.boboAcc })` çağırır.
- `bobo-bak.js` resim yorumlarken `pose: 'proud_clap'`, `sure.js` `phase === 'set'` iken `pose: 'sleepy_yawn'`, `phase === 'done'` iken `pose: 'sleeping_blanket'` kullanır.
- Çocuğun seçtiği aksesuar `P.boboAcc` alanında saklanır ve tüm ekranlarda `<g id="bobo-accessory-slot">` üzerinden tutarlı görünür.
