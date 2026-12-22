# Paket 43 — Canlı Boyama Atölyesi & Fırça Stüdyosu UI Seti v2 (Claude Code Sözleşmesi)

## Kapsam (10 Bağımsız UI SVG + ES Modülü)
- **4 Fırça & Araç SVG (`220×220`):** `tool_wax_crayon`, `tool_watercolor_brush`, `tool_magic_sparkle_wand`, `tool_rainbow_stamp`
- **2 Şövale & Sanat Masası Sahnesi (`1280×720`):** `easel_sunny_atelier`, `easel_evening_glow`
- **4 Dokunsal Eylem Madalyonu (`220×220`):** `action_undo_feather`, `action_magic_wand_fill`, `action_gallery_frame`, `action_clear_cloud`

## Entegrasyon Kuralları
1. Boyama ekranında soğuk web butonları yerine `renderPaintToolSvg` ve `renderPaintActionSvg` ile en az `48×48px` dokunma hedefli ahşap/sulu boya stüdyo çubuğu kurun.
2. Akşam Sakin Modu (`sure.js` / saat >= 19:00) aktifken şövale arka planını otomatik olarak `easel_evening_glow` sahnesine geçirin.
3. Her fırça ve bölge dokunuşunda `playPaintTapCue(freq, brushKey)` ile yumuşak pentatonik tını çalın.
4. Mevcut `canlan.js` ve `yas-uyum.js` dosyalarına dokunmadan `src/assets-pack/studio-drops/43-boyama-atolyesi-arayuzu-v2/` dizininden import edin.
