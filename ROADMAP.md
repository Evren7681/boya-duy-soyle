# ROADMAP.md: profesyonelleşme yol haritası

> Hedef: Google Play ve App Store'da öne çıkan, reklamsız, adil ücretli, 3–7 yaş için Türkçe–İngilizce sanat, hikâye, değer ve
> duygu düzenleme dünyası. İlkeler: `CLAUDE.md`. Güncel durum: `HANDOFF.md`.
> Ses dosyası üretimi, TTS ince ayarı ve mağaza paketlemesi **Faz 3'ün sonuna** bırakıldı.

## Faz 1: Sağlam temel (mimari + güven)

Amaç: sonraki her özelliğin üstüne güvenle kurulacağı zemin; ebeveyn güveni kodda garanti altında.

- [ ] **Hak ve özellik bayrağı katmanı** (`haklar.js`): `Haklar.var('aile')`, `Bayrak.acik('x')`; `tiers.js` buraya bağlanır, kapalı kalır.
      Kural testle korunur: çocuk ekranlarında fiyat, satın alma, kilit simgesi yok; kilitli içerik çocuğa hiç görünmez.
- [ ] **Ebeveyn köşesinde "Aile paketi" bilgi sayfası** (bayrak kapalıyken görünmez): ne ücretsiz, ne ücretli, nasıl iptal edilir: şeffaf taslak.
- [ ] **Görsel yuva kayıt defteri:** tüm görsel yuvaları (anahtar, boyut, yedek SVG) tek listede; `npm run studio:durum` hangi yuvanın
      stüdyo görseliyle, hangisinin yedekle çalıştığını raporlar. Her drop için `INTEGRATION_CONTRACT.md` şablonu.
- [ ] **Boyama araç çubuğu 3–4 yaş:** 3 araç × 96 px (96 px sözünün son açığı).
- [ ] **app.js'i bölme:** ekran kayıt defteri (`ekran.js`: aç/kapat/geri), sonra ekranlar tek tek modüle (önce Garaj, Terzi, Teraryum).
      Her taşımada davranış aynı kalır; testler kanıtlar.
- [ ] **Performans bütçesi:** düşük güç modu (eski telefonda doku/parçacık azalır), açılış süresi ve çizim karesi testte izlenir.
- [ ] **Gizlilik ve veri sayfası:** mağaza "veri güvenliği" formuna birebir uyan sade metin (hiç veri toplamıyoruz → bunu kanıtlayan test).

## Faz 2: Oyun derinliği (çekirdek döngü)

Amaç: Boya/Tasarım → Teraryum/Pist → Etkileşimli Masal → Sanat Duvarı döngüsü kesintisiz, şaşırtıcı, tekrar oynanır.

- [ ] **Bakım zincirleri:** Garaj (köpürt → durula → kurula → tamir → modifiye), Terzi & Kuaför (yıka → kurut → tara → giydir); her adımda neden-sonuç tepkisi.
- [ ] **Kelime = anahtar:** atölyelerde ve pistte engeli İngilizce kelime açar (masal kapısındaki `gatePlan` deseni yaygınlaşır).
- [ ] **Yaşa göre otomatik zorluk:** seçenek sayısı, kelime kalıbı uzunluğu, ipucu sıklığı çocuğun başarısına göre sessizce ayarlanır.
- [ ] **Pist:** garajda yapılan araç pistte koşar; engelleri kelimeyle açar; kaybetmek yok, varış her zaman kutlanır.
- [ ] **İçerik dengesi:** şarkı (5), dinleme hikâyesi (6), konuşma kartı (11) sayıları artar: metin + `say()`, yeni ses dosyası yok.
- [ ] **5–7 yaş meydan okuması:** "Usta görevleri" (çok adımlı tasarım, kendi masalını dallandırma), bebeksi hissi azaltan görünüm.

## Faz 3: Hikâye ve ebeveyn deneyimi, sonra mağaza

- [ ] **Etkileşimli masal kalitesi:** dallanan seçimler, çocuğun eseri masalda kahraman olur, değer kazanımı masal sonunda sorusuz pekişir.
- [ ] **Akşam ritüeli:** Bobo'yu Uyut + Sofra Kartı + bugünün kelimeleri tek akışta; ebeveyne 15 saniyelik "bugün ne öğrendi" özeti.
- [ ] **Ebeveyn ilk 15 saniye:** ilk açılışta değer önerisi (reklamsız, takipsiz, sakin) 3 kartta.
- [ ] **Ücret açılışı:** hak katmanı açılır, mağaza abonelik/tek seferlik paket, yalnız ebeveyn kapısı arkasında.
- [ ] **En son:** seslendirme / ses dosyaları, TTS ince ayarı, APK/AAB, mağaza görselleri ve metinleri.

## Tamamlananlar (özet)

- `.43–.50`: yaşayan harita, sıfır zaman baskısı, Bitti döngüsü, İyilik Ağacı, ekran dışı görevler, damgalar.
- `.51–.53`: Yaşayan Kasaba, Magic Loop, Canlı Teraryum, 20 etkileşimli masal, Bobo'yu Uyut, Duygu Pusulası, Sofra Kartı.
- `.55–.57`: canlı çizim tahmini, Anlat-Çiz, kelime kilitli engel, Masal Terzisi & Kuaför, Sihirli Garaj.
- `.58–.60`: stüdyo görsel hattı (`varlik.js` çözücü + yedek SVG), drop-01, Söyle halkası, paralel test.
- `.61`: Büyük parmaklar (3–4 yaşta 96 px).
- 2026-12-17: kalıcı hafıza (CLAUDE.md, HANDOFF.md, ROADMAP.md).

## Fikir havuzu

- **Eserin Yolculuğu:** çocuğun bir eseri döngüde yol alır (boyadığı araç pistte koşar, diktiği kostümü masal kahramanı giyer), Sanat Duvarı'nda izi kalır.
- **Gölge Parmak:** okuma bilmeyen çocuk 8 sn bekleyince yarı saydam bir el sıradaki adımı nazikçe gösterir; yazı yok, ses isteğe bağlı.
- Aile anlat-çiz için iki kişilik "sıra sende" geçişi; ebeveyn telefonunu ikinci tuval yapma.
- Kardeş profili arası "hediye çizim" gönderme (cihaz içi).
- Mevsim ve bayramlara göre haritada sakin süslemeler (geri sayım olmadan).
- Teraryumda çocuğun boyadığı canlıların gece uyuması (akşam ritüeline bağlanır).
