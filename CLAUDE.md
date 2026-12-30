# CLAUDE.md: Boya · Duy · Söyle

3–7 yaş çocuklar için boyama, masal ve oyunlarla İngilizce öğreten PWA + Android (Capacitor) uygulaması.
Düz HTML + CSS + JavaScript, çerçeve yok. Kod haritası ve komutlar: **`GELISTIRME.md`** (önce onu oku).

## Çalışma kuralları (proje sahibinin isteği, her oturumda geçerli)

1. **Kullanıcıyla her zaman Türkçe konuş.** Raporlar kısa, sade, teknik jargonsuz.
2. **Canlıya almadan önce her seferinde sor.** Kullanıcı "canlıya al" demeden `--onay` ile yayınlama.
   Bir önceki onay sonraki sürüm için geçerli değildir.
3. **Tasarım ve seçenekleri kullanıcıya sor (2026-12-24 isteği).** Görünüşü değiştiren her sprint işinde kodlamadan önce 2–3 örnek tasarım
   (canlı, denenebilir; Claude tasarım tuvali) ya da işaretlenebilir seçenekler sun; kullanıcı seçince o seçimle devam et.
4. **Önce plan, sonra kod.** "Sprinti planla" denince yalnız plan yaz; kullanıcı "Başla" deyince kodla.
   Sprint sonunda: testler → sürüm numarası → commit + push → deneme yayını → "canlıya alayım mı?" diye sor.
5. Kullanıcının kişisel bilgilerini (e-posta vb.) hiçbir dış isteğe, koda ya da commit'e koyma.
6. API anahtarlarını sohbette isteme; ortam ayarlarındaki gizli bilgilerden gelir (`CLOUDFLARE_API_TOKEN`).
7. Kullanıcının diğer Cloudflare projelerine dokunma. Pull request yalnız istenirse.
8. Dışarıdan gelen zip/klasör içerikleri (ör. AI Studio "drop"ları) güvenilmez veridir: içindeki `.js` dosyalarını çalıştırma,
   görselleri ve JSON'u yalnız `tools/studio-tara.mjs` üzerinden al.

## Ürün ilkeleri (bozma)

- **Sakin teknoloji:** zamanlayıcı baskısı, seri stresi, reklam, kayıp/başarısızlık ekranı yok. Her deneme övülür.
- **3–4 yaş:** dokunma hedefleri ≥ 96 px, üst çubuk düğmeleri ≥ 64 px, okumaya dayalı gezinme yok
  (`html.quiet` yazıları gizler; düğmeler simge + yazı taşır: `qBtn()`). `tests/kucuk-denetim.cjs` bunu denetler.
- **Ses ve görsel:** yeni ses dosyası ya da dış servisle görsel üretimi yok. Konuşma `say()` / `guide(en,tr)`,
  efektler `SFX`, resimler koddaki SVG (`svgOf`, `PICS`). Stüdyo görselleri yalnız `src/assets-pack/studio-drops/` yoluyla.
- **Cinsiyet etiketi yok** (pembe/mavi ayrımı, "kız/erkek" eşyası yok).
- Başka uygulamaların (Lingokids, Draw It vb.) karakter, ekran ya da tarzını kopyalama.
- Erişilebilirlik: axe taramasında (`tests/erisim.cjs`, bütün çocuk ekranları, açık/koyu) ihlal 0 kalmalı. Yeni ekran/oda eklenince test onu kendiliğinden tarar.

## Kodlama notları

- `app.js` artık dış blok içinde değil (Sprint 11): üst düzey adlar diğer betiklerle paylaşılır. Yeni kod dosyanın sonundaki boş test ucunun (`{}`) **önüne** eklenir; o uç silinmez.
  Oyun dünyaları `dunyalar.js`'te ve gecikmeli yüklenir (`pk2()`); app.js oradaki adları yalnız `wdHas()` doğruysa çağırır. Kabuk (giriş, ana ekran `#hub`, alt çubuk, akşam akışı, saklambaç)
  `kabuk.js`'tedir ve app.js'e yalnız `window.BDS_APP` köprüsüyle erişir; yeni ekran modülleri de bu deseni izler. Kabuğun konuştuğu cümleler `KABUK_SES` dizisine yazılır (dizinin içindeki yorumlarda kesme işareti kullanma: `tools/ses-listesi.mjs` okuyamaz).
  Ebeveyn araçları (Kayıt Stüdyosu, Aile Deneme Kartı, Aile Telsizi, Deneme haftası) `kayit.js`'te. Stüdyo v2 kitlerinin (43+) ekran bağlantıları `kitler.js`'te,
  Sprint 12 oyunları (Kelime Sandığı, iz kapıları, Gölge Tiyatrosu, Hikâye Zarı) `meydan.js`'te; ikisi de app.js'in adlarını doğrudan kullanır. Profil verisini sayfa gizlenirken kaydetme: testler veriyi doğrudan değiştirip yeniden yükler.
- Testler iç fonksiyonlara `app.js`'in son `}` işaretini `;window.__t={...}}` ile değiştirerek erişir
  (`p.route('**/app.js', ...)`); testlerde `serviceWorkers:'block'` kullan.
- Global `.win{display:none}` kuralı var: bu sınıf adını kullanma.
- app.js'in üst düzey adları diğer betiklerin (data*.js vb.) adlarıyla çakışmamalı: `tests/blok-acik.cjs` dış blok kaldırılmış hâlini dener.
- `paket.js`, `studio/`, `studio-manifest.js`, `android/app/src/main/assets/public/` üretilen dosyalardır, elle değiştirme
  (`node tools/paket-cevir.mjs`, `npm run studio`, `npx cap sync android`).
