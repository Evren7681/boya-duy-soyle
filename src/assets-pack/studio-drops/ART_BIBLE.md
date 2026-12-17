# Boya · Duy · Söyle — Değişmez Sanat İncili (ART BIBLE)

> **Kalıcı Hafıza Dosyası — Her yeni Studio Drop turundan önce mutlaka okunur.**
> Tüm karakterler, sahneler, kıyafetler, araçlar ve arayüz süslemeleri aynı resimli çocuk kitabı çizerinin elinden çıkmış gibi %100 tutarlı olmak zorundadır.

---

## 1. Estetik Dil ve Çizim Tekniği
- **Sanat Akımı:** Modern Avrupa resimli çocuk kitabı (Storybook) estetiği; sıcak guaj ve yumuşak suluboya geçişleri, hafif soğuk baskı kâğıt greni (paper grain), katmanlı derinlik.
- **Vektör / SVG Kuralları:**
  - Kaba geometrik `<circle>` / `<polygon>` yığınları kesinlikle yasaktır; tüm formlar organik **cubic bezier (`C` / `Q`)** eğrileriyle çizilir.
  - Kontur rengi sert siyah (`#000000`) veya eski lacivert (`#24305E`) değil, daima sıcak koyu kahve **`#3D322C`** olmalıdır.
  - Tüm konturlarda **`stroke-linecap="round"`** ve **`stroke-linejoin="round"`** kullanılır.
  - Her SVG dosyası `<defs>` içinde tutarlı **`linearGradient`**, **`radialGradient`** ve hafif suluboya/kâğıt dokusu veren **`<filter id="paper-grain">`** tanımını taşır.
- **Raster (PNG/JPG) Üretim Kuralları:**
  - İzole karakter ve aksesuarlar düz sıcak krem (`#FFFDF7`) zemin üzerinde geniş kenar boşluğuyla merkezlenir.
  - 16:9 masal arka planlarında karakter (`bobo-slot`) ve çocuk eseri (`magic-loop-hero-slot`) alanları bilinçli olarak ferah ve boş bırakılır.

---

## 2. Sakin Teknoloji (Calm Tech) Renk Paleti

### A. Gündüz Paleti (Ana Palet)
| Token | Türkçe Adı | Hex | Kullanım Alanı |
| :--- | :--- | :--- | :--- |
| `--bg-cream` | Sıcak Krem | `#FFFDF7` | Sayfa zemini, bulutlar, Bobo karnı ve kulak içi |
| `--ink-brown` | Yumuşak Koyu Kahve | `#3D322C` | Tüm organik konturlar, göz bebekleri, başlıklar |
| `--coral` | Terakota Mercan | `#E07A5F` | Vurgu, ressam beresi, itfaiye, sıcak detaylar |
| `--sage` | Adaçayı Yeşili | `#81B29A` | Tepeler, yapraklar, pijama çizgileri, fular |
| `--sky` | Yumuşak Gök Mavisi | `#6BA3BE` | Gökyüzü, pencereler, gölet, astronot kaskı |
| `--honey` | Bal Sarısı | `#F2CC8F` | Güneş, yıldızlar, fener ışığı, fırça ucu |
| `--lavender` | Yumuşak Lavanta | `#B8A1D9` | Çiçekler, sihirli parıltılar, akşam geçişi |

### B. Akşam Sakin Modu / Uyku Masalları Varyantı
| Token | Türkçe Adı | Hex | Kullanım Alanı |
| :--- | :--- | :--- | :--- |
| `--night-cream` | Ilık Ay Kremi | `#F6F0E6` | Gece kart zemini, ay ışığı parıltısı |
| `--twilight-lav` | Alacakaranlık Lavantası | `#9C87C2` | Gece gökyüzü üst tonu (korkutucu siyah yok) |
| `--twilight-sky` | Sakin Gece Mavisi | `#557E99` | Pencere ve gece göleti tonu |
| `--lamp-glow` | Sıcak Fener Sarısı | `#F2CC8F` | Gece lambası ve ateşböceği ışığı |
| `--sleep-sage` | Uyku Adaçayı | `#6B9982` | Gece tepeleri ve sakin çayırlar |

