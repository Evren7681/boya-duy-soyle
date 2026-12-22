# Paket 44 — Sinematik Masal Okuyucu, Sesli Kitap & Gece Okuma UI Seti v2 (Claude Code Sözleşmesi)

## Kapsam (10 Bağımsız UI SVG + ES Modülü)
- **2 Açık Masal Kitabı Sahnesi (`1280×720`):** `spread_day_storybook`, `spread_night_lullaby_book`
- **6 Dokunsal Okuyucu Kontrolü (`220×220`):** `ctrl_audio_play_orb`, `ctrl_narrator_voice_wave`, `ctrl_bilingual_globe`, `ctrl_age_font_lens`, `ctrl_bedtime_dimmer_moon`, `ctrl_page_curl_arrow`
- **2 Bölüm & Uyku Tamamlama Rozeti (`400×320`):** `badge_chapter_star`, `badge_goodnight_cloud`

## Entegrasyon Kuralları
1. Masal okuyucu ekranını `renderReaderSpreadSvg` ile gerçek açılmış resimli kitap yaprakları üzerine yerleştirin; sol yaprak sahne illüstrasyonu, sağ yaprak yaşa uygun (`3–4` / `5–7`) metin alanı olarak kullanılır.
2. `ctrl_bilingual_globe` ile tek dokunuşta TR/EN geçişi, `ctrl_bedtime_dimmer_moon` ile akşam kısık amber uyku moduna geçiş sağlayın.
3. Sayfa çevirmelerinde `playPageTurnChime(isNight)` çalın; son sayfada `badge_chapter_star` veya uyku masallarında `badge_goodnight_cloud` gösterin.