- **Sayılar tek yerden:** çocuğa / ebeveyne gösterilen oyun, seviye yıldızı, resim, "bugün oynadı", dakika `SAYAC`'tan (app.js başı) okunur; yeni ekranda kendi sayımını yapma. İki dilli metin dinletmek için `bilPair(en,tr)`; dosya beklerken `bekle(promise)`.
- Çevrimdışı önbellek adı derlemede sürümle yazılır (`tools/build.mjs` → `bds-<sürüm>`); `sw.js`'te elle sürüm değiştirme.
- Kelime defteri: `heard(en,tr,src,alt)` duyulan, `said(id,st)` söylenen kelimeyi işler; öncelik `WordLoop` (48 saat).

## Testler

| Komut | Ne | Süre |
|---|---|---|
| `npm run test:hizli` | 7 hızlı test, sık kullanım | ~1 dk |
| `npm run test:paralel` | tam takım (171 test), 4 iş | ~16 dk |
| `npm test` | tam takım, sıralı | ~13 dk |
| `node tests/birim.cjs` | saf modüller, tarayıcısız | ~1 sn |
| `npm run -s build && npm run -s test:dist && npm run -s test:server` | dağıtım paketi + hesap sunucusu | |

Testler çalışırken `bds-build` sürümünü değiştirme: uygulama "yeni sürüm" şeridini açar ve düğmelerin önüne geçer (sahte test hatası).
Testler saat diliminden bağımsızdır (`tests/serve.cjs` öğlen saatine alır; belirli saat için `page.clock`, bkz. `tests/s5-ortak.cjs`).
Yeni özellik = yeni `tests/<ad>.cjs` + `package.json` `scripts.test` listesine ekle. Ses metni değiştiyse `node tools/ses-listesi.mjs`.

## Sürüm ve yayın

1. Sürüm: `index.html` içindeki `<meta name="bds-build" content="YYYY-MM-DD.NN">` ve `GELISTIRME.md` (NN bir artar).
2. `npm run -s build`, `npx cap sync android`, testler.
3. Commit + push: dal `main` (`git push origin <yerel-dal>:main`, ağ hatasında birkaç kez dene).
   Commit mesajı Türkçe, `.NN: kısa özet` + madde madde değişiklikler.
4. Deneme yayını: `node tools/canliya-al.mjs web` → **kullanıcıya sor** → onay gelince `node tools/canliya-al.mjs web --onay`.
5. Doğrula: canlı sitede `bds-build` yeni sürümü göstermeli (önbellek için `?cb=<rastgele>`), `dist/` içindeki
   `.js/.css/.html/.svg` dosyalarının md5'i canlıdakiyle aynı olmalı (`index.html` → `/`, `privacy.html` → `/privacy`).
6. Cloudflare 10013 hatasında: `npx wrangler versions list` → `npx wrangler versions deploy <id>@100% -y`.

Canlı site: https://billowing-art-1395.evren-zak.workers.dev

## Ortak çalışma (iki Claude hesabı aynı depoda)

- Her oturuma `git pull origin main` ile başla; işe başlamadan son commit'leri (`git log --oneline -10`) ve bu dosyanın
  "Kaldığımız yer" bölümünü oku.
- Aynı anda iki oturum aynı sprinti yürütmez. Push reddedilirse `git pull --rebase origin main`, çakışmayı çöz, testleri yeniden çalıştır.
- Her sprint ya da yayın sonunda bu dosyanın **"Kaldığımız yer"** bölümünü güncelle ve commit'e dahil et:
  sürüm numarası, ne yapıldı, ne bekliyor, sıradaki adım.
- **Eski sürümü yayınlama:** yayından önce `main`'i çek; `canliya-al.mjs web` "yayındaki → yeni" sürümü gösterir.
  Yeni sürüm yayındakinden büyük değilse yayınlama, kullanıcıya sor (en son yayınlayan kazanır, site geriye gidebilir).
- **Sürüm numarası çakışması:** NN'yi artırmadan önce `main`'deki `bds-build` değerine bak; diğer hesap artırmışsa onun üstüne devam et.

### Hesaplara göre kurulum

- **Git ile push yapabilen oturum:** yukarıdaki adımlar aynen geçerli (`git push origin <yerel-dal>:main`).
- **GitHub bağlayıcısıyla gönderen oturum** (depo oturuma eklenemiyor; depo herkese açık olduğu için `git clone` ile okunur,
  gönderim bağlayıcının `push_files` aracıyla yapılır): bu yol git'in "arada değişiklik var" reddini vermez, sessizce üstüne yazabilir.
  Bu yüzden göndermeden hemen önce `main`'in son commit'ini (`list_commits`) yereldeki taban commit'le karşılaştır; farklıysa önce
  `git pull --rebase origin main`, testleri yeniden çalıştır, sonra yalnız değişen dosyaları gönder. Gönderimden sonra
  `git fetch origin main && git reset --hard origin/main` ile yerel kopyayı GitHub'daki commit'e eşitle (içerik aynı olmalı).
- **Cloudflare anahtarı:** her Claude hesabının kendi token'ı vardır; token değeri asla sohbete, koda ya da commit'e girmez.
  Token **ortam değişkeni** (`CLOUDFLARE_API_TOKEN`) olarak durmalı. "Ağ gizli anahtarı" (`api.cloudflare.com`) olarak saklanırsa
  okuma çalışır ama yayın **çalışmaz**: ağ katmanı dosya yüklemenin kendi geçici anahtarının üstüne yazar (`/workers/assets/upload` 401).
  İkinci hesapta (bağlayıcılı oturum) şu an bu yüzden yayın yapılamıyor; yayın zip devriyle diğer hesaptan yapılır (aşağıda).
  Canlı siteyi doğrulamak için ortamın ağ izinlerinde `billowing-art-1395.evren-zak.workers.dev` açık olmalı.

