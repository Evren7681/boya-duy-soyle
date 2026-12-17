# Paket 10 — Duygu Hava Durumu, Akşam Sofrası Kart Çerçeveleri & 16 UI İkonu · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/10-duygu-sofra-ve-ikonografi/` klasörü, duygusal regülasyon ekranlarını, 30 günlük aile sofrası kartlarını ve uygulamadaki tüm gezinme ikonlarını tek çizer elinden çıkmış **ART_BIBLE.md** diline kavuşturur.
- **6 adet Duygu Hava Durumu Madalyonu (`320×320`):** `mutlu`, `uzgun`, `kizgin`, `korkmus`, `heyecanli`, `sakin` — `emotion-regulation-engine.js` `EMOTION_COMPASS` kimlikleriyle birebir eşleşir.
- **5 adet Akşam Sofrası Kart Çerçevesi (`600×380`):** `iyilik`, `doga`, `merak`, `cesaret`, `hayal` — ortada metin için ferah `data-slot="dinner-text-safe"` alanı bulunur ve `resolveDinnerThemeByValueId(card.valueId)` 30 kartın tamamını otomatik eşler.
- **16 adet Resimli Kitap UI İkonu (`96×96`):** `paint`, `terrarium`, `story`, `garage`, `tailor`, `town`, `emotion`, `tree`, `dice`, `sticker`, `night`, `sound`, `back`, `parent`, `camera`, `sparkle`.

## 2. Claude Code Bağlama Kuralları
1. **Duygu Pusulası Ekranı:** `EMOTION_COMPASS` kartlarındaki düz emoji/renk noktalarını `renderEmotionWeatherSvg(emotion.id)` (veya `svg/emotion-*.svg`) ile değiştir.
2. **Akşam Sofrası 30 Kart:** `DINNER_CARDS_30` kartlarını gösterirken `const theme = resolveDinnerThemeByValueId(card.valueId)` çağır ve `svg/dinner-frame-${theme.id}.svg` çerçevesini kart arka planı olarak yerleştir; metinleri `dinner-text-safe` alanına hizala.
3. **Navigasyon & Alt Çubuk İkonları:** Tüm uygulama menüsü, geri tuşu, gece modu, ses, renk zarı ve ebeveyn kapısı butonlarındaki emoji/sistem ikonlarını `storybook-ui-icons.js` (`renderStorybookIconSvg`) ile değiştir (minimum `48dp` tıklama alanı).
