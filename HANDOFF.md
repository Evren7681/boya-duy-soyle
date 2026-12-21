# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-21.76` (Duygular ekranı tek seçici: Duygu Pusulası); 2026-12-21'de yayınlandı, 48 dosya md5 eşleşti |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-21.77` (Sprint 8: Hazinem, ayarlar katlanır, Aile Masal Sesi, Haftalık Mektup, mağaza öncesi kontrol) |
| **`main` üzerinde** | `.77` (93 test) |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **`.77` Sprint 8: "Toparla ve hafiflet"**
   - **Hazinem:** Sanat Duvarı'nın "Çıkartmalarım" sekmesi artık "💎 Hazinem": yıldızlar, iyilik yaprakları/meyveleri/sakinlik çiçekleri/kuşlar, açılan sandıklar,
     saklambaçta bulunanlar ve usta damgaları tek yerde, çıkartma panosu hemen altında. 3–4 yaşta rakam yok (simge tekrarı), "kaç kaldı" sayacı yok.
   - **Ebeveyn ayarları katlanır:** bölüm başlığına dokununca açılır; Çocuk ve Ekran süresi açık başlar; bölüm kısayolu (sgNav) bölümü açar.
     Testler için `tests/anasayfa.cjs` kapalı bölümdeki öğeye dokunmadan önce başlığı açar (ebeveynin yapacağı gibi).
   - **Aile Masal Sesi (öneri A):** Kayıt Stüdyosu'nda "📖 Masal oku": masal seç → sayfa sayfa kaydet; masal açılınca o sayfalar aile sesiyle okunur
     (klasik masallar sayfa metnini `sayTr` ile okuyor, kayıt aynı anahtarla eşleşiyor).
   - **İkizlerin Haftalık Mektubu (öneri B):** pazar (mektup okunmadıysa pazartesi) ana ekranda, geçen hafta etkinlik varsa: kaç gün oynadı, kaç resim,
     saklambaç, usta damgası ve haftanın 4 kelimesi (dokununca İngilizcesi); sesli; haftada bir kez; ebeveyn panelinde de var. 3–4 yaşta rakamsız.
   - **Mağaza öncesi:** `docs/MAGAZA-HAZIRLIK.md` (Google Play Veri güvenliği + Aileler, App Store Kids yanıt taslağı); `tests/magaza-hazir.cjs`
     (dış kaynak / analitik / reklam izi yok, bulut kapalı, gizlilik metni mikrofon + cihazı anlatıyor, çocuk ekranında dış bağlantı yok).
     Gizlilik metninde **8 yer tutucu** duruyor (ad/unvan, adres, e-posta, e-posta hizmeti, tarih, süre, KVKK adresi): kullanıcı verecek; `MAGAZA=1` ile test hata verir.
   - **İlk açılış hafifletme yapılamadı:** değişken adı kısaltma yalnız %4 kazandırdı ve dağıtım testinin iç işlevlere erişimini bozduğu için geri alındı;
     Meslek paketlerini (13, 15) gecikmeli yüklemek Masallar rafı ve oyun listesinin açılış kaydına bağlı. Dosyaların çoğu SVG çizim ve metin; gerçek kazanç
     ancak app.js'in bölünmesi ve paket verilerinin ekran ekran ayrılmasıyla gelir (sıradaki önerilerde). Sıkıştırılmış ilk indirme ≈ 640 KB.
   - Yeni testler: `hazinem-ayar`, `aile-masal-sesi`, `haftalik-mektup`, `magaza-hazir` (93 test).
1. **`.76` Duygular ekranı tek seçici (kullanıcı kararı: Duygu Pusulası kalsın)**
   - Eski 6 yüzlü "Bugün nasıl hissediyorsun?" seçicisi, nefes daveti kartı ve "Balon nefesi" düğmesi gizlendi; başlık artık pusulanın üstünde.
   - Pusula seçimi günlük duygu kaydını da yapıyor (`EC2F`: mutlu/üzgün/kızgın/korkmuş/heyecanlı → happy/sad/angry/scared/surprised).
   - Nefes balonu ya da gökkuşağı bitince "Şimdi nasılsın? Pusulaya dokun." (`ecAfter`); sonraki seçim önce → sonra kaydı (`P.feelLoop`):
     iyi hissediyorsa "Nefes iyi geldi! Önce …, şimdi …", değilse şefkatli cümle ve araç yeniden açılır.
   - `ergonomi-duygu` testinin duygu bölümü pusulaya göre yeniden yazıldı (amaç aynı).
1. **`.75` Sprint 7: "Sadeleştir ve birleştir"** (6 gözlü tarama sonrası, yeni oyun özelliği yok)
   - **Tek ev:** her çocuk ekranının sol üstündeki düğme artık "🏠 Ana ekran" (`data-go="home0"` → `homeScr()`); eskiden "Harita" yazıp haritaya götürüyordu.
     Harita yalnız Kasaba kapısından (ya da ebeveyn "açılış: harita" seçtiyse) açılır.
   - **3–4 yaş:** sayfa yana taşmıyor (`.scr{overflow-x:clip}`), haritada kilit simgesi yok (durak yalnız soluk), Boya ekranında ⚙️ / 🔒 / ★ sayacı yok
     (ebeveyn köşesi ana ekranda), Atölye ipucu paragrafı ve Değerler açıklamaları gizli, Duygular düğmeleri 96 px, Dinle kartındaki yapışık yazı düzeldi.
   - **5–7 yaş:** Oyunlar grupları tek sıra, yana kayan raf (ekran ~4 telefon boyundan kısaldı); uzun masal başlıkları 2 satırda kısalır.
   - **Yeni çıkartma:** yazılı baloncuk yerine sağ üstte resimli rozet + yıldız sesi (ekran okuyucuya adı).
   - **Kayıt Stüdyosu (öneri A, ebeveyn paneli):** `audio/manifest.json`'dan öncelik sırasıyla cümleler (rehber → övgü → uyku → oyun arkadaşı); Türkçe / İngilizce;
     Kaydet (en çok 20 sn) → Dinle → Sil; ilerleme çubuğu. Kayıt IndexedDB'de (`vr|<anahtar>`) ve uygulama o cümleyi hemen kayıttan çalar (`VOXL`, `voxHas`).
     "Kayıtları indir (.zip)" → `<audio_id>.<dil>.webm`; `tools/ses-ice-aktar.mjs` artık webm / m4a / ogg / wav alır ve ffmpeg ile mp3'e çevirir (sessizlik kırpılır).
   - **Aile Deneme Kartı (öneri B, ebeveyn paneli):** son 7 günde ekranlarda geçen süre ve açılış sayısı, hiç açılmayan kapılar, son oturumun bittiği ekran; yalnız cihazda.
   - `kayit.js` yeni modül (BDS_APP köprüsü). Yeni testler: `kayit-studyo` (sahte mikrofonla gerçek kayıt, çalma, zip, ffmpeg içe aktarma), `sadelik`.
   - **Yapılmayanlar (bilerek):** ebeveyn ayarlarının katlanır yapılması (20+ test ayarlara doğrudan erişiyor; ayrı bir turda testlerle birlikte);
     app.js bölme denemesi; gizlilik metnindeki `[iletişim adresi]` (adresi kullanıcı verecek).
