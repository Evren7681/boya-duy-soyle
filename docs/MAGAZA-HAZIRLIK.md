# Mağaza öncesi kontrol (taslak, Sprint 8)

Bu belge Google Play ve App Store formlarına girilecek yanıtların taslağıdır. Formlar mağaza konsolunda ebeveyn/geliştirici tarafından doldurulur;
burada yazılanlar uygulamanın **bugünkü davranışına** göre hazırlanmıştır (`tests/magaza-hazir.cjs` bunların bir kısmını denetler).

## 1. Henüz doldurulmamış yerler (yayından önce şart)

`privacy.html` ve `index.html` içindeki yer tutucular (`[ ... ]`): geliştirici ad/unvanı, adres, iletişim e-postası, (bulut hesabı açılacaksa) e-posta hizmeti,
KVKK başvuru adresi. Kontrol: `MAGAZA=1 node tests/magaza-hazir.cjs` yer tutucu kaldıysa hata verir.

## 2. Google Play · Veri güvenliği (Data safety)

| Soru | Yanıt (bugünkü sürüm) |
|---|---|
| Uygulama kullanıcı verisi topluyor mu? | **Hayır** (bulut hesabı kapalı: `config.js` → `BDS_API=''`). Bütün veriler cihazda. |
| Veri üçüncü taraflarla paylaşılıyor mu? | **Hayır.** Reklam, analitik, çökme raporlama kitaplığı yok. |
| Mikrofon | Yalnız telaffuz denemesi, "Umi dinlesin" ve ebeveyn Kayıt Stüdyosu için; kayıtlar **cihazda kalır**, gönderilmez. |
| Kamera / fotoğraf | Ebeveynin seçtiği kâğıt çizimin fotoğrafı yalnız cihazda saklanır. |
| Veri silme | Ebeveyn panelinden profil ve tüm veriler silinebilir; uygulama kaldırılınca cihaz verisi silinir. |
| Şifreleme | Veri sunucuya gitmediği için aktarım yok. (Bulut hesabı açılırsa HTTPS.) |

Bulut hesabı açılırsa (sunucu `server/worker.js`): ebeveyn e-postası ve şifre özeti toplanır → form buna göre güncellenmeli.

## 3. Google Play · Aileler (Families) politikası

- Hedef kitle: 3–7 yaş (yalnız çocuk) → "Öğretmen onaylı" programına uygun tasarım.
- Reklam yok; çocuk ekranında satın alma düğmesi yok (ücretli içerik `tiers.js` kapalı, açılırsa yalnız ebeveyn kapısı arkasında).
- Dış bağlantılar (gizlilik, destek) yalnız ebeveyn panelinde, matematik sorulu ebeveyn kapısının arkasında.
- Kişisel bilgi istenmez: çocuktan ad yerine takma ad önerilir.
- Paylaşım (Aile Kartpostalı, rapor) yalnız ebeveyn panelinde, telefonun kendi paylaşım menüsüyle.

## 4. App Store · Kids kategorisi notları

- Üçüncü taraf analitik/reklam yok → Kids kategorisi şartı karşılanıyor.
- Ebeveyn kapısı: dış bağlantı, satın alma ve ayarlardan önce (Apple "parental gate" şartı).
- Mikrofon izin metni (`NSMicrophoneUsageDescription`, iOS paketi yapılınca): "Çocuğunuzun İngilizce telaffuzunu dinlemek ve ebeveynin kendi sesiyle seslendirme yapabilmesi için; kayıtlar cihazda kalır."

## 5. Teknik denetim (testle)

`tests/magaza-hazir.cjs`: dış komut dosyası (CDN) yok · analitik/reklam kitaplığı yok · gizlilik metni mikrofon ve cihazda saklamayı anlatıyor ·
çocuk ekranlarında dış bağlantı yok · yer tutucular listelenir (`MAGAZA=1` ile hata).