---

## 3. Ana Maskot Kimliği: Bobo (Yavru Kanguru)
- **Yaş & Karakter:** 5–6 yaşlarında meraklı, sıcakkanlı, nazik ve cesaretlendirici yavru kanguru.
- **Kürk & Anatomi:**
  - Ana kürk: Tarçın-kehribar geçişi (`#E39B5A` → `#C97A3D`), hafif yanak pembesi (`#EE9A82`, `opacity: 0.42`).
  - Karın kesesi (pouch), ağız çevresi ve kulak içi: Sıcak krem (`#FFF4E0` → `#F7E3C3`).
  - Gözler: İri, sıcak kestane kahvesi (`#4A3528`), üst sol ana ışık noktası + alt sağ minik parıltı (asla boş siyah nokta değil).
  - Burun: Küçük yuvarlak koyu kahve burun (`#3D322C`), sıcak gülümseme çizgisi.
  - Kuyruk: Dengeli, yumuşak kıvrımlı tarçın kuyruk.
- **Ortak `viewBox` ve 5 Ankraj Katmanı (Zorunlu):**
  - Tüm Bobo SVG pozları **`viewBox="0 0 400 400"`** oranında ve aynı taban çizgisinde (`baselineY = 352`, `centerX = 200`) hizalanır.
  - Kıyafet, Terzi & Kuaför (Paket 04) ve Magic Loop sürprizlerinin kaymadan oturması için her Bobo SVG'sinde şu 5 ankraj katmanı sabit koordinatlarla tanımlanır:
    - `<g data-slot="outfit" data-anchor="200,255">` (pijama, elbise, pelerin, önlük)
    - `<g data-slot="pouch" data-anchor="200,276">` (kanguru kesesinden başını uzatan sürpriz dost/boya kalemi)
    - `<g data-slot="neck" data-anchor="200,210">` (fular, kolye, yaka)
    - `<g data-slot="head" data-anchor="200,118">` (bere, taç, kask, saç modeli, uyku başlığı)
    - `<g data-slot="hand" data-anchor="136,246">` (fırça, yıldız yastık, fener, büyüteç, balon ipi)

---

## 4. Kesin Yasaklar
1. **3D Plastik / Oyuncak Parlaması:** Yapay specular highlight ve plastik Pixar/Blender render görüntüsü yasak.
2. **Göz Yoran Neonlar & Korkutucu Karanlık:** Tam siyah gölgeler (`#000`), aşırı doygun neon tonlar ve ürkütücü gece sahneleri yasak.
3. **Kaba Geometrik SVG:** Düz daire + üçgenden oluşan ilkel vektör çizimleri yasak.
4. **Görsel İçi Metin:** İllüstrasyonların içine gömülü rastgele harf, etiket veya bozuk yazı yasak.
5. **Telif & Kalıp Yargılar:** Telifli karakter benzerliği ve cinsiyetçi etiketleme ("kız/erkek oyunu") kesinlikle yasak.

---

## 5. Claude Code Teslim Paketi Standardı
Her paket klasörü (`src/assets-pack/studio-drops/<paket-kodu-ve-adi>/`) mutlaka şu 3 zorunlu dosyayı içerir:
1. **`manifest.json`** — `fileName`, `assetSlot`, `aspectRatio`, `ageMode` (`all | 3-4 | 5-7`), `hotspots` (`id`, `xPercent`, `yPercent`, `wordEn`, `wordTr`) ve animasyon `pivot` noktaları.
2. **`INTEGRATION_CONTRACT.md`** — Claude Code'un hangi ekrana/modüle nasıl bağlayacağını anlatan kısa ve net teknik sözleşme.
3. **`preview.html`** — Sunucu gerektirmeyen, sıcak krem / akşam modu / mobil oran (`390px`) önizlemeli canlı galeri.
