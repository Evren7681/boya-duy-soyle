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
| `npm run test:paralel` | tam takım (65 test), 4 iş | ~6 dk |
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

## Kaldığımız yer (2026-12-17)

- **Canlıda:** `2026-12-17.60`, Sprint 3 "Söyle halkası" (teraryumda "Sen de söyle", uyku öncesi bugünün 3 kelimesi,
  ebeveyn haftalık "Boya → Duy → Söyle" özeti + A4 kelime kartları, görseller gelince masal noktalarının taşınması,
  telefonda 3–4 yaş teraryum 96 px, `npm run test:paralel`).
- **Bekleyen görseller:** `src/assets-pack/studio-drops/drop-02-bobo-sahneler/SARTNAME.md` (10 Bobo pozu, 6 masal sahnesi)
  ve drop-01'den eksik 6 dosya. Gelince: klasöre bırak → `npm run studio:onizle` → `studio-onizleme.html`'i kontrol et.
  Uygulama kod değişikliği gerektirmeden görselleri kullanır.
- **Sıradaki adım:** kullanıcı yeni sprint planı isteyecek ya da görselleri getirecek; önce planı Türkçe sun, onay bekle.
