# Paket 12 — İlk Açılış (Onboarding), Yaş Seçimi & Mağaza Vitrin Seti · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/12-acilis-yas-secimi-ve-vitrin/` klasörü, uygulamayı Android (Capacitor) ve tablet ilk açılışına hazır hâle getiren mağaza ikonu, karşılama sahnesi, yaş seçimi illüstrasyonları ve ebeveyn kapısı çerçevesini içerir.
- **Uygulama İkonu (`1024×1024`):** `svg/app-icon-1024.svg` — Android Adaptive Icon dairesel/squircle kırpmalarına dayanıklı güvenli kenar boşluklu Bobo ikonu.
- **Açılış (Splash) Sahnesi (`1080×1920`):** `svg/splash-welcome-scene.svg` — üstte `data-slot="logo-safe-top"`, ortada Paket 01 animasyonlu Bobo için `data-slot="bobo-welcome-slot"`, altta `data-slot="cta-safe-bottom"`.
- **2 Yaş Profili Seçim Kartı (`480×360`):** `svg/age-card-3-4.svg` (3–4 Yaş Minik Kâşifler) ve `svg/age-card-5-7.svg` (5–7 Yaş Masal Kâşifleri).
- **Ebeveyn Kapısı Çerçevesi (`640×420`):** `svg/parent-gate-frame.svg` — ortada temiz `data-slot="parent-gate-safe"` onay alanı.

## 2. Claude Code Bağlama Kuralları
1. **İlk Açılış & Yaş Seçimi:** Uygulama ilk kez açıldığında `splash-welcome-scene.svg` üzerinde başlık ve “Başla” butonunu güvenli alanlara (`logo-safe-top`, `cta-safe-bottom`) yerleştir; yaş seçimi adımında `age-card-3-4.svg` ve `age-card-5-7.svg` kartlarını `yas-uyum.js` profil seçicisine bağla.
2. **Ebeveyn Kapısı:** Ebeveyn paneli / akşam sofrası kartları / ayarlar öncesindeki doğrulama penceresini `parent-gate-frame.svg` çerçevesi içine oturt.
3. **Android / PWA İkonu:** `svg/app-icon-1024.svg` dosyasını kaynak alarak Android `ic_launcher` / PWA `icon-512.png` ve `icon-192.png` çıktılarını üret.
