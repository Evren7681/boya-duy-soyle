# Canlıya alma planı

Her adım önce **kuru deneme** yapar: kontrol eder, testleri çalıştırır, ne yapacağını gösterir ve hiçbir şey yüklemez.
Gerçek yayın yalnızca `--onay` ile olur. Adımlar birbirinden bağımsızdır ve her biri tekrar çalıştırılabilir.

| # | Adım | Komut | Durum |
|---|---|---|---|
| 1 | Hesap sunucusu | `node tools/canliya-al.mjs sunucu --onay` | ✅ Canlıda (9 Aralık 2026): `https://boya-duy-soyle-api.evren-zak.workers.dev`, canlı deneme geçti |
| 2 | Web uygulaması (hesaplar kapalı) | `node tools/canliya-al.mjs web --onay` | ✅ Canlıda (9 Aralık 2026): sürüm 2026-12-09.9 |
| 3 | Hesapları açmak | `node tools/canliya-al.mjs web --onay --hesap-acik` | 1. adımdan sonra. Şifre sıfırlama e-postası için 5. adım önerilir |
| 4 | Gerçek sesler | `node tools/canliya-al.mjs ses`, ardından README → Gerçek sesler | Servis seçimi sonraya bırakıldı |
| 5 | Alan adı ve e-posta | Cloudflare panelinden alan adı + Resend | Alan adı alınınca |
| 6 | Mağazalar | README → Google Play / App Store | Geliştirici hesapları açılınca |

## 1. Hesap sunucusu
- Cloudflare'de yeni **`boya-duy-soyle`** veritabanı (D1) açılır ve tablolar kurulur.
- **`boya-duy-soyle-api`** sunucusu yayınlanır: `https://boya-duy-soyle-api.evren-zak.workers.dev`.
- Hesaptaki diğer projelere (bakım portalları vb.) dokunulmaz; adlar farklıdır.
- Yayından sonra canlı sunucuda bir deneme hesabı açılır, eşitlenir, dışa aktarılır ve **silinir**. Geride kayıt kalmaz.
- Kullanıcıya etkisi yok: uygulama, 3. adıma kadar sunucuyu kullanmaz.
- Ücret: Cloudflare ücretsiz planı yeter (günde 100 bin istek, 5 GB veritabanı).
- Risk: ücretsiz planda istek başına işlemci süresi sınırlıdır. Şifre işlemi sınırı aşarsa canlı deneme bunu yakalar. Çözüm, `PBKDF2_ITER` değerini düşürüp yeniden yayınlamaktır; araç bunu söyler.
- Geri alma: Cloudflare panelinde Workers → `boya-duy-soyle-api` → Delete; D1 → `boya-duy-soyle` → Delete.

## 2. Web uygulaması
- Şu an yayında olan adres güncellenir: `https://billowing-art-1395.evren-zak.workers.dev` (yayındaki sürüm 2026-12-09.4 → yeni 2026-12-09.9).
- Yayından önce paket üretilir ve 4 ekran boyutunda bütün ekranlar test edilir. Test geçmezse yayınlanmaz.
- Telefonuna yüklemiş olanlar "Yeni sürüm hazır" uyarısı görür; çocuk verileri telefonda kalır, silinmez.
- Geri alma: Cloudflare panelinde Workers → `billowing-art-1395` → Deployments → önceki sürüm → Rollback.

## 3. Hesapları açmak
- `config.js` sunucunun adresini gösterir; giriş ekranında "Kayıt ol" ve "Giriş yap" görünür.
- **Dikkat:** E-posta servisi (5. adım) kurulmadan "Şifremi unuttum" çalışmaz. Kod gönderilmiş gibi yapılmaz; sunucu "şu an kullanılamıyor" der.
- Öneri: hesapları alan adı ve e-posta hazır olunca açın.

## 4. Gerçek sesler
- 1.935 cümle, yaklaşık 46 bin karakter. Tahmini ücret: OpenAI / Azure / Google ≈ 1 $, ElevenLabs ≈ 8 $.
- Önerilen sıra: önce 20 cümle üretip sesi dinlemek (`--sinir 20`), beğenilirse hepsini üretmek, sonra 2. adımla yayınlamak.
- Karar sizde: hangi servis, hangi ses.

## 5. Alan adı ve e-posta
- Alan adı alınınca Cloudflare'de web uygulamasına (`billowing-art-1395`) ve sunucuya "Custom domain" eklenir.
- `server/wrangler.toml` içindeki `ALLOWED_ORIGINS` ve `config.js` yeni adrese göre güncellenir.
- Resend'de alan adı doğrulanır; `RESEND_API_KEY=… node tools/canliya-al.mjs sunucu --onay` anahtarı sunucuya gizli olarak kaydeder.
