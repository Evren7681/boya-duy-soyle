# Paket 40 — Sinematik Giriş (Splash) & Karşılama Sahnesi UI Kiti v2

- **Modül:** `splash-storybook-hero.js` (`window.BDS_SPLASH_V2_PACK40`)
- **Toplam Varlık:** 10 SVG (4 zaman dilimli 16:9 giriş sahnesi + Boya·Duy·Söyle masal amblemi + el sallayan Bobo + dostlar kemeri + kurdele CTA + yükleme balonu + ses rozeti)
- **Ses Motoru:** `playWelcomeArpeggio()`
- **Dışa Aktarılanlar:** `SPLASH_BACKDROPS_4`, `SPLASH_BRAND_ELEMENTS_6`, `renderSplashBackdropSvg(id)`, `renderSplashBrandElementSvg(id)`
- **Entegrasyon Notu:** Uygulama ilk açıldığında saat dilimine göre 4 giriş sahnesinden birini (`morning|day|sunset|night`) otomatik seçin; üstte `brand_wordmark_emblem`, merkezde el sallayan Bobo ve altta yüksek dokunma alanlı (`>= 56px`) "Maceraya Başla" butonu yerleştirin.
