# Boya · Duy · Söyle

3–7 yaş için boyarken, çizerken ve oynarken İngilizce. Reklam yok, takip yok; çocuk verisi cihazda kalır.

## Klasörler

| Yol | Ne |
|---|---|
| `index.html`, `app.js`, `styles.css` | Uygulama |
| `data.js` … `data4.js` | İçerik: resimler, masallar, şarkılar, değerler, okunuşlar |
| `audio/` | Kayıtlı sesler. `audio/index.json` hangi cümlenin hangi kayıtta (ya da ses paketinin hangi parçasında) olduğunu listeler; listede olmayan her cümle telefonun sesiyle okunur |
| `fonts/` | Fredoka yazı tipi (SIL OFL 1.1), uygulamanın içinde |
| `sw.js` | Çevrimdışı çalışma ve otomatik güncelleme |
| `tests/` | Otomatik testler |
| `tools/build.mjs` | Yayın paketi (`dist/`) |
| `android/` | Google Play için Android projesi (Capacitor) |

## Komutlar

```bash
npm install          # ilk seferde
npm test             # tüm ekranlar, 4 ekran boyutu, 276 resim, çevrimdışı açılış
npm run build        # dist/ klasörünü üretir (web ve mağaza sürümü buradan çıkar)
npm run test:dist    # dist/ paketini test eder
npm run cap:sync     # dist/ klasörünü Android projesine kopyalar
```

Her yayında `index.html` içindeki `bds-build` sürümünü artırın; telefona yüklü uygulama "Yeni sürüm hazır" uyarısını buna göre gösterir.

## Web'de yayın (Cloudflare Pages)

`npm run build` → `dist/` klasörünün içeriğini Cloudflare Pages'e yükleyin. `_headers` dosyası önbellek ve güvenlik başlıklarını ayarlar.

## Google Play

1. Bilgisayara [Android Studio](https://developer.android.com/studio) kurun.
2. `npm install && npm run cap:sync`, sonra `npx cap open android`.
3. Android Studio'da **Build → Generate Signed App Bundle** ile bir imza anahtarı (keystore) oluşturun ve `.aab` dosyasını alın. Anahtarı ve şifresini güvenli yerde saklayın; kaybolursa uygulama güncellenemez.
4. Play Console'da uygulamayı **"Aileler" politikasına** göre beyan edin: hedef yaş 3–5 ve 6–8, reklam yok, veri toplama yok.

Uygulama kimliği şimdilik `com.boyaduysoyle.app` (`capacitor.config.json`). Alan adını aldığınızda, ilk yüklemeden **önce** kendi alan adınıza göre değiştirin (ör. `com.alanadiniz.boyaduysoyle`); yayından sonra değiştirilemez.

## App Store

iOS projesi bir Mac gerektirir: Mac'te `npm install && npm run build && npx cap add ios && npx cap open ios`, Xcode'da Apple Developer hesabıyla imzalayıp gönderin. **Çocuklar (Kids)** kategorisi için: ebeveyn kapısı (var), uygulama dışı bağlantı ve satın alma yalnızca kapının arkasında (var), üçüncü taraf analiz/reklam yok (var).

## Mağaza sürümünde bilinmesi gerekenler

- **Konuşan ses:** Android'in uygulama içi tarayıcısında telefonun okuma sesi yoktur. Uygulama bunun için `@capacitor-community/text-to-speech` eklentisini kullanır (kurulu). En iyi sonuç kayıtlı seslerle alınır (bkz. `audio/`).
- **"Konuş bakalım" oyunu:** Uygulama içi tarayıcıda konuşma tanıma yok; oyun otomatik olarak "çocuk söyler, ebeveyn onaylar" moduna geçer.
- **Kağıda yazdırma:** Android uygulamasında yazdırma düğmesi çalışmaz; ileride bir yazdırma eklentisiyle çözülmeli.

## Yayından önce yapılacaklar

- [ ] Ses: kayıtlı ya da yapay zekâ sesleri (`audio/`)
- [ ] Gizlilik metni: veri sorumlusu ve iletişim adresi, hukukçu kontrolü (`index.html` içinde `id="legal"`)
- [ ] Alan adı ve uygulama kimliği
- [ ] Google Play ve Apple geliştirici hesapları
- [ ] Hesap/sunucu (ödeme, çoklu cihaz): hazır olunca `app.js` içinde `ACCOUNTS=true`
