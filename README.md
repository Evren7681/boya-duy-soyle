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
| `tools/` | `build.mjs` yayın paketi (`dist/`), `ses-listesi.mjs` + `ses-uret.mjs` gerçek sesler, `magaza-gorselleri.mjs` ekran görüntüleri |
| `server/` | Hesap ve bulut yedekleme sunucusu (Cloudflare Workers + D1). İsteğe bağlı: `config.js` boşken uygulama hesapsız çalışır |
| `android/` | Google Play için Android projesi (Capacitor) |

## Komutlar

```bash
npm install          # ilk seferde
npm run test:hizli   # ~1 dk, sık kullanılan hızlı grup
npm run test:paralel # tam takım, 4 iş paralel (~7 dk)
npm test             # tüm ekranlar, 4 ekran boyutu, 276 resim, çevrimdışı açılış
npm run build        # dist/ klasörünü üretir (web ve mağaza sürümü buradan çıkar)
npm run test:dist    # dist/ paketini test eder
npm run cap:sync     # dist/ klasörünü Android projesine kopyalar
npm run test:server  # hesap sunucusunu yerelde çalıştırıp uygulamayla birlikte dener
npm run magaza:gorsel # mağaza ekran görüntülerini (shots/) uygulamanın güncel hâlinden yeniden üretir
```

Her yayında `index.html` içindeki `bds-build` sürümünü artırın; telefona yüklü uygulama "Yeni sürüm hazır" uyarısını buna göre gösterir.

## Web'de yayın (Cloudflare Pages)

`npm run build` → `dist/` klasörünün içeriğini Cloudflare Pages'e yükleyin. `_headers` dosyası önbellek ve güvenlik başlıklarını ayarlar.

## Gerçek sesler

Kayıt olmayan her cümle telefonun kendi sesiyle okunur. Daha doğal bir ses için cümleler bir yapay zekâ ses servisiyle bir kez seslendirilip uygulamaya konur.

```bash
node tools/ses-listesi.mjs             # seslendirilecek cümleler → audio/ses-listesi.json
node tools/ses-uret.mjs --deneme       # kaç karakter, hangi serviste tahmini kaç dolar
SES_SAGLAYICI=openai OPENAI_API_KEY=... node tools/ses-uret.mjs --sinir 20   # önce 20 cümleyle sesi dinleyin
SES_SAGLAYICI=openai OPENAI_API_KEY=... node tools/ses-uret.mjs              # hepsi
```

- Desteklenen servisler: `openai`, `elevenlabs`, `azure`, `google`. Ses seçimi `SES_EN` ve `SES_TR` ile yapılır; ayrıntılar `tools/ses-uret.mjs` dosyasının başında.
- Bugünkü içerik yaklaşık 46 bin karakter. ElevenLabs dışındaki servislerde bu birkaç dolar eder.
- İş yarıda kalırsa komutu tekrar çalıştırın; parası ödenmiş sesler yeniden istenmez.
- Gerçek kullanımda kaydı olmayan cümleler ebeveyn panelindeki "Eksik cümleleri indir" düğmesiyle indirilir. `node tools/ses-listesi.mjs eksik-sesler.json` listeye ekler; ardından `ses-uret` yalnızca yenileri üretir.
- Sonra `bds-build` sürümünü artırıp `npm run build` çalıştırın.

## Hesap sunucusu (isteğe bağlı)

Uygulama hesap olmadan tam çalışır; ilerleme telefonda kalır. Ebeveynlerin ilerlemeyi birden çok cihazda görmesi için hesap sunucusu `server/` klasöründedir.
Sunucuya yalnızca ebeveynin adı, e-postası, telefonu, şifrenin özeti ve profil ilerlemesi gider. Çocuğun ses kayıtları, çizimleri ve fotoğrafları gitmez.

1. Cloudflare hesabıyla giriş: `npx wrangler login`
2. Veritabanı: `npx wrangler d1 create boya-duy-soyle`. Verilen `database_id` değerini `server/wrangler.toml` dosyasına yazın.
3. Tablolar: `cd server && npx wrangler d1 execute boya-duy-soyle --remote --file=schema.sql`
4. `server/wrangler.toml` içinde `ALLOWED_ORIGINS` değerine sitenin adresini yazın.
5. Şifre sıfırlama e-postası için [Resend](https://resend.com) anahtarı: `npx wrangler secret put RESEND_API_KEY`. Alan adınızı Resend'de doğrulayıp `MAIL_FROM` değerini ona göre değiştirin.
6. Yayın: `cd server && npx wrangler deploy`. Çıkan adresi (ör. `https://boya-duy-soyle-api.<hesap>.workers.dev`) kök dizindeki `config.js` içine `window.BDS_API='...'` olarak yazın.
   Uygulamada "Kayıt ol" ve "Giriş yap" düğmeleri o zaman görünür.

Güvenlik:
- Şifreler PBKDF2 (100.000 tur) ile saklanır.
- Oturum jetonlarının yalnızca SHA-256 özeti tutulur; jetonlar 60 gün geçerlidir.
- Giriş, kayıt ve sıfırlama denemelerine sınır vardır.
- Şifre sıfırlanınca bütün cihazlardaki oturumlar kapanır.
- Hesap silindiğinde bütün veriler silinir.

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
