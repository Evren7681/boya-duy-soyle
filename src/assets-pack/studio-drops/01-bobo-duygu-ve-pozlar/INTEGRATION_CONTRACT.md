# Paket 01 — Claude Code Entegrasyon Sözleşmesi (`01-bobo-duygu-ve-pozlar`)

## 1. Paket İçeriği
- **`bobo-library.js`**: 12 Bobo SVG pozunu dinamik olarak üreten ES modülü (`renderBoboPose`, `renderAccessoryStandaloneSvg`, `BOBO_POSES_12`, `BOBO_ANCHORS`, `window.BDS_BOBO_PACK01`).
- **`bobo-accessories.js`**: 5 ankraj slotuna oturan 12 temel aksesuar (`head`, `neck`, `outfit`, `hand`, `pouch`). Paket 04 (Masal Terzisi & Kuaför) aynı `BOBO_ANCHORS` koordinatlarını genişletir.
- **`svg/bobo-*.svg` (12 dosya)** ve **`svg/acc-*.svg` (12 dosya)**: Doğrudan `<img>` veya inline SVG olarak kullanılabilen hazır tekil dosyalar.
- **`manifest.json`**: Tüm varlıkların `assetSlot`, `aspectRatio`, `ageMode`, `pivot`, `anchors` ve `hotspots` verileri.
- **`preview.html`**: Sunucu kurmadan tarayıcıda açılabilen canlı giydirme ve gündüz/akşam/mobil (`390px`) önizleme galerisi.

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
| Çekirdek Modül / Ekran | Önerilen `assetSlot` / Poz | Kullanım Senaryosu |
| :--- | :--- | :--- |
| `zaman.js` (Açılış) | `bobo.idle_wave` | Günlük karşılama ve ana kasaba maskotu |
| `canlan.js` (Keşif) | `bobo.happy_jump`, `bobo.surprised` | Doğru cevap, renk karışımı ve Magic Loop canlanması |
| `sir.js` (Sürpriz) | `bobo.curious_peek` | Gizli kasaba sürprizlerini arama |
| `bobo-bak.js` (Boyama) | `bobo.proud_clap` | Boyama / çizim tamamlandığında takdir |
| `nazik.js` (Şefkatli İpucu) | `bobo.gentle_help` | 2 yanlış deneme sonrası baskısız yönlendirme |
| `agac.js` & `gorev.js` | `bobo.celebrate_dance` | İyilik yaprağı ve günlük görev kutlaması |
| Duygu Pusulası / Nefes | `bobo.breathing_calm` | Nefes Balonu egzersizi (5.2sn nefes halkası) |
| `sure.js` & Uyutma Ritüeli | `bobo.sleepy_yawn`, `bobo.pajama_ready`, `bobo.sleeping_blanket` | `phase === 'set'` esneme, `phase === 'done'` ağlatmayan kapanış |

---

## 3. Hızlı Kullanım Örneği (5 Ankraj Slotu)
```js
import { renderBoboPose } from './src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar/bobo-library.js';

const svgMarkup = renderBoboPose('idle_wave', {
  slots: {
    head: 'artist_beret',
    neck: 'sage_scarf',
    outfit: 'painter_apron',
    hand: 'wooden_paintbrush',
    pouch: 'pouch_star_buddy', // Kanguru kesesinden bakan sürpriz dost!
  },
  animated: true,     // Göz kırpma, kulak kıpırtısı, nefes (prefers-reduced-motion uyumlu)
  nightMode: false,   // Akşam sakin modu için true
});
```

### Magic Loop Kese Entegrasyonu (`data-slot="pouch"`)
Çocuğun boyadığı minik bir nesneyi Bobo'nun kesesine yerleştirmek için SVG içindeki `<g data-slot="pouch" data-anchor="200,276">` düğümüne `48×48` boyutunda `<image href="creation.svgDataUrl" x="-24" y="-32" width="48" height="48"/>` eklemek yeterlidir; kese ağzı çizgisi otomatik olarak görselin önünde kalır.
