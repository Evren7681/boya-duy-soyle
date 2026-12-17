# Paket 14 — Canlı Karakter Hareket & Duygu Animasyon Motoru · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/14-canli-karakter-hareket-motoru/` klasörü, Bobo ve 3 dostunu (Pipo, Lulu, Toto) sabit illüstrasyon olmaktan çıkarıp çizgi film tadında canlandıran ortak CSS + JS animasyon motorunu içerir.
- **Ortak Animasyon Kiti (`character-motion-kit.js`):** `MOTION_KEYFRAMES_CSS` ve `applyMotionPreset(el, presetId)` ile 8 hareket (`idle_alive`, `joy_bounce`, `clap_dance`, `giggle_wiggle`, `curious_lean`, `tool_action`, `warm_hug`, `sleepy_yawn`).
- **4 Gıdıklama & Dokunma Bölgesi (`TICKLE_REACTIONS_4`):** `data-tap-zone="belly|ears|head|tool"` üzerine dokunulunca kıkırdama, kulak oynatma, zıplama veya alet sallama tepkisi + konuşma balonu.
- **11 Kendi İçinde Hareketli SVG (`400×400`):** 8 Bobo hareketi (`motion-bobo-*.svg`) + 3 canlı yan karakter (`motion-friend-pipo.svg`, `motion-friend-lulu.svg`, `motion-friend-toto.svg`).

## 2. Claude Code Bağlama Kuralları
1. **Global Stil Ekleme:** Uygulama açılışında `MOTION_KEYFRAMES_CSS` stilini `<style>` etiketi olarak DOM'a enjekte et (`prefers-reduced-motion` desteği yerleşiktir).
2. **Tüm Ekranlarda Canlılık:** Kasaba, Masal, Terzi ve Meslek ekranlarında `data-rigged="true"` taşıyan karakter kapsayıcılarına varsayılan `bds-motion-root bds-m-idle_alive` sınıfını ver; etkileşim anında `applyMotionPreset(el, 'joy_bounce' | 'clap_dance' | 'giggle_wiggle')` çağır.
3. **Gıdıklama Etkileşimi:** Karakter üzerindeki `data-tap-zone` tıklamalarını dinleyip `TICKLE_REACTIONS_4` içindeki hareket ve kahkaha metnini 1.6sn boyunca oynat.