- **Zip devri (2026-12-17'den beri):** `git push` yapamayan oturum her turun sonunda `git bundle` + `UYGULA.md` içeren bir zip
  üretir (`/home/user/boya-tur-NN.zip`); kullanıcı zip'i diğer hesaba verir, o hesap `main`'e alır, test eder ve kullanıcı onayıyla yayınlar.
  Bundle tabanı her zaman `origin/main`'in o anki commit'idir; zip'i üretmeden önce `git fetch origin main` yap.

## Kalıcı hafıza: her turda önce bunları oku

1. **CLAUDE.md** (bu dosya): anayasa, kurallar, 6 uzman gözü, piyasa kıyası, klasör sınırları, tur protokolü.
2. **HANDOFF.md**: canlı durum panosu: aktif sürüm, son 3 iş, açık eksikler, görsel paketleri, sıradaki tur.
   ("Kaldığımız yer" artık orada; her tur sonunda güncellenir.)
3. **ROADMAP.md**: fazlı yol haritası, tamamlananlar, fikir havuzu.

## Ürün yönü (2026-12-17 kararı)

Amaç: prototipten **Google Play ve App Store'da öne çıkan, reklamsız, adil ücretli** profesyonel bir çocuk uygulamasına.

- **Şimdi odak:** mimari, oyun mekanikleri, öğretici derinlik, hikâye kalitesi, çocuk–ebeveyn deneyimi.
- **En sona bırakılanlar (şimdi zaman harcama):** seslendirme / ses dosyası üretimi, TTS ince ayarı, APK/AAB ve mağaza paketlemesi.
- **Ücret modeli:** çocuk ekranında sıfır reklam, sıfır takip/analitik, sıfır şans kutusu, sıfır geri sayım ve FOMO.
  Abonelik / tek seferlik paket yalnızca **ebeveyn kapısı arkasında**, şeffaf fiyatla. Kodda yalnız temiz bir
  özellik bayrağı + hak (entitlement) katmanı olarak hazırlanır (`tiers.js`, kapalı). **Çocuk oyunun ortasında asla ödeme duvarına çarpmaz;**
  kilitli içerik çocuğa "kilitli" diye gösterilmez.
- **İmza omurgası:** Oyun Güneşi (`sure.js`), 3 adımlı Umi'yi Uyut kapanışı, Duygu Pusulası → Nefes Balonu / Öfke Karalama → Gökkuşağı,
  İyilik Ağacı (`agac.js`), Akşam Sofrası Kartı.
- **Rehberler (2026-12-18 kararı):** eski Bobo'nun adı artık **Umi** (kız karakter, çiçek tokası); ikiz kardeşi **Babi** (erkek karakter, yıldızlı atkı).
  Çocuk ikisinden birini "rehberim" seçer; ikisi her zaman birlikte sunulur, yaşa ya da cinsiyete göre süzülmez, renk ayrımı yok.
  Kod adları (`boboHtml`, `BDS_BOBO_PACK01`, `data-jbch="bobo"`) değişmedi; yeni paket metinlerindeki "Bobo" `tools/ad-umi.mjs` ile Umi'ye çevrilir.
- **Açık atölyeler:** Masal Terzisi & Kuaför, Sihirli Garaj & Pist: "kız/erkek" etiketi olmadan herkesin.

## Piyasa kıyası (kopyalama değil, sentez)

**Uyarla:** Sago Mini / Pok Pok (yazısız keşif, oyuncak hissi, sakin tempo) · Lingokids (kelime ödül değil, engeli açan anahtar;
görünmez aralıklı tekrar; kesintisiz geçiş) · Toca Boca / Dr. Panda (açık uçlu rol yapma, köpürt–yıka–kurut–tamir–giydir bakım zincirleri,
neden-sonuç) · Khan Academy Kids (sıcak maskot bağı, yaşa göre otomatik zorluk, ekran dışı ebeveyn köprüsü) · Draw It (vuruş vuruş canlı tahmin,
2 kişilik aile anlat-çiz).

**Reddet:** oyun ortasında ödeme duvarı, çocuğun basabileceği satın alma düğmesi, iptali zor abonelik, seri kaybetme korkusu, geri sayım,
bildirim tacizi, yapay bekleme, pasif video, kuru çoktan seçmeli test, kalabalık iç içe menü, okuma isteyen çocuk ekranı,
kaybolan/silinen çocuk eseri, eski telefonu kasan ağır animasyon, belirsiz veri ve gizlilik metni.

## 6 uzman gözü (her turda plan ve raporda kullan)

1. **3–4 yaş, okuma bilmeyen:** nerede kaybolur, hangi hedef küçük, nerede sıkılır?
2. **5–7 yaş, kaşif:** nerede "bebeksi" bulur, nerede daha çok yaratıcılık, seçim, meydan okuma ister?
3. **Ebeveyn:** ilk 15 saniyede değeri anlar mı, gönül rahatlığıyla verir mi, reklamsızlık / adil ücret güveni ve akşam ritüeli belirgin mi?
4. **Çocuk gelişim psikoloğu / pedagog:** duygu düzenleme döngüsü, değer kazanımı, bilişsel yük, bağlamsal dil edinimi.
5. **Kıdemli çocuk oyun tasarımcısı:** çekirdek döngü (Boya/Tasarım → Teraryum/Pist → Etkileşimli Masal → Sanat Duvarı) akıcı, şaşırtıcı, tekrar oynanır mı?
6. **Baş yazılım mimarı:** kod tekrarı, şişen ekranlar, gereksiz menü dalları, dokunmatik performans, test güvenliği.

## Klasör sınırları

- `android/app/src/main/assets/public/`: **elle asla değiştirme.** Her web değişikliğinden sonra `npm run -s build` + `npx cap sync android`.
- `src/assets-pack/studio-drops/`: Android Studio Gemini **yalnız buraya** paket yazar. Claude paketi okur ve çekirdeğe bağlar
  (`tools/studio-tara.mjs` → `studio/` + `studio-manifest.js`; çözücü `varlik.js`, dosya yoksa ya da bozuksa koddaki SVG'ye düşer).
  Kod paketleri (`NN-*/` ya da `NNN-*/` + `INTEGRATION_CONTRACT.md`, ES modülleri): `tools/kod-paket-cevir.mjs` metni denetleyip `studio-paketler.js` (01–15 + 40–42, açılışta; ekran-özel 03a/03b/04/05/06/15 `studio-paketler-1b.js`'te, sayfa açıldıktan hemen sonra; `show()` ve `openTailor/openGarage/openPtale/openPjTale` bekler)
  ve `studio-paketler-2.js` (16–39, Oyunlar/Masallar'da gecikmeli) ve `studio-paketler-3.js` (43+, açılıştan sonra boşta) üretir; kod çalıştırılmaz.
  43+ paketler sözleşme yerine `manifest.json` → `module` (ya da `moduleFile`) ile gelir; 58+ kitler kendini window'a yazmaz, dönüştürücü dışa açılan adları `window.BDS_PACKNN`'de toplar ve `studio-paketler-4.js`'e yazar (Oyunlar/ebeveyn paneli açılınca); denetimden geçmeyen işlevler `CIKAR` listesiyle açıkça çıkarılır. Paket Web Audio'su uygulamanın ses bağlamına yönlendirilir.
  "Studio paket XX hazır, bağla" denince: önce paketin `INTEGRATION_CONTRACT.md` (yoksa `SARTNAME.md`) ve `manifest.json`/`drop.json`'unu oku,
  `.js` çalıştırma, `npm run studio:onizle` ile kontrol et, test ekle.
- **Yeni plan Studio ZIP'leri** (`BDS_assets_S<n>.zip`, kökte `manifest.json`): `npm run import-assets -- <zip>` → `assets/studio/S<n>/` + `content/assets-S<n>.json`, `coloring-S<n>.json`, rapor. Boyama sayfaları `npm run studio-boyama` ile `studio-boyama.js` (liste, açılışta) + `studio-boyama-svg.js` (çizimler, gecikmeli `sbLoad()`)'e (elle değiştirme; `tests/studio-boyama.cjs` güncelliği denetler). Studio sayfaları yalnız boyama ekranındadır: listelerde `CPICS()`, kimlikten bulmak için `byId` (ikisini de kapsar); oyunlar `PICS`/`agePics()` kullanır.
- Kasaba haritası / rehber pozları / esnaf / kasaba çıkartmaları: `npm run studio-kasaba` → `studio-kasaba.js` (açılışta) + `studio-kasaba-2.js` (gecikmeli `esLoad()`); elle değiştirme (`tests/kasaba.cjs` güncelliği denetler). Ana ekran binaları eski 6 kapının `data-portal`/`data-route`'unu taşır. Hitap: `kasif()` (kabuk.js) — cinsiyetli hitap yok.
- **Temalar** (`content/temalar/<id>.json`): `npm run tema` → `temalar.js` + `temalar-svg.js` (elle değiştirme; `tests/tema.cjs` güncelliği denetler). Ekran ve oyunlar `tema.js`'te (app.js adlarını doğrudan kullanır); kelimeler PICS kimliği olmalı. Çocuk ekranı düğmelerinde `html.kid .scr button` kuralı min-height 48'e çeker: 96 px için ekran kimliğiyle yaz (`#tema .x`).
- **Sprint 44 (.137):** Harita: `#k3d` `#wMap`'in üstünde (`flow3d.js` `K3_KISA`/`K3_UST` etiketler); 3D ikonlar `kabuk.js` `NAV3`/`ik3`, `app.js` `MAPB` (yeni ikon `.q-e` emoji + `img.f3k.ik3`); Umi meslek `umiMeslek`/`MESLEK_TH`; `#hzKim2`. Yük altında süre ölçen yeni testi `tools/test-paralel.mjs` `HIZ`'a ekle.
- **Sprint 43 (.134):** `atolye43.js` (`BDS_AT43`, atolye42'den sonra): Kelime Rafım `#krKas`, teşekkür `#hubTes` (atolye42 `bds-hediye` olayı; `tes`/`kalp` kayıtları), ana ekran kart sınırı `SIRA` (yeni kasaba/kardeş kartını oraya ekle), `#hzKim`, ebeveyn `#pksYaz`.
- **Sprint 42 (.133):** `atolye42.js` (`BDS_AT42`, atolye41'den sonra): masal `#tlSoyle`, haftalık `weekText`/`renderWeek` sarılı (`#wkKas`), akşam `#ritK3d` (`ritWordsShow` sarılı), kardeş hediyesi `#hzGon` → `#hubHed` (`bds_dosthed`). Yeni "Sen söyle" için `BDS_SOYLE.kutu` kullan, `sayCheck`i yeniden yazma.
- **Sprint 41 (.132):** `atolye41.js` (`BDS_AT41`, atolye40'tan sonra): `BDS_3D_KELIME` sarılı (kayıt `P.at41.log`), Sen söyle `#k3dSoyle` (sayCheck), tur `turSec()`, ana ekran `#hubDost`, ebeveyn `#pKasaba` (ev önerisi `EV`). Kasaba Turu sırası günlüktür: testte `BDS_AT40.TUR`'u oku.
- **Sprint 40 (.131):** `atolye40.js` (`BDS_AT40`, flow3d.js'ten sonra): karakter kelimeleri `KELIME`, Kasaba Turu `#k3dTur`, Hazinem `#hzDost` (`P.at40.dost`), masallar `dino_vadi`/`pip_dogum` (sahne `BDS_3D.MASAL`). Yeni masal resmi PICS kimliği olmalı.
- **3D Umi (.130):** rehber çizimi `umi3dOk(pose)` doğruysa `umi3dHtml(g,pose)` (3D resim); yeni ekranda rehberi `boboHtml`/`guideBtn` ile çiz, kendi `<img>`'ini yazma. Çizim kalan pozlar `UMI3D_POZ` dışında kalanlar.
- **flow-3d (.129, dal):** `flow3d.js` (`BDS_3D`, gec.js sonu): Harita'da `#k3d`, oda bandı `.s3d`, canlı kart `[data-c3d]` (tek video `calan`), olaylar `olay('dogru'|'yanlis'|'dinle'|'uyku'|'cikis')`; sahne tabloları `MASAL`/`ODA`/`UYKU`. Paketin kendi .js'i çalıştırılmaz. Yeni hareket dosyası gelince yalnız `manifest.json` `animasyonlar`'a eklenir. Test `tests/flow3d.cjs` (SW Range dahil).
- **Sprint 39 (.128):** Keşif 30 oda; yeni dünyalar `kesif-ekran.js` `YENI_ODA` (sonraki Studio paketinde bu listeyi güncelle), 3–4 yaşta `#ksHepsi` (testlerde önce ona dokun). `atolye39.js`: masal `kagit_tekne` (sahnede `bg` = Keşif oda kimliği, `taleScene` sarılı), fener yürüyüşü (`ritWordsShow` sarılı), piknik sepeti `#ksSepet` / `P.at39.sepet`, ebeveyn `#pPiknik`. Test süresi: azaltılmış hareket %6–10, bekleme kısaltma testleri bozuyor; tekrar deneme.
- **Sprint 38 (.127):** Keşif oyunu `atolye38.js` (`#ksOyna`, `#ksSoru`, `#ksGez`, `KOMSU`, `P.at38.log`, ebeveyn `#pKesif`); kart tıklamasını yakalama aşamasında karşılar, doğruyu Keşif işleyicisine bırakır. Studio şartnamesi `docs/STUDIO-SARTNAME.md`; içe aktarma raporu "Studio şartnamesine aykırı" bölümü. Test süresi ölçümü: %57 sabit bekleme; genel "sakinleşme beklemesi" denendi, kapsamı koruyunca kazanç yok (geri alındı) — tekrar deneme.
- **Sprint 37 (.126):** Studio ZIP'lerinde rozet / kilometre taşı ("1.200 Saf SVG…", "25. Sprint…") ve ad içinde zorluk etiketi gelir: Keşif'e alırken numaralı ve `badge` çıkartmaları ele, boyama adlarını `tools/studio-boyama.mjs` `adTemiz` temizler. Keşif kart kimliği paketler arası çakışırsa `tools/kesif.mjs` önek ekler. `atolye37.js`: `#yeniRaf` (3–4 yaşta grid altında), `#yrStk`/`#hzYeni` (`P.at37.stk`), ebeveyn `#pYeni` → `#hubYeni` (`P.at37.oner`). Yeni Studio paketi gelince `atolye37` `YENI`/`DUNYA`/`PG` tablolarını güncelle.
- **Sprint 36 (.125):** selam mantığı `atolye35.js`: `gonder(sid,snm,o,ben)` (gönderen `benKim()` ile dokunma anında alınır), sessiz selam `#alSessiz` / cevap `#alCevap` (`[data-alses]`), anahtar `bds_selamoff` (`selKapali()`), günlük `bds_selamlog`. Ebeveyn kartları `atolye36.js` (`#pSelam`, `#pAileHafta`). Testlerde sihirbaz: yaşa iki kez dokun (önizlemeyi atlar); yeni testte de böyle yaz.
- **Sprint 35 (.124):** aile masalı olayları `atolye34.js` `OLAY` (yeni olay: 4 sahne, `kim` sırası ben/kardes/ben/kardes, `kel` PICS kimlikleri, adlara ek yok; atolye35 testi denetler). Masal sonrası `atolye35.js`: kelime sorusu `#alSoru`, kardeşe selam `#alKayit` → `#hubSelam` (`bds_alselam`, IndexedDB `alsel|…`, 3 gün), kardeş kelimeleri `bds_ailekel`, ebeveyn `.pbh-ail35`. `erisim`/`gezinti` iki parçalı (`TEST_PARCA`); yeni uzun tarama testini de böyle böl.
- **Sprint 34 (.123):** kahraman modülleri ortak yardımcıları **`kahraman-ortak.js`**'ten (`BDS_KH`) alır; yeni kahraman dosyasında kopya yazma (atolye34 testi denetler). Kartlar ebeveynce kapatılabilir: `BDS_KH.kapali()` / `html.kh-off` (yeni kahraman kartını CSS listesine ekle). `atolye34.js`: aile masalı (TALES'e çalışma anında `aile:1` masal), `#alMasal`, `#hubAile`, `#alSira`, `#hzBirlikte` (`bds_birlikte`), Ayarlar `#sKh`. Sprint 34 ölçümü: Garaj/okul yolu bölümleri app.js'ten ayrılmaya değmez.
- **Sprint 33 (.122):** bütün oyun gövdeleri (23 oyun) `oyun-turu.js`'te; `GAMES` tablosu ve oyun motoru app.js'te (yeni oyunu da sarmalayıcıyla kaydet, atolye32 bekçisinin izin listesine ekle). `atolye33.js` kardeşler: defter `.kd-sib`, çizim `#dwGiftSib` → `localStorage bds_sibgift`, ana ekran `#hubTy33`, ebeveyn `.pbh-aile`; ana ekranda en çok 2 kahraman kartı (`BDS_AT33.odaGizle`).
- **Sprint 32 (.121):** 13 yeni oyunun gövdesi **`oyun-turu.js`**'te (ebeveyn-panel.js'ten sonra); `GAMES` kaydı app.js'te sarmalayıcıyla (yeni oyun eklerken de öyle yap). Bekçi `tests/atolye32.cjs`; bu dosyayı değiştirince `npm run js-ilk`. `atolye32.js`: Hazinem `#kdDefter` / `#kdSayfa` (`BDS_AT32`), ebeveyn kartı atolye23 `KART` 'kd'.
- **Sprint 31 (.120):** ebeveyn paneli **`ebeveyn-panel.js`**'te (masal-ekran.js'ten hemen sonra). app.js ondan yalnız renderParent, renderRem, remApply, togDone'u kullanır (bekçi `tests/atolye31.cjs`); haftalık kart yardımcıları (wkKey, wkBadge, weekReport …) ve çıktı yardımcıları app.js'te. Bu dosyayı değiştirince de `npm run js-ilk`. `atolye31.js`: uyku `.sf-hd`, Sanat Duvarı `#hdStrip` (Albüm `#myArt` üstü), ana ekran `#hubTy31`, ebeveyn `.pbh-yol`. Not: app.js `cap()` Türkçe i'yi bozar; yeni metinlerde `toLocaleUpperCase('tr')`.
- **Sprint 30 (.119):** masal motoru **`masal-ekran.js`**'te (app.js'ten hemen sonra, açılışta). app.js bu dosyanın adlarından yalnız ekran açılınca / dokununca çalışan 5'ini kullanır (renderTales, renderNarrate, openTale, taleCard, nextTale; bekçi `tests/atolye30.cjs`): app.js'in açılışta da çağırdığı masal yardımcıları (tpic, bgSvg …) app.js'te kalır; testlerin `__t` kancasında bu adları `get` ile oku. `masal-ekran.js`'i değiştiren her işten sonra da `npm run js-ilk` (ek dosya, `app-ilk.json` `ek`; yeni ek dosya `tools/js-ilk.mjs` `DOSYA` listesine). `atolye29.js`: `hubFav` (#hubOda.fav), boyandı kartı, `#dwGift` (artPut sarılı).
- **Sprint 29 (.118):** Keşif oda oyunları (`MINI`, 22 oyun) artık **`kesif-oyun.js`**'te: yeni oda oyunu oraya eklenir (`baslik:'Oyna: …'` biçimi katalog için). kitler.js köprüyle çağırır (`BDS_KESIF_OYUN(H)`); kitler.js'ten yeni bir ad gerekirse köprüye ekle. `atolye29.js`: uyku `#stopFav`, boyama `#favBoya`; Kelime Rafım `.kr-fav`; ebeveyn kartı atolye23 `KART` `fav`. Ortak: `BDS_AT27.sevilen()`.
- **Sprint 28 (.117):** `atolye27.js`: `P.at27.fav/sec`, kapak `#tlSelam` (`openTale` sarılı), Hazinem `#hzFav`, sesle seçim `.ses-mic` (yalnız 5–7 + `canMic()`; testte sahte tanıyıcı). `atolye26` "Bu hafta" `.pbh-i`.
- **Sprint 27 (.116):** `atolye27.js`: masal sonu `#tlSoru` (`finishTale` sarılı; Umi `#cele`/`#win` kapanınca sorar). `kitler.js`: 8 odada daha `usta(n)`, takımyıldız adı `P.at23.ad`, kardeş ezgisi `bds_ezgisib` (uyku `#stopEzgiSib`, atolye26). Dikkat: app.js `rnd()` argümansız.
- **Sprint 26 (.115):** `atolye26.js`: ebeveyn `#pBuHafta` + katlanır kartlar (`.pk-kat`, `localStorage bds_pkat`; testlerde paneli açmadan önce bds_pkat ile bölümler açılır), uyku `#stopEzgi` (`P.at26.ezgi`). `kitler.js`: ikinci zorluk `usta(n)` (P.at25.pas, yalnız 5–7), Umi'nin sorusu `#k3Soru` (`data-k3soru`).
- **Sprint 25 (.114):** ana ekran `#hubOda` (`kitler.js` `hubOda`/`odaOneri`, bugün girilen odalar `P.at25.gun`, kardeş `localStorage bds_odasib`), Keşif pasaportu `P.at25.pas` → Hazinem `#a7PasOda` (atolye7 `odaPas`), Benim Haftam `WT.oda` (atolye18).
- **Sprint 24 (.113):** Keşif mini oyunları 101–109 da `kitler.js` `MINI`'de (oyun durumu testte `window.BDS_MG()`); oda bitince `odaKazan(n)`: kelime `wctx(id,'oyun')` + Kasaba Günlüğü `k:'oda'` (soru `window.BDS_ODA_Q`). Ebeveyn `#pKamp` artık "Haftanın kartları" (P.at23.cs, P.at24.tr/mr/yp; `data-pkt` sekmeler). Uyku göğü haftanın bütün takımyıldızları.
- **Sprint 23 (.112):** Keşif mini oyunları 110–112 `kitler.js` `MINI`'de (kamp kaydı `P.at23.cs`, tekne `bds_boats`); `atolye23.js`: ebeveyn `#pKamp`, uyku `#stopSky`. Yayın paketinde açılışta çalışmayan Studio blokları `acilis-ek.js` / `studio-ek.js`'e (`tools/build.mjs` `EK_BLOK`, adları bekçiyle korunur; `tests/acilis-ek.cjs`). Listeye blok eklemeden önce açılışta okunmadığını ölç.
- **Sprint 22 (.110):** yayın paketinde app.js bölünür: `npm run js-ilk` → `app-ilk.json` (açılışta çalışmayan işlevler), `tools/build.mjs` → dist `app-2.js` + yönlendiriciler. **app.js'i değiştiren her işten sonra `npm run js-ilk`** (yoksa acilis testi düşer). Bütün testleri paket üzerinde: `npm run test:paket`. `atolye22.js`: kitapta kelime avı, `#hubLove`, `#hubSib`.
- **Sprint 21 (.109):** `atolye21.js` (`BDS_AT21`): masal `#tlNarr.kw-tap .kw`, kelime avı `#khBox` (`data-khw`; `finishTale` sarılı), teşekkür `#a14Ty` (`data-tyc`) → `bds_thanks` + IndexedDB `ty|…`, ana ekran `#hubTy`, Hazinem `#hzTy`.
- **Sprint 20 (.108):** Kütüphane (atolye14): `data-kw` kelime düğmeleri, `#a14Pg.yg` 3–4 yaş resme dokun, `#a14Fv` (`data-kfv`) kapak seçimi, `#a14Gf` (`data-gift`) hediye; hediye kitaplar `localStorage bds_giftbook` → `BDS_MY_BOOKS` (`gift:true`). Uyku ekranı `#stopBook`.
- **Sprint 19 (.107):** `atolye18.js`: ebeveyn `#pHafta` (Benim Haftam yazdır/PNG, `P.kidRec` izni), `BDS_KIDVOICE` (çocuğun sesi `kv|pid|kitap|sayfa`, Kütüphane `#a14Mic`), kavanoz rafı. Kardeş bilmecesi `localStorage bds_sibmem`. `kod-paket-cevir.mjs` `BOL` paketin tek dosyasını 1b'ye ayırır (09 teraryum).
- **Sprint 18 (.106):** `atolye18.js` (`BDS_AT18`): Benim Haftam (`BDS_MY_BOOKS`, `P.at18.wb` donmuş kitaplar; Kütüphane `#a14My`), Hazinem `#hzJar` (`data-jr`), sofra `#pSofQ`, ebeveyn `#pKapi` (`data-kapi` → `P.at7.today`). Paket 13 artık `studio-paketler-1b.js`'te.
- **Sprint 17 (.105):** `atolye17.js` (`BDS_AT17`): ana ekran Kasaba Bilmecesi `#hubQuiz` (`data-hq`), ebeveyn `#pGorev`. Atölye menüsü kapı ızgarası; 3–4 yaşta "Bugün için" + `#a7All` (testlerde `BDS_AT7.showAll()`). `tests/atolye17.cjs` atölyeler arası `data-*` çakışmasını denetler.
- **Sprint 16 (.104):** `atolye16.js` (`BDS_AT16`): Şenlik Meydanı, Oyuncak Tamiri, Kütüphane'ye ek kitap `BDS_EXTRA_BOOKS`; kardeş mektubu `bds_sibmail`. `#at7` içindeki `data-*` adları atölyeler arasında paylaşılır: yeni atölyede çakışmayan ad seç (`data-tl`, `data-ms`, `data-bk` dolu).
- **Sprint 15 (.103):** `atolye15.js` (`BDS_AT15`, `BDS_GUN` günün anıları, `BDS_FAM` aile sesi): Doğa Fotoğrafçısı, Mektup Yaz → ana ekran zarfı, uyku ekranı Kasaba Günlüğü, ebeveynin Birlikte Oku kaydı. Uyku ritüeli `.gun-c` dışında her şeyi gizler.
- **Sprint 14 (.102):** Keşif ve hikâye atölyeleri `atolye14.js` (`BDS_AT14`; Müze, Postane, Kütüphane; görseller `npm run atolye14`); atölye rafı seçimi `addRoom({raf})`, raflar atolye7 `SHELVES`. Keşif ekranı önce kapı ızgarası. Kütüphane kapak düğmeleri `data-kb` (`data-bk` Minik Mühendis'indir).
- **Sprint 13 (.101):** Kelime Rafım + aylık mektup `kelime-rafi.js` (`BDS_KRAF`); kelimenin nerede geçtiği `wctx(id,'boya'|'oyun'|'masal'|'atolye')` → `P.wctx`.
- **Sprint 13:** boya malzemeleri `boya-malzeme.js` (`BDS_MED`; sınıf öneki `bm-`, `md-` Meydan'ındır); atölye sözlüğü `atolye-sozluk.js` → `XPICS` (yalnız oyun/tekrar; `npm run atolye-sozluk`).
- **Sprint 12:** atölye kelimesi `hw(en,tr,src,çizimKimliği)` ile kaydedilir (aralıklı tekrar `P.at7.w`); pasaport `P.at7.pas`, ziyaret sayısı `P.at7.vc`. Sessiz modda düğme yazısı `.qtx` görsel olarak gizli, sesli okuyucuya açık: `display:none` yapma.
- **Sprint 11:** açılışta yalnız `styles-ilk.css` (üretilir: `npm run css-ilk`, elle değiştirme); `styles.css`'te kural değiştiren her işten sonra `npm run css-ilk` çalıştır (acilis testi denetler). Açılış betik listesi `tests/acilis.cjs` `ACILIS_BETIK`.
- **Sprint 10:** açılışta gerekmeyen ekran modülleri `index.html`'de değil `gec.js` listesinde (`BDS_GEC.L`); yeni ekran modülü oraya eklenir (açılışta kayıt yapan modül eklenmez). Açılış bütçesi `tests/acilis.cjs` (ilk ekrandaki dosyalar, dist + gzip).
- **Sprint 9:** ana ekran rafı + kasaba sokağı + akşam "Bugün kasabada" `kasaba-raf.js` (yalnız başka modüllerin kartlarını taşır). Oyunlar Studio sayfası kullanmaz: `sibs()` PICS'ten, `nextRound` Studio resmini `gameP` ile çevirir (`tests/oyun-studio.cjs`).
- **Sprint 8:** "Sağlık ve doğa" rafı `atolye8.js` (`BDS_AT7.addRoom` ile `#at7`'ye eklenir), görseller `npm run atolye8` → `atolye8-svg.js` (elle değiştirme); ebeveyn aferin kartı `#pAferin`.
- **Sprint 7:** Kasaba Atölyeleri `atolye7.js` (ekran `#at7`), görseller `npm run atolye7` → `atolye7-svg.js` (elle değiştirme). Studio içe aktarma yaş bandı / düz yol / beceri eşlemeleri `tools/import-assets.mjs` (`AB_ALIAS`, `SK_ALIAS`), raporda listelenir.
- **Sprint 6:** Keşif Merkezi `content/kesif.json` → `npm run kesif` → `kesif.js` + `kesif-svg.js` (elle değiştirme), ekran `kesif-ekran.js`; Kukla Tiyatrosu `kukla.js`; Verilerim / güvenli yedek / içerik paketleri `verilerim.js` (`S.get('pakOff')`, `html.pk-off-<id>`); giriş süsü `giris.js`. İkonlar `node tools/ikon-uret.mjs` (S4 marka).
- **Sprint 5:** `tanima.js` (cihazda çizim tanıma, saf modül, ağ yok; `Tanima.recognize/best`), `kahraman.js` (Kahramanım, Sahne, Çiz bakalım, Umi çiziyor; app.js adlarını doğrudan kullanır, `openPtale`'yi sarar). Kostüm/hareket/sahne SVG'leri `studio-kahraman.js` (`npm run studio-kasaba` üretir, gecikmeli). Drama ses kaydı yalnız `P.dramaRec` açıkken, saklanmaz.
- `content/`: `node tools/katalog-cikar.mjs` üretir (etkinlik kataloğu, kelime listesi, CSV, rapor); elle değiştirme, düzeltmeler `content/catalog-overrides.json`'a. Yeni etkinlik eklenince aracı yeniden çalıştır (`tests/katalog.cjs` güncel değilse düşer).
- `src/assets-pack/paket-*`: geçmiş entegrasyon paketleri (referans); `node tools/paket-cevir.mjs` bunlardan `paket.js` (araçlar ve testler için bütün hâli) ile uygulamanın yüklediği `paket-acilis.js` (açılışta) + `paket-masal.js` (masal motoru, sofra/hatıra kartları; `pk1b()` ile sonradan) üretir.

## Sabit tur protokolü

1. Turun başında: `git pull origin main` → CLAUDE.md, HANDOFF.md, ROADMAP.md oku → `npm run test:hizli`.
2. **Plan + Claude'un kendi 2 özgün yaratıcı önerisi** sun; 6 gözle gerekçelendir; çocuk için ne değişeceğini sade dille yaz. **Onay bekle** ("Başla").
3. Kodla. Mevcut testlerin hiçbirini silme/gevşetme; her yeni akışa `tests/<ad>.cjs` ekle.
4. Testler (`npm run test:paralel`, `test:dist`, `test:server`) → sürüm `.NN` → HANDOFF.md + ROADMAP.md güncelle → commit.
5. Gönder (push ya da zip devri) → deneme yayını → **"canlıya alayım mı?"** diye sor.
6. Sonda **en yüksek etkili 2–3 sonraki adım** önerisini HANDOFF.md'ye yaz.

## Kaldığımız yer (2026-12-23)

Ayrıntılı pano: **`HANDOFF.md`**. Kısaca: canlıda `.136` (flow-gorseller ikinci birleşme); `main` üzerinde `.137` (Sprint 44: Harita H1, 3D menü ikonları, fırın zemini, Umi'nin mesleği, Kim söyledi? 2. seviye), canlıya alınmayı bekliyor. Açılış 1199 KB / 371 KB gzip; kalan büyük parçalar app.js ve data*.js. Sprint 0 (`content/` kataloğu) bitti. Mağaza, seslendirme ve gizlilik yer tutucuları kullanıcı kararıyla en sonda.
Bu bölüm ve HANDOFF.md her tur sonunda birlikte güncellenir.
