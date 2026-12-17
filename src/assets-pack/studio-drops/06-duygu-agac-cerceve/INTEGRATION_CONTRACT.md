# Paket 06 — Claude Code Entegrasyon Sözleşmesi (`06-duygu-agac-cerceve`)

## 1. Paket İçeriği
- **`kindness-and-breath.js`**: 4 evreli Canlı Büyüyen İyilik Ağacı (`renderKindnessTreeSvg`, `TREE_ORNAMENTS_5`, `renderStandaloneOrnamentSvg`) ve 5.2sn nefes ritmli Nefes Balonu Sahnesi (`renderBreathBalloonSvg`).
- **`keepsake-frames.js`**: `1080×720` Ebeveyn Kartpostalı (`renderParentPostcardFrameSvg`) ve `1080×1080` Haftalık 4 Eserlik Hatıra Kartı (`renderWeeklyKeepsakeFrameSvg`, `window.BDS_CALM_PACK06`).
- **`svg/*.svg` (10 dosya)**: 5 ağaç öğesi (`leaf`, `flower`, `fruit`, `bird`, `calm_drop`), 2 ağaç sahnesi (`sapling`, `radiant`), Nefes Balonu sahnesi ve 2 hatıra çerçevesi.
- **`manifest.json`** + **`preview.html`**: Slot koordinatları ve sunucusuz önizleme galerisi.

---

## 2. Çekirdek Modül Bağlantı Kancaları (Claude Code İçin)
| Çekirdek Modül | Kullanılacak Fonksiyon / Dosya | Bağlantı Detayı |
| :--- | :--- | :--- |
| `agac.js` (İyilik Ağacı) | `renderKindnessTreeSvg({ stage, leaves, flowers, fruits, birds, calmDrops })` | Çocuğun her iyilik/paylaşım/nefes görevinde ilgili sayacı artırıp ağacı 1→4 evresine büyüt |
| Duygu Pusulası / Nefes | `renderBreathBalloonSvg({ phase, animated: true })` | 5.2sn nefes halkasıyla uyumlu (`inhale` / `hold` / `exhale`); Bobo `bobo.breathing_calm` pozu `data-slot="bobo-basket-slot"` üzerine oturur |
| Ebeveyn Paylaşımı | `svg/frame-parent-postcard.svg` (`data-slot="child-artwork-slot"`) | Çocuğun boyadığı eseri `120,86,840,460` dikdörtgenine çizip yerel PNG olarak dışa aktar |
| Haftalık Hatıra Kartı | `svg/frame-weekly-keepsake.svg` (`weekly-slot-1..4`) | Haftanın 4 eserini 2×2 galeriye yerleştirip ebeveyn paylaşım kartı üret |
