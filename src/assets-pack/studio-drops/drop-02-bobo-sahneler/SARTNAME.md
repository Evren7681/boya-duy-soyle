# drop-02 şartnamesi: Bobo pozları + masal sahneleri

Bu klasöre aşağıdaki dosyaları **aynı adlarla** bırak, sonra `npm run studio` (ya da `npm run build`) çalıştır.
Önizleme: `node tools/studio-onizle.mjs` → `studio-onizleme.html` (gelen / bekleyen / hatalı yuvalar).
Bir dosya gelmezse uygulama koddaki SVG çizimini kullanmaya devam eder; eksik dosya yalnız "bekleniyor" uyarısıdır.
Kod dosyası (`.js`, `.mjs`) **alınmaz**; dizini araç üretir.

## Ortak kurallar (hepsi)

- Sıcak, yumuşak, elle boyanmış çocuk kitabı çizgisi; kalın, yuvarlak kontur (#3D322C tonunda); doygun ama göz yormayan renkler.
- Yazı, harf, rakam, logo, filigran **yok** (3–4 yaş okumaz; metni uygulama söyler).
- Korkutucu, keskin, karanlık öğe yok. Cinsiyet kalıbı (pembe/mavi ayrımı, "kız/erkek" eşyası) yok.
- Başka uygulamaların karakter, sahne ya da tarzının kopyası yok; Bobo yalnızca bizim Bobo'muz (yuvarlak, bal rengi ayıcık).
- En çok 3 MB; PNG/JPG/WebP. Araç WebP'ye çevirip küçültür.

## A. Bobo pozları (10 dosya): `bobo_<poz>.png`

| Dosya | Poz | Ne anlatır |
|---|---|---|
| `bobo_idle_wave.png` | idle_wave | Ayakta, tek el sallıyor, gülümsüyor |
| `bobo_happy_jump.png` | happy_jump | İki ayak yerden kesik, kollar yukarı |
| `bobo_curious_peek.png` | curious_peek | Hafif eğilmiş, merakla bakıyor |
| `bobo_proud_clap.png` | proud_clap | Alkışlıyor, gözler kısık, gururlu |
| `bobo_thinking.png` | thinking | Pati çenede, düşünüyor |
| `bobo_surprised.png` | surprised | Ağız "o", kaşlar yukarı (korku değil, şaşkınlık) |
| `bobo_gentle_help.png` | gentle_help | Elini uzatıyor, yardım ediyor |
| `bobo_celebrate_dance.png` | celebrate_dance | Tek ayak üstünde dans |
| `bobo_sleepy_yawn.png` | sleepy_yawn | Esniyor, gözler yarı kapalı |
| `bobo_sleeping_blanket.png` | sleeping_blanket | Battaniyeye sarılı uyuyor |

- **Kare 1:1**, en az 640×640, **şeffaf zemin** (PNG). Gölge, zemin, sahne yok.
- Bobo ortada; baş üst %15–20'de, ayaklar alt %90 çizgisinde (karakter sayfasındaki oran). Uygulama şapka/gözlük/atkıyı aynı noktalara üstten çizer: **aksesuar çizme**.
- Dokunma noktası yok (`hotspots: []`).

## B. Masal sahneleri (6 dosya): `scene_<sahne>.jpg`

| Dosya | Sahne | Dokunma noktaları (kelime) |
|---|---|---|
| `scene_sunny_meadow.jpg` | Güneşli Çayır ve Piknik Tepesi | sun · tree · butterfly |
| `scene_whispering_forest.jpg` | Fısıldayan Orman ve Mantar Patikası | mushroom · owl · leaf |
| `scene_starlight_bedroom.jpg` | Yıldızlı Uyku Odası (uyku sahnesi, loş-sıcak) | moon · lamp · teddy bear |
| `scene_rainbow_village.jpg` | Gökkuşağı Kasaba Meydanı | rainbow · house · fountain |
| `scene_ocean_cove.jpg` | Sakin Deniz Koyu ve Deniz Feneri | lighthouse · boat · shell |
| `scene_cloud_observatory.jpg` | Bulutların Üstündeki Gözlemevi (uyku sahnesi) | telescope · star · cloud |

- **16:9**, en az 1600×900, dolu zemin (JPG).
- **Boş bırakılacak alan:** alt yarıda soldan %20–45 (Bobo) ve %55–80 (çocuğun kahramanı) arası düz zemin olsun; buraya nesne koyma.
- Dokunma noktalarının yerleri `drop.json`'da yüzdeyle verildi (kenarlarda ve üst bantta). Nesneyi o noktanın çevresine,
  en az ekranın %10'u büyüklüğünde çiz ki 3 yaş parmağı rahat bulsun. Yer değişirse `drop.json`'daki yüzdeyi güncelle.

## C. drop-01'den hâlâ bekleyen 6 dosya (o klasöre bırakılır)

`src/assets-pack/studio-drops/drop-01-bobo-hepsi/` içine:

| Dosya | Yuva | Not |
|---|---|---|
| `bobo_painter_pose.jpg` | bobo.painter_wave | Ressam Bobo, bere + fırça; 1:1 |
| `tailor_dressup_set.jpg` | tailor.accessories_2x2 | 2×2 ızgara: ressam beresi, çiçekli taç, astronot kaskı, uyku başlığı; her hücre ortada tek eşya |
| `story_rainbow_meadow.jpg` | scene.rainbow_meadow | 16:9; bulut, elma ağacı, kır çiçekleri |
| `story_twilight_cove.jpg` | scene.twilight_rainbow_hill | 16:9; ay, gökkuşağı, fener |
| `garage_firetruck_lineart.jpg` | garage.firetruck_lineart | 1:1, beyaz zemin, yalnız kontur (boyama sayfası) |
| `terrarium_town_elements.jpg` | terrarium.elements_3x2 | 3×2 ızgara: mantar ev, gökkuşağı bulutu, elma ağacı, rüzgâr çanı, kır çiçekleri, gölet |

Izgara sayfalarında her hücre eşit boyda olmalı; araç hücreleri dokunma noktasına göre keser.
