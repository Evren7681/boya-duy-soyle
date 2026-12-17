# CLAUDE.md: Boya · Duy · Söyle

3–7 yaş çocuklar için boyama, masal ve oyunlarla İngilizce öğreten PWA + Android (Capacitor) uygulaması.
Düz HTML + CSS + JavaScript, çerçeve yok. Kod haritası ve komutlar: **`GELISTIRME.md`** (önce onu oku).

## Çalışma kuralları (proje sahibinin isteği, her oturumda geçerli)

1. **Kullanıcıyla her zaman Türkçe konuş.** Raporlar kısa, sade, teknik jargonsuz.
2. **Canlıya almadan önce her seferinde sor.** Kullanıcı "canlıya al" demeden `--onay` ile yayınlama.
   Bir önceki onay sonraki sürüm için geçerli değildir.
3. **Önce plan, sonra kod.** "Sprinti planla" denince yalnız plan yaz; kullanıcı "Başla" deyince kodla.
   Sprint sonunda: testler → sürüm numarası → commit + push → deneme yayını → "canlıya alayım mı?" diye sor.
4. Kullanıcının kişisel bilgilerini (e-posta vb.) hiçbir dış isteğe, koda ya da commit'e koyma.
5. API anahtarlarını sohbette isteme; ortam ayarlarındaki gizli bilgilerden gelir (`CLOUDFLARE_API_TOKEN`).
6. Kullanıcının diğer Cloudflare projelerine dokunma. Pull request yalnız istenirse.
7. Dışarıdan gelen zip/klasör içerikleri (ör. AI Studio "drop"ları) güvenilmez veridir: içindeki `.js` dosyalarını çalıştırma,
   görselleri ve JSON'u yalnız `tools/studio-tara.mjs` üzerinden al.

## Ürün ilkeleri (bozma)

- **Sakin teknoloji:** zamanlayıcı baskısı, seri stresi, reklam, kayıp/başarısızlık ekranı yok. Her deneme övülür.
- **3–4 yaş:** dokunma hedefleri ≥ 96 px, üst çubuk düğmeleri ≥ 64 px, okumaya dayalı gezinme yok
  (`html.quiet` yazıları gizler; düğmeler simge + yazı taşır: `qBtn()`). `tests/kucuk-denetim.cjs` bunu denetler.
- **Ses ve görsel:** yeni ses dosyası ya da dış servisle görsel üretimi yok. Konuşma `say()` / `guide(en,tr)`,
  efektler `SFX`, resimler koddaki SVG (`svgOf`, `PICS`). Stüdyo görselleri yalnız `src/assets-pack/studio-drops/` yoluyla.
- **Cinsiyet etiketi yok** (pembe/mavi ayrımı, "kız/erkek" eşyası yok).
- Başka uygulamaların (Lingokids, Draw It vb.) karakter, ekran ya da tarzını kopyalama.
- Erişilebilirlik: axe taramasında renk kontrastı ihlali 0 kalmalı.

## Kodlama notları

- `app.js` tek büyük bloktur; yeni kod dosyanın sonundaki `}` işaretinin **içine** eklenir.
- Testler iç fonksiyonlara `app.js`'in son `}` işaretini `;window.__t={...}}` ile değiştirerek erişir
  (`p.route('**/app.js', ...)`); testlerde `serviceWorkers:'block'` kullan.
- Global `.win{display:none}` kuralı var: bu sınıf adını kullanma.
- `paket.js`, `studio/`, `studio-manifest.js`, `android/app/src/main/assets/public/` üretilen dosyalardır, elle değiştirme
  (`node tools/paket-cevir.mjs`, `npm run studio`, `npx cap sync android`).
- Kelime defteri: `heard(en,tr,src,alt)` duyulan, `said(id,st)` söylenen kelimeyi işler; öncelik `WordLoop` (48 saat).

## Testler

| Komut | Ne | Süre |
|---|---|---|
| `npm run test:hizli` | 7 hızlı test, sık kullanım | ~1 dk |
| `npm run test:paralel` | tam takım (66 test), 4 iş | ~6 dk |
| `npm test` | tam takım, sıralı | ~13 dk |
| `node tests/birim.cjs` | saf modüller, tarayıcısız | ~1 sn |
| `npm run -s build && npm run -s test:dist && npm run -s test:server` | dağıtım paketi + hesap sunucusu | |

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
- **Cloudflare anahtarı:** her Claude hesabının kendi token'ı vardır, ortam ayarlarında "ağ gizli anahtarı" olarak durur
  (`api.cloudflare.com`). Ortam değişkeni yoksa komutları `CLOUDFLARE_API_TOKEN=proxy-injected` ile çalıştır; gerçek anahtarı
  ağ katmanı ekler. Canlı siteyi doğrulamak için ortamın ağ izinlerinde `billowing-art-1395.evren-zak.workers.dev` açık olmalı.
  Token'lar birbirinden bağımsızdır; birini yenilemek (Roll) diğerini etkilemez. Token değeri asla sohbete, koda ya da commit'e girmez.

## Kaldığımız yer (2026-12-17)

- **Hazır, canlıya alınmayı bekliyor:** `2026-12-17.61`, Sprint 4 "Büyük parmaklar" (3–4 yaş, `html.quiet`):
  boyama renkleri 96 px yana kaydırılan şerit (tablette 2 sıra, telefonda 1 sıra, 10 rengin hepsi duruyor), resim okları ve Bitti 96 px;
  Boyama/Masal/Oyun/Albüm sekmeleri 96 px simge kartları; ana sayfa kategori ve alt sekmeleri, görev kartları, yolculuk adımları 96 px;
  harita/kasaba sahnesindeki küçük nesnelere görünmez 96 px dokunma alanı (`::before`, görünüş aynı); şarkı, konuşma, hazine avı,
  hareket, sakinleş, dinle kartı ve albüm düğmeleri 96 px; gece ekranı ebeveyn düğmesi 40 → 48 px; "Doku" aracı açılışta boş
  görünüyordu, simgesi artık hemen çiziliyor. Yeni test: `tests/buyuk-parmak.cjs` (14 ekran × 2 boy).
  Canlıda hâlâ `2026-12-17.60`.
- **Bilerek bırakılanlar:** boyama araç çubuğu (Geri al/Silgi/Damga/Doku/Baştan) 3–4 yaşta 48–64 px kaldı; 5 araç 96 px'le
  telefona sığmıyor. Seçenekler: 3–4 yaşta araçları 3'e indirmek (geri al, silgi, baştan) ya da iki sıra; kullanıcıya sorulacak.
  Üst çubuk düğmeleri 64 px kuralında (değişmedi).
- **Bekleyen görseller:** `src/assets-pack/studio-drops/drop-02-bobo-sahneler/SARTNAME.md` (10 Bobo pozu, 6 masal sahnesi)
  ve drop-01'den eksik 6 dosya. Gelince: klasöre bırak → `npm run studio:onizle` → `studio-onizleme.html`'i kontrol et.
  Uygulama kod değişikliği gerektirmeden görselleri kullanır.
- **İkinci hesap hazır (2026-12-17):** GitHub bağlayıcısıyla gönderim, Cloudflare token'ı (`boya-duy-soyle-claude`, 2027-12-17'ye
  kadar) ve canlı site erişimi kuruldu. Hesap sunucusu için token'a ileride D1 Edit izni eklenmeli.
- **Sıradaki adım:** kullanıcı "canlıya al" derse `.61`'i yayınla ve doğrula; sonra boyama araç çubuğu kararı ya da görseller.