1. **`.74` Sprint 6: "Büyüyen meydan okuma"**
   - **Kendiliğinden ayarlanan zorluk** (`bakim.js` `zorluk/secenek/ipucu`): Kuaför, Garaj ve Pist'te her adımın ilk denemesi kaydedilir (`P.zor`). Son 8 denemede
     ≤ %50 → bir basamak kolay (daha az seçenek, ilk yanlışta doğru alet parlar), ≥ %90 → bir basamak zor (3–4 yaşta 3 seçenek, ipucu 3. yanlışta). Çocuğa seviye/puan yok;
     Ayarlar → Çocuk'ta tek satır özet ("Kuaför 3 seçenek (kolaylaştırıldı) …").
   - **Usta Görevleri (5–7 yaş):** ana ekranda kart: Yarış Ustası (garajda yıka → pistte bitir → masal), Moda Ustası (terzide tasarla → resim boya → teraryum),
     Ressam Ustası (resim → teraryum → masal). Adım izleri, ertesi gün kaldığı yerden; bitince "Artık bir ustasın!", altın yıldız çıkartması, albümde usta damgası.
     Olaylar app.js'ten kanca ile (`hooks.ev`: dayDo, finishArt, garaj yıkama, pist bitişi; teraryum ziyareti ekran kancası). 3–4 yaşta kart yok.
   - **Fener Avı (öneri A):** akşam uyku kapısı / ay önce kısa bir fener avı açar: karanlık kasabada parmak fener; ay + iki şey (kedi evin yanında / baykuş ağacın
     üstünde / köpek kapının önünde); yanlış şeyde yalnız adı; bulunamazsa bir süre sonra hafif parlar; günde bir kez, "Uyumaya geç" ile atlanabilir; yer kelimeleri deftere.
   - **Aile Kartpostalı (öneri B):** ebeveyn panelinde son resim + bugünün kelimesi + rehber tek görsel (900×1125 JPEG); telefonun kendi paylaşımı, yoksa indir. Sunucuya bir şey gitmez.
   - **Aralıklı test hatasının kökü** (`nazik`): balon oyunlarında ekranda bazen hiç doğru balon kalmıyordu (çocuk ipucu alamıyordu). `mover` artık doğru balon yoksa sıradakini doğru yapar.
   - **Mimari:** `teraryum.js` (saf modül: süs verisi + sahne SVG'si). Teraryum ekranının davranışı ~36 KB ve çok sayıda iç işleve bağlı olduğu için bu sprintte taşınmadı;
     daha güvenli yol önerisi aşağıda. Kuaför/Garaj/Pist olayları için `bdsEv` + `hooks.ev`.
   - Yeni testler: `zorluk`, `usta-gorev`, `fener-avi`, `kartpostal` (+ birim testte zorluk ve teraryum). Tam takım: 87 test geçti (`aksam-akis` Fener Avı'na uyarlandı).
1. **`.73` Sprint 5: "Ana ekran canlansın, akşam tek akış"**
   - **Canlı ana ekran:** "Günün Macerası" artık çocuğun gerçek sıradaki adımı: akşam uyku → (Zaman Kapısı sabahsa) sabah rutini → yarım kalan resim → tekrar zamanı gelen kelimenin resmi
     → en az gidilen kapı. Önerilen kapı parlar, köşesinde rehberin yüzü; kapılarda iz (3–4 yaş ★, 5–7 yaş "2 masal"). Resim önerisinde şeritte resmin kendisi görünür.
   - **Akşam akışı:** 19:00'dan sonra (ya da sakin modda) ana ekran koyulaşır, ay ve uyku kapısı parlar, şerit "Uyku zamanı! Umi'yi / Babi'yi uyutalım."; tek dokunuşla kapanış:
     rehberi uyut (3 adım) → bugünün kelimeleri → **yeni:** Pipo, Lulu, Toto'ya iyi geceler → görev. Kapanışta ebeveyne "🍽️ Sofra kartı" (ebeveyn kapısı → panel),
     süre dolmadıysa 🏠 ana ekrana dönüş (süre dolduysa görünmez).
   - **Zaman Kapısı (öneri B):** 4 zaman düğmesi sahneyi değiştirir + ikizler selam verir (Good morning / Hello / Good evening / Good night); sabah rutin, gece uyku önerilir.
   - **Saklambaç Kardeşler (öneri A):** günün ilk ana ekranında öbür ikiz ağacın arkasına / bankın altına / kutunun içine saklanır (ucundan görünür). Yanlış yer: "Not here! Look again."
     (puan yok), doğru yer: "Babi is behind the tree!" + kelime deftere (behind/under/in); iki yanlışta ikiz kendisi çıkar; seçili rehbere dokununca yeni tur. Hedefler ≥ 96 px.
   - **Ebeveyn ayarı:** Ayarlar → Çocuk → "Açılış ekranı: Ana ekran / Kasaba haritası" (`P.home0`).
   - **Mimari:** Paket 40–42 kabuğu `app.js`'ten **`kabuk.js`**'e taşındı (ilk bölme adımı). `app.js` sonunda `window.BDS_APP` köprüsü + iki kanca (`hooks.show`, `hooks.wz`);
     kabuk iç işlevlere yalnız bunlarla erişir. Ses listesi `kabuk.js`'teki `KABUK_SES` dizisini okur.
   - **Saat sabitleme:** `tests/serve.cjs` test sürecini ve tarayıcıyı yerel saatin öğlen olduğu saat dilimine alır (TZ ayarı gerekmez; `BDS_SAAT=gercek` ile kapanır);
     belirli saat isteyen testler `page.clock` kullanır (`tests/s5-ortak.cjs`). Tam takım gece saatinde TZ'siz koştu: 83 testten 82'si geçti, `nazik` bilinen aralıklı hata (tek başına 3'te 2 geçti).
   - Yeni testler: `ana-canli`, `aksam-akis`, `saklambac`.
1. **`.72` Yeni uygulama kabuğu (paketler 40–42) + Bobo → Umi, ikiz kardeşi Babi** (zip: `paket-40-41-42`):
   - **Ad değişikliği:** bütün metinlerde, seslerde ve paket çıktılarında "Bobo" artık **Umi** (Türkçe ekler ünlü uyumuyla: Bobo'yu → Umi'yi; İngilizce he/his yalnız Umi'yi
     anlatan cümlelerde she/her). Araç: `tools/ad-umi.mjs` (`paket-cevir`, `studio-tara`, `kod-paket-cevir` çıktılarına kendiliğinden uygulanır). Kod adları değişmedi.
   - **Umi & Babi ikiz rehber:** Umi'ye çiçek tokası, Babi'ye (aynı çizimden, biraz koyu tüy) yıldızlı yeşil atkı. Sihirbazın son adımı "Rehberini seç!" (ikisi birlikte; süzme yok),
     ana ekranda da değiştirilebilir. Sesler `guideName()` ile seçilen rehberin adını söyler.
   - **Sinematik giriş (40):** saate göre 4 zaman dilimi (sabah/gündüz/gün batımı/gece) arka planı + amblem + selam, önde Umi & Babi; "Maceraya Başla". Eski Paket 12 açılışı atlanır.
   - **Profil ve kapı (41):** yaş adımında 3–4 ve 5–7 dünya kartları; ebeveyn kapısında fener kilidi (matematik sorusu aynı), ebeveyn panelinde karşılama şeridi; profil avatarları da tanınır.
   - **Canlı Masal Ana Ekranı (42):** yeni açılış ekranı (`#hub`): profil, 4 atmosfer düğmesi, ikiz rehberli kahraman sahnesi, "Günün Macerası", 6 dünya portalı
     (Boyama → Boya, Masallar, Kasaba → harita, Atölyeler, Müzik → Dinle, Uyku → sakin köşe), duygu ve ay widget'ları.
     **Sabit alt çubuk** (Keşfet · Boya · Masallar · Oyunlar · Uyku) yalnız bu 5 ekranda, pencere açıkken gizli. Harita artık Kasaba portalından (ve `#map` bağlantısından) açılır.
   - 3–4 yaşta ana ekran: atmosfer düğmeleri gizli, bütün hedefler ≥ 96 px; süre dolunca ana ekrandan da "Umi'yi Uyut"a geçer (açılışta da).
   - Yeni test `tests/kabuk-40-42.cjs`. Eski testler haritayla açılışı varsayıyordu: ortak yardımcı `tests/anasayfa.cjs` gerektiğinde haritaya/Boya'ya geçer,
     haritayı doğrudan kullanan testlere "Kasaba portalına dokun" adımı eklendi; amaçları değişmedi. 80 test paralel hepsi geçti (`TZ=America/Los_Angeles`), dist + sunucu geçti.
1. **`.71` Stüdyo kod paketleri 37–39 bağlandı** (zip: `paket-37-38-39`), dünya ekranında, Paket 14 karakterleriyle:
   - **Sıcak Fırın ve Pastane (37):** 6 ürün (fırın zili + ürünün hikâye cümlesi), 6 fırıncı aracı; ürün seçiliyken **fırın küreği** "Çın çın! Taze çıktı!" (buhar), kurdeleli kutu arkadaşa hediye, süt sürahisi.
   - **Spor ve Hareket (38):** 6 hareket oyunu (her biri çocuğu hareket etmeye çağırır: pas ver, zıpla, ağaç gibi uza…), 6 güvenli ekipman (su şişesi = "Water break!").
     **Puan ve yarış yok:** 6 oyunun hepsi denenince Dostluk Kupası / Gökkuşağı Madalyası (sırayla), "Everyone played together!".
   - **El Sanatları Masası (39):** origami 3 adımda sesli katlanır (ikiye katla → köşeleri katla → aç), sonunda paketin origami çizimi + katlama ipucu; kağıt tekne deresinde tekne yüzer; 4 güvenli atölye aracı.
   - **6 yeni hikâye** ("Fırın, Spor ve El Sanatları" rafı; toplam 56). Paket metinleri yine **yalnız Türkçe** ve her sayfada 2 seçenek vardı:
     sayfanın ilk seçeneği mini eylem (ve geri bildirimi sürpriz), son sayfanın iki seçeneği karar olarak gösterilir; her sayfaya içerikten kısa İngilizce cümle yazıldı (`W_TALE`).
   - Yeni test: `tests/paketler-37-39.cjs` (79 test; paralelde yalnız bilinen aralıklı `nazik` hatası, `.70` kodunda da 5'te 1 düşüyor). Gündüz saat dilimi: bu tur `TZ=America/Los_Angeles`.
   - `studio-paketler-2.js` 571 KB (gecikmeli). Akşam saatinde açılış testi bir kez 1263 KB ölçtü (masal/oyun ekranı açılışta gecikmeli dosyayı yükletmiş olabilir); tek başına iki saatte de 827 KB. İzlenmeli.
1. **`.70` Stüdyo kod paketleri 31–36 bağlandı** (zip'ler: `paket-31-32-33`, `paket-34-35-36`), hepsi dünya ekranında, Paket 14 karakterleriyle:
   - **Kış Harikalar Diyarı (31):** Kardan Adam Atölyesi: gövde kodda çizildi (paket yalnız aksesuar veriyor), 6 parça tek dokunuşla takılır/çıkar (başta tek parça: bere ya da silindir şapka); 6 kış dostu, 2 ikram, kuzey ışıkları pisti.
   - **Kelebek Çayırı (32):** 6 böcek uçuşur; dokununca Gözlemle & Bırak kavanozuna girer (bilgi + İngilizce adı), "Özgür bırak" ile çayıra döner; akşam sahnesinde ateşböceği parlar; 6 bahçe keşfi.
   - **Oyuncakçı & Masal Şatosu (33):** 4 klasik oyuncak (topaç döner, sallanan at sallanır) + 4 şato öğesi (dost ejderha sabun köpüğü üfler, dilek feneri yükselir), müzik kutusu tınısı.
   - **Güneşli Plaj (34):** Kumdan Kale Atölyesi: 6 parça kale düzenine oturur, tamamlanınca kutlama, "Dalgalar düzlesin" ile yeniden; 6 plaj dostu, 2 ikram.
   - **Pastel Lunapark (35):** önce Altın Bilet, sonra 6 oyun; hepsi denenince peluş yıldız / kurdele ödülü (sırayla). Rüzgâr fırıldağı: "Burnundan yavaşça nefes al... ve üfle!" (fırıldak döner).
   - **Ağaç Ev Kütüphanesi & Dünya Meydanı (36):** kitap, minder, lamba; dönen yerküre sırayla Merhaba / Hello / Konnichiwa / Hola der; 4 dünya dostu.
   - **12 yeni hikâye** ("Kış, Çayır ve Şato" + "Plaj, Lunapark ve Dünya" rafları; toplam 50). Bu paketlerin hikâyeleri **yalnız Türkçe** geldi ve hareket/dost bilgisi yoktu:
     her sayfaya sayfa içeriğinden kısa İngilizce cümle yazıldı (`app.js` `W_TALE`), dost kahraman satırından, hareketler sırayla atanır; seçimlerde "Great choice!" + paketin Türkçe ödül cümlesi.
   - **Ses güvenliği:** bu paketler her seste yeni ses bağlamı açıp 0,7 sn sonra kapatıyordu; ortak bağlama yönlendirildiği için kapatma satırı dönüştürücüde kaldırılır,
     başka bir kapatma kalırsa dönüştürme durur. Test ortak bağlamın açık kaldığını denetler.
   - Yerleşim düzeltmesi: büyük öğe (kardan adam, dönme dolap, oyuncak) olan sahnelerde karakterler sola alındı (öğenin önüne geçmiyorlar).
   - Yeni test: `tests/paketler-31-36.cjs` (78 test paralel hepsi geçti). **Not:** gündüz saat dilimi artık `TZ=Europe/Istanbul` (Honolulu akşama girdi); kalıcı çözüm testlerde saati sabitlemek.
   - `studio-paketler-2.js` 485 KB oldu (gecikmeli). Bir sonraki paket turunda 31+ paketleri üçüncü bir gecikmeli dosyaya ayırmak iyi olur.
1. **`.69` Stüdyo kod paketleri 22–30 bağlandı** (zip'ler: `paket-22-23-24`, `paket-25-26-27`, `paket-28-29-30`), hepsi aynı dünya ekranında, Paket 14 karakterleriyle:
   - **Sabah-Akşam Rutini (22):** saate göre sabah/akşam adımları (banyo / yatak odası sahnesi), her adımda tını + Bobo'nun hareketi + 4 madalyondan ilgilisi; gün içinde yapılan adım işaretli.
   - **Oyun Parkı (23):** noktalı sayı balonları (3–4 yaşta 5, büyüklerde 10) sırayla sayılır; yanlışta "Bu üç. Biri bul!" ve doğru balon parlar. **Şekil bul:** 3–4 yaşta 3, büyüklerde 6 seçenek.
   - **Doğum Günü Şenliği (24):** mumlu pasta üflenir (fanfar, konfeti), yeniden yakılır; 7 parti öğesi karakterleri hareketlendirir.
   - **Doğa Kampı (25):** 8 kamp aracı (tını + hareket), 6 gizli orman hazinesi. **Gökkuşağı Laboratuvarı (26):** 6 hava durumu arkadaşı; iki ana renk karıştırılır ("Red and yellow make orange!"), şemsiye/atkı.
   - **Doğa Pasaportu (27):** 8 pul oyunun içinde kazanılır (çadır, dürbün, ateşböceği, 6 orman hazinesi, gökkuşağı, kar, 3 yeni renk, uçurtma); kazanılmayan pul gri, nerede kazanılacağını söyler. **Uçurtma Tepesi:** uçurtma uçar.
   - **Dinozor Vadisi (28):** 6 dost dinozor ve sevdiği ikram (yanlışta doğrusu parlar); fosil kazısında 6 bulgu. **Masal Treni (29):** vagonları birleştir, tren köprüden geçer; 6 gezi aracı, bilet ve istasyon zili.
     **Bilim Bahçesi (30):** sulama ile tohum → filiz → tomurcuk → ayçiçeği (kalıcı), mıknatıs / prizma (gökkuşağı ışığı) / terazi.
   - **Hikâyeler:** masal rafında 6 aile, 38 canlı hikâye (yeni: Rutin ve Parti 6, Doğa 6, Büyük Keşif 6); her hikâye kendi dünyasının sahnesinde, bitişte o dünyaya dönüş.
   - **Oyunlar listesi:** 16 dünya ayrı "Keşif dünyaları" başlığında, kartlarda paketin kendi çizimi.
   - Düzeltme: gizli hazineler karakterlerin arkasında kalabiliyordu (dokunulamıyordu); artık önde.
   - Yeni test: `tests/paketler-22-30.cjs` (77 test paralel hepsi geçti, gündüz saatiyle); dist, sunucu tamam. Ses listesi 8121 cümle. `studio-paketler-2.js` 317 KB (gecikmeli; açılış bütçesi etkilenmez).
1. **`.68` Stüdyo kod paketleri 16–21 bağlandı** (zip'ler: `paket-16-17-18`, `paket-19-20-21`; `paket-13-14-15` yeniden geldi, `.67`'dekiyle aynı):
   - **Tek "dünya" ekranı** (`#world`, Oyunlar listesinde 6 yeni kart): paketin 16:9 sahnesi + Paket 14 rig'li karakterler (gıdıklanır) + altta büyük resimli düğmeler.
     - **Orman Müzik Grubu (16):** 8 enstrüman; dokununca nota (Web Audio) + sahnedeki çalan karakter dans eder + İngilizce adı. Akşam sakin saatte gece
       sahnesi ve ninni modu. **"Bu Kimin Sesi?":** ses çalar + ipucu; 3–4 yaşta 2, büyüklerde 4 kart; yanlışta "Listen again", doğruda övgü.
     - **Neşeli Mutfak (17):** 12 malzeme (en çok 3) + 4 alet → dostlara ikram; tadım tepkisi (bayıldı / ekşi kıkırdama / sıcak püf / uykulu) karakterin hareketine bağlı; mutfak ↔ piknik.
     - **Kukla Tiyatrosu (18):** perde kapalı açılır, Bobo + dost sahneye çıkar; **Masal Çarkı** kim / nerede / sürpriz seçer, çocuğu anlatmaya davet eder, "Ben anlattım!" övülür.
     - **Güneşli Çiftlik (19):** 8 hayvan (ses tınısı + İngilizce ses taklidi), 4 bakım aracı; hayvanın sevdiği bakım kalpler çıkarır, yanlışta sevdiği bakım parlar (hatasız öğrenme).
     - **Okyanus Altı (20):** 8 yüzen canlı (kabarcık sesi + bilgi), 6 gizli hazine, sandıkta 6/6 kutlama, "yeniden sakla".
     - **Uzay Yolculuğu (21):** 8 gezegen (çan tınısı + bilgi, ziyaret sayacı), roket fırlar, ay arabası zıplar.
   - **Hikâyeler:** masal rafında Meslek (8) + **Şenlik (6, kukla sahnesinde, mini-eylemde sürpriz nesne belirir)** + **Keşif (6, çiftlik/okyanus/uzay sahnesinde)**
     = 20 canlı hikâye; ilgili dünya ekranının altında da kendi hikâyeleri. Oynatıcı tek (Paket 15'inki genelleştirildi).
   - **Ses güvenliği:** paketler tarayıcının ses API'sine doğrudan dokunmaz; dönüştürücü bu ifadeyi uygulamanın tek ses bağlamına yönlendirir, ses kapalıyken çalmaz.
     Denetimdeki `cookie` yanlış alarmı (`"cookie picnic"`) `.cookie` erişimine daraltıldı.
   - **Açılış bütçesi:** 16–21 ayrı dosyada (`studio-paketler-2.js`), yalnız Oyunlar / Masallar / Meslekler ekranında yüklenir; açılış 758 KB (sınır 1000).
   - Düzeltme: hikâye açılırken ilk sayfa iki kez okunuyordu (`.67`'den); konuşma balonu sahnenin üst kenarında artık alta açılıyor.
   - `haklar` testinde "TL" yakalaması Türkçe harfleri tanıyor ("Sü**tl**ü Kurabiye" para birimi değil; tek başına "TL" yine yakalanır).
   - Yeni test: `tests/paketler-16-21.cjs`. 76 test paralel hepsi geçti (gündüz saatiyle); dist, sunucu, çevrimdışı tamam. Ses listesi 7073 cümle.
1. **`.67` Stüdyo kod paketleri 09–15 bağlandı** (zip'ler: `paket-09-10`, `paket-11-12`, `paket-13-14-15`; hepsi `studio-paketler.js`'te, ~380 KB):
   - **09 Magic Loop 2.0:** 12 organik boyama şablonu "Sihirli Bahçe › Masal Dostları" grubunda (5–7 yaş şablonları 3–4 yaşta görünmez);
     **Bobo Renk Zarı** 5–7 yaşta paletin sonunda (uyumlu renk seçer, "Let us try honey yellow!"; 3–4 yaşta palet sade 10 renk kalır).
     **Teraryum 2.0:** 16:9 gündüz sahnesi, akşam sakin saatte alacakaranlık; 3 bakım aracı (sulama kabı, meyve sepeti, rüzgâr çanı) sahnede,
     görünmez dokunma alanıyla (çanın ortası boştu, ıskalanıyordu).
   - **10:** Duygu Pusulası'nda 6 hava durumu madalyonu; ebeveyn panelinde Akşam Sofrası kartı tematik çerçevede; kitap ikonları
     (geri, ebeveyn, çıkartma, ses, teraryum, terzi, garaj) Paket 10 setinden.
   - **11:** Sanat Duvarı › Çıkartmalarım'da **Çıkartma Panom** (24 çıkartma, kazanılan renkli, kilitli olan gri; dokununca adı ya da
     "Not yet. Keep playing!" + Türkçe ipucu) ve **Resimli Sözlük** (12 çift dilli kart). Çıkartmalar oyunun doğal anlarında açılır (ilk boyama,
     ağaç yaprağı, Pipo'ya dokunma, masal bitişi, sulama…). Masal noktasına dokununca eşleşen sözlük kartı 6 sn kenarda görünür.
   - **12:** karşılamada açılış sahnesi, yaş seçiminde 3–4 / 5–7 resimli kartlar, ebeveyn kapısı çerçevesi. **Uygulama ikonu** 1024'lük SVG'den
     üretildi: `npm run ikon` (`tools/ikon-uret.mjs`) → `icon-192/512`, `icon-maskable-512`, Android `mipmap-*` (kare, yuvarlak, uyarlanır ön katman),
     uyarlanır zemin rengi `#F7E9D0`, tüm `drawable*/splash.png` açılış sahnesinden.
   - **13 Meslekler ekranı** (Oyunlar listesinde "Meslekler", `#jobs`): 8 meslek kostümlü Bobo (Veteriner, Pastacı, İtfaiyeci, Astronot, Bahçıvan,
     Kaptan, Orkestra Şefi, Mimar) 4 atölyede (klinik, fırın, uzay istasyonu, kaptan köprüsü) bir dostla. Alet düğmesi Bobo'yu çalıştırır + balon
     + iki dilli cümle; atölye noktaları kelime söyler ve deftere yazar. Cinsiyet etiketi yok.
   - **14 Hareket kiti:** `MOTION_KEYFRAMES_CSS` açılışta bir kez eklenir. Meslek ve hikâye sahnelerindeki rig'li Bobo/Pipo/Lulu/Toto canlı bekler
     (nefes, göz kırpma, kulak, kuyruk); gıdıklama: kulak / baş / karın / alet bölgesi → kıkırdama, zıplama vb. 1,6 sn + balon + ses.
     Kasabadaki dostlar ve ekranlardaki Bobo (rig'siz çizimler) dokununca aynı keyframe'lerle kıpırdar (kendi sesleri/işleri değişmedi).
     Hareket azaltılınca hiçbiri oynamaz.
   - **15 Meslek Maceraları:** masal rafında 8 kapaklı hikâye; canlı oynatıcı aynı atölye sahnesinde 4 sayfa (3–4 / 5–7 yaş metni), her sayfada
     sahneye özel Bobo/dost hareketi, mini-eylem düğmesi (komik sürpriz), 5–7 yaşta son sayfada 2 komik seçim. Bitince İyilik Ağacı yaprağı (günde bir)
     ve altın yıldız çıkartması.
   - Yeni test: `tests/paketler-09-15.cjs`. Ses listesi paket cümlelerini topluyor (6282 cümle).
   - Testler: 75 test paralel hepsi geçti (gündüz saatiyle, aşağıdaki nota bakın); dist, sunucu, birim, çevrimdışı tamam.
1. **`.66` Sprint 4 "Derinlik ve sağlamlık":**
   - **Kuaför bakım zinciri:** ortak modül `bakim.js` (garaj da kullanır). Bobo aleti İngilizce ister (şampuan, duş, saç kurutma makinesi, tarak),
     çocuk dinleyip bulur (3–4 yaşta 2, büyüklerde 4 seçenek; yanlış alet yalnız kıpırdar), sonra saçı ovalar. Adım şeridi cevabı göstermez.
     **Bobo'nun saç tutamlarını boyama:** renkli tutam rengini seç, tutama dokun (3–4 yaşta sahneye dokunmak sıradaki tutamı boyar), "Pink hair!".
   - **Pist:** araç Paket 05 pistinin gerçek yolunu izler (köprü, rampa); varışta kutlama takından konfeti.
   - **Kod toparlama:** paketlerin bağlama tabloları `studio-baglar.js`'te (`window.StudioBag`, salt veri). Bağlama işlevlerinin `app.js`'ten
     çıkması paylaşılan durumun açılmasını gerektiriyor → "app.js'i bölme" adımına bırakıldı. Paket dosyası açılışı yavaşlatmıyor
     (CPU 4×'te fark ölçüm gürültüsü içinde); ertelenmiş yüklemeye gerek görülmedi, sınır testte (`sprint4`) izleniyor. Paket dosyası yoksa eski çizimler çalışır.
   - **Ebeveynin ilk 15 saniyesi:** karşılama kartları artık güven vaadi (Reklam yok, satın alma yok · Takip yok · Sakin oyun); ürün kartları "Neler farklı?"da.
     **Aile paketi bilgi sayfası** (ebeveyn paneli > Plan): ne ücretsiz / ne ücretli / nasıl iptal; düğme yok; ücret bayrağı kapalıyken görünmez.
   - **Dostların Görevi (öneri A):** günün ekran dışı görevini bir dost verir (renk → Lulu, bul → Pipo, diğer → Toto); yapılınca sevinir, kasabada teşekkür eder (bir kez).
   - **Mevsim boyaması (öneri B):** mevsim noktası "boya" düğmesi açar (kışta kardan adam, 23 Nisan balon…); boyanan eser o mevsim kasabada asılı durur, dokununca adını söyler.
   - Testler: yeni `sprint4`; `terzi-kuafor` ve `odak-tanitim` yeni akışa göre (amaç aynı). 74 test; paralelde `nazik` yük altında bir kez düştü
     (.63'te de görülen "hedef balon yok"; tek başına 2/2 geçti). dist, sunucu, birim, axe 0, çevrimdışı tamam.
1. **`.65` Stüdyo kod paketleri 02–08 bağlandı** (zip'ler: `paket-02-03`, `paket-04-05-06`, `paket-07-08`):
   - **Tek çevirici:** `tools/kod-paket-cevir.mjs` (`npm run paketler`) `studio-drops/NN-*` kod paketlerini okur, kodu çalıştırmadan denetler
     (ağ, eval, depolama, DOM, zamanlayıcı yok; `window` yalnız `window.BDS_*` ataması), klasör içi import'ları sıralar ve tek düz dosya üretir:
     **`studio-paketler.js`** (01–08, ~200 KB). Paket 01'in ayrı dosyası (`bobo-pack01.js`) bu dosyaya taşındı.
   - **02 Yaşayan Kasaba:** harita yeni çizimle; `zaman.js` + `sure.js` → sabah / öğle / gün batımı / gece (20:00 sonrası gece; Oyun Güneşi batarken
     gün batımı, bitince gece + uyuyan Bobo). 6 durak (garaj durağı dahil, düğmeler ölçülen kutulara oturur), 5 `sir.js` sırrı (dokununca iki dilli).
   - **03a/03b masal sahneleri:** orman → orman açıklığı, deniz koyu → deniz feneri, çayır → paylaşım pikniği, köy → gökkuşağı köprüsü; 5 uyku masalı
     masal başına bir uyku sahnesinde. Bobo `bobo-slot`'ta, çocuğun eseri `magic-loop-hero-slot`'ta; sahnenin çift dilli noktaları.
     **Dim-to-Sleep:** uyku sahnesinde lamba / yıldız noktasına dokununca ışık kısılır (warm → dim → sleep), "Lights down… sleepy time." Stüdyo resmi olan sahne önce gelir.
   - **04 Terzi:** "Bobo" seçilince Paket 01 Bobo'su; kostümler 5 yuva + ayakkabıya sözleşme sırasıyla oturur (elbise/tunik/tulum, pelerin, cam pabuç/bot,
     taç/çelenk, buket kesede, saç modelleri boyanır); kumaş dokuları (düz, simli, puantiyeli, gökkuşağı). Kuaförde elde tarak, bitince yıldızlı asa.
     Kahraman / tavşan / kedi eski çizimle kalır.
   - **05 Garaj:** 5 araç kartı paketten; yıkarken 3 aşama şeridi (Çamurlu → Köpüklü → Tertemiz); pist köprü + gökkuşağı rampası + kutlama takı,
     5 çift dilli nokta; pistte çocuğun boyadığı/süslediği araç.
   - **06:** İyilik Ağacı 4 evrede büyür (fidan → ışıltılı); yaprak/meyve/çiçek/kuş/sakinleşme damlası yerlerine oturur, rozet ve "yeni" açılışı aynı.
     Nefes Balonu paketin 5,2 sn ritimli sahnesi, Bobo sepette sakin nefes pozunda. Ebeveyn alanında haftalık hatıra kartı 2×2 çerçeveyle,
     yeni **Kartpostal** (son eser) düğmesi; PNG cihazda üretilir.
   - **07:** haritanın üstünde tarihe göre mevsim katmanı (Bahar, Yaz, Sonbahar, Kış; 20–25 Nisan Çocuk Şenliği); mevsimin gizli noktası konuşur.
   - **08:** Pipo (Masal Ağaç Evi), Lulu (Boya Atölyesi), Toto (İyilik Bahçesi) duraklarının yanında; dokununca kısa iki dilli cümleler (her dokunuşta sıradaki),
     akşam/gece uykulu. Sır bulununca Pipo sevinir. 3–4 yaşta görünmez 96 px dokunma alanı.
   - Yeni test: `tests/kod-paketleri.cjs`. `yasayan` ve `kasaba-paket` Paket 1 haritasını (Paket 02 yokken yedek) sınamaya devam eder;
     `masal-uyku` ve `gorsel-gelince` motoru koddaki sahnelerle sınar (paket sahneleri yeni testte). `duvar-agac` yeni ağaçla geçer
     (1. evrede küçük taç için süsler büyütüldü, en yakın süse 44 px içinde dokunma). Ses listesi paket cümlelerini de toplar.
   - Testler: 73 test paralel 8:15 dk hepsi geçti; dist, sunucu, birim, axe 0, çevrimdışı tamam.
   - Bilinen eski durum: geniş ekranda harita kutusunun sağında boşluk (eski haritada da vardı).
1. **`.64` Büyük zip görselleri (drop-01 eksikleri + drop-02 "Uyku Yıldızları"):**
   - Drop-01'in eksik 6 görseli geldi: Ressam Bobo, terzi başlıkları (4 hücre), gökkuşağı çayırı ve alacakaranlık tepesi (Kayıp Gökkuşağı masalı),
     itfaiye boyama sayfası, teraryum süsleri (6 hücre).
   - **Teraryum süsleri artık kutu değil:** tarayıcı ızgara hücrelerinin düz kâğıt zeminini kenardan taşma dolgusuyla saydamlaştırır
     (`cutout`, yalnız teraryum alanı; çizgiyle kapalı açık renkli iç alanlar, ör. bulut, korunur).
   - **Drop-02 Uyku Yıldızları:** yeni `bedtime` alanı. Uyku ritüeli adım düğmeleri resimli: pijamalı Bobo, yıldızlı yorgan, yıldız lamba (okumadan anlaşılır).
     **Yeni uyku masalı "Bobo ve Uykulu Ay Dede"** (5 sayfa, 3. sayfada seçim, değer: huzur): stüdyo masal biçimi (`scenes[]`) tarayıcıda uygulama biçimine
     çevrilir (`studioTale`); aynı sahneyi paylaşan sayfalar kendi dokunma noktalarını gösterir (`page`). Çocuğun eseri yoksa kahraman **Yıldız Roketi** SVG'si
     ("senin kahramanın" denmez). Gouache yatak odası 20 masalın `starlight_bedroom` sahnesine de geldi (drop-02-bobo-sahneler'in beklediği yuva).
   - **Akşam sakin saatte teraryum gece bahçesi:** gökyüzü lavanta geceye döner, güneş hilal ay olur, yıldızlar parlar; süsler gece karşılıklarına döner
     (uyuyan baykuş, yıldız fener, ateşböceği kavanozu, gece çiçekleri), dokununca İngilizcesi söylenir.
   - Yer bekleyenler: uyku setinden peluş ayı ve uyku bandı, Yıldız Roketi boyama sayfası (garajda roket araç yok). Yeni test: `tests/uyku-yildizlari.cjs`.
1. **`.63` Paket 01 "Bobo İfade & Eylem Kütüphanesi"** (`studio-drops/01-bobo-duygu-ve-pozlar/`):
   - Paketin ES modülleri okunup denetlendi (yalnız SVG metni üretiyor) ve `tools/bobo01-cevir.mjs` ile düz betiğe çevrildi: **`bobo-pack01.js`**
     (üretilen dosya, elle değiştirme; `npm run bobo01`). Test, dosyanın kaynakla aynı olduğunu da denetler. `studio-tara` bu kod paketini hata saymaz.
   - Kod Bobo'su artık paketten çizilir (stüdyo resmi gelirse yine o önce). Ekran bağları: harita karşılaması `idle_wave` · sır bulununca `curious_peek`
     · boyama bitince `proud_clap` (elde fırça) · ipucunda `gentle_help` · canlanmada `happy_jump` · yeni renk karıştırınca `surprised`
     · İyilik Ağacı'na yaprak/kuş/çiçek (günlük görev dahil) eklenince köşede `celebrate_dance` (sakinleşme çiçeğinde `breathing_calm`)
     · Nefes Balonu sırasında `breathing_calm` · Oyun Güneşi batarken `sleepy_yawn`, bitince `sleeping_blanket`
     · uyku ritüelinde Bobo esner → pijamayı giyer (`pajama_ready`) → yorganda uyur.
   - **5 eşya yuvası:** Bobo'nun Dolabı'nda "Bobo'nun eşyaları" rafı (12 eşya, kilit yok, 96 px; eşyanın İngilizce adı söylenir ve kelime defterine
     "duyuldu" yazılır). Eski dolap şapkası/atkısıyla aynı yuvaya çakışmaz. Seçilmemiş yuvalar bağlama göre dolar: uykuda başlık, pijamada yıldız yastık,
     alkışta fırça. **Kese:** kese eşyası seçilmemişse çocuğun son boyadığı eser Bobo'nun cebinden bakar (uykuda ve nefeste yok).
   - Paket 1'in eski seçimleri taşınır: sihirbaz şapkası ve güneş gözlüğü (pakette karşılığı yok) rafta duruyor ve dolap çizimiyle aynı yuvaya oturur;
     pelerin, uyku başlığı, bere vb. paketteki eşdeğerine geçer.
   - Hareket azaltılınca nefes/kulak/göz kırpma animasyonu kapalı. Yeni test: `tests/bobo-paket01.cjs`.
2. **`.62` Sprint 1 "Sağlam temel":**
   - **Hak ve bayrak katmanı** (`haklar.js`): ücret bayrağı kapalı. Açılırsa premium içerik çocuğa "kilitli" diye gösterilmez, listelerden
     sessizce çıkar; aile paketi hakkıyla geri döner. Test, çocuk ekranlarında fiyat/satın alma/abonelik sözü olmadığını denetler (`tests/haklar.cjs`).
   - **Görsel yuva kaydı:** `npm run studio:durum` 28 yuvayı listeler (2 stüdyo, 22 bekliyor, 4 yedek çizim); paket sözleşmesi şablonu
     `studio-drops/SOZLESME-SABLONU.md` (`tests/yuva-durum.cjs`).
   - **Boyama araçları 3–4 yaş:** 96 px; tablette Geri al, Silgi, Baştan; dar telefonda Geri al + Silgi (Baştan sığmıyor). Damga ve Doku
     boyamada 5 yaştan itibaren (3–4 yaş damgaları Serbest Çiz'de duruyor). Kısa telefonda tuval en az 260 px'e küçülür ki oklar ve kelime kartı örtülmesin.
   - **Garaj bakım zinciri:** köpürt (sünger) → durula (su) → kurula (havlu, yeni: su damlaları) → tamir (anahtar). Her adımda Bobo aleti
     İngilizce sorar ("Find the towel!"); çocuk dinleyip doğru aleti bulur (3–4 yaşta 2, büyüklerde 4 seçenek); yanlış alet yalnız kıpırdar,
     ipucu verir. Adım şeridi cevabı göstermez. Üst üste binen lekelerde süngerin işlemediği hata da düzeltildi.
   - **Gölge Parmak** (öneri): mevcut "Bobo'nun İşaret Parmağı" genişledi: 3–4 yaşta 8 sn boşta kalınca yarı saydam el sıradaki adımı gösterir;
     garajda cevabı değil "bir daha dinle"yi gösterir (`tests/golge-parmak.cjs`).
   - **Eserin Yolculuğu** (öneri): Sanat Duvarı'nda eserin gittiği yerler küçük pullarla: 🏁 pist, 🌿 teraryum, 📖 masal (`tests/eser-yolculugu.cjs`).
3. **Belge turu:** kalıcı hafıza (CLAUDE.md anayasa, HANDOFF.md, ROADMAP.md).

## Testler (`.67`)

- **Saate bağlı testler:** akşam 19:30'dan sonra (sakin saat) `duyulan`, `bobo-paket01`, `kasaba-paket` gece görünümünü gördüğü için düşer
  (`.66` kodunda da aynı). Gündüz saat dilimiyle çalıştır: `TZ=Pacific/Honolulu npm run -s test:paralel`. İleride testler saati sabitlemeli.

- 71 test, paralel 8:02 dk hepsi geçti; test:dist, test:server, birim, axe 0, çevrimdışı denetim tamam.
  `kasaba-paket` ve `varlik` yeni Bobo çizimine göre güncellendi (amaç aynı: kod Bobo'su, dolap eşyası, bozuk pozda yedek).
- Önceki notlar: 70 test. Paralel koşularda her seferinde farklı tek bir test zaman aşımına düşebiliyor (`kasaba-paket`, `oyunlar`; tek başına her biri geçiyor;
  `kasaba-paket` değişiklikler olmadan da aynı). Bu makinenin yüküyle ilgili; izlenmeli.
- `tests/firca.cjs` (çizim hızı) bu makinede sınırda; `.60`'ta da öyleydi.

## Açık eksikler

- **Eski dal:** `yama/61-buyuk-parmak` GitHub'da duruyor (PR #1 ile birleşti, gereksiz). Yayın yapan oturum silme iznine sahip değil (403); GitHub'dan elle silinebilir.
- **Zip devrinde dikkat:** `package.json` `scripts.test` satırı elle birleştirilirken bozulmuştu (yinelenen, `&&`'siz komutlar); yeni test eklerken listeyi kontrol et.
- **Gizlilik metni:** `index.html` içindeki gizlilik bölümünde `[iletişim adresi]` yer tutucusu duruyor; mağaza öncesi doldurulmalı (kullanıcı verir).
- **Mimari:** `app.js` ~660 KB tek blok; bölme Faz 1'de.
- **İçerik dengesi:** 5 şarkı, 6 dinleme hikâyesi, 11 konuşma kartı.
- **Token:** ikinci hesabın Cloudflare token'ına hesap sunucusu için ileride D1 Edit izni eklenmeli.

## Görsel paketleri (`src/assets-pack/studio-drops/`)

`npm run studio:durum` ile güncel liste. Özet: `drop-01` bağlı (garaj itfaiye SVG'si + kayıp gökkuşağı masalı), `drop-02` bekliyor
(10 Bobo pozu, 6 masal sahnesi; `SARTNAME.md`), terzi aksesuarları yedek çizimle. Yeni paket: `SOZLESME-SABLONU.md` → `INTEGRATION_CONTRACT.md`.
Kod paketleri `01`–`39` bağlı: `studio-paketler.js` (01–15) + `studio-paketler-2.js` (16–39, gecikmeli) (`npm run paketler`); uygulama ikonu `npm run ikon`.

**Bekleyen (kullanıcının getirdiği büyük zip `tum-paketler_3`, henüz işlenmedi):** `drop-01-bobo-hepsi` içinde eksik 6 görsel
(ressam Bobo, terzi seti, gökkuşağı çayırı, alacakaranlık koyu, itfaiye çizgisi, teraryum öğeleri), yeni `drop-02-uyku-yildizlari`
(uyku görselleri + yeni masal + yıldız roket), `ART_BIBLE.md`, `STUDIO_MANIFEST.md`, `CLAUDE_CODE_MASTER_PLAN.md`. Kullanıcı onayıyla işlenecek.

## Sıradaki önerilen tur (öneri)

- **Yeni (.74 sonrası):** (1) **app.js bölme için güvenli yol:** dış `{…}` bloğu kaldırılırsa üst düzey `const`/`function`lar sıradan betikler arasında paylaşılır;
  o zaman ekranlar köprü yazmadan dosyalara bölünebilir (testlerin `}` değiştirme kalıbı `window.__t` için ayrıca uyarlanmalı). Önce bunu küçük bir denemeyle doğrula.
  (2) Usta Görevlerine yeni görevler (Müzik Ustası, Masal Ustası) ve ebeveyn panelinde "bu hafta tamamlanan görevler"; (3) Saklambaç'ı kasaba haritası ve masal sahnelerine taşı; Babi için 2–3 poz (stüdyo paketi isteği).
1. **app.js'i bölme 1. adım:** ekran kayıt defteri + paylaşılan durum için küçük bir köprü (`P`, `guide`, `say`…); ardından paket bağlama işlevleri `studio-baglar.js`'e.
2. **Yaşa göre otomatik zorluk:** kuaför/garaj/pist seçenek sayısı ve ipucu sıklığı çocuğun başarısına göre sessizce ayarlansın (`bakim.js` üzerinden).
3. **Akşam ritüeli tek akış:** Umi'yi Uyut + Sofra Kartı + bugünün kelimeleri + dostların uykulu iyi geceleri.
