# Stüdyo görselleri (Google AI Studio vb.)

Ürettiğin görselleri bu klasördeki alt klasörlere bırak, sonra:

```
npm run studio
```

Araç görselleri doğrular, küçültür, WebP'ye çevirir ve `studio/` klasörüyle `studio-manifest.js` dizinini üretir.
`npm run build` bunu kendiliğinden de çalıştırır. Bir görsel yoksa ya da bozuksa uygulama koddaki çizimi kullanır.

## Klasörler ve adlar

Dosya adı = kimlik. Yalnız küçük harf, rakam, `-` ve `_`. Türler: `.png`, `.jpg`, `.webp`, `.svg` (en çok 3 MB).

| Klasör | Ne | Ölçü | Zemin | Geçerli adlar |
|---|---|---|---|---|
| `bobo/` | Bobo pozları | kare (1:1), 640 px'e küçültülür | şeffaf | `idle_wave`, `happy_jump`, `curious_peek`, `proud_clap`, `thinking`, `surprised`, `gentle_help`, `celebrate_dance`, `sleepy_yawn`, `sleeping_blanket` |
| `scene/` | Masal sahneleri | 16:9, 1600×900'e küçültülür | dolu | `sunny_meadow`, `whispering_forest`, `starlight_bedroom`, `rainbow_village`, `ocean_cove`, `cloud_observatory` |
| `tailor/` | Terzi vitrin görselleri (sonraki sprint) | 3:4 | şeffaf | serbest |
| `garage/` | Garaj vitrin görselleri (sonraki sprint) | 400:210 | şeffaf | serbest |
| `map/`, `ui/` | Harita yapıları, genel görseller (sonraki sprint) | serbest | | serbest |

Örnek: `bobo/thinking.png`, `scene/ocean_cove.jpg`.

## Dikkat

- **Bobo**: karakter 320×320'lik karakter sayfasındaki oranla ortada dursun (baş üstte, ayaklar altta). Dolaptan kazanılan
  şapka/gözlük/atkı aynı noktalara üstten çizilir. Atkı/aksesuar çizme; uygulama ekler.
- **Masal sahneleri**: Bobo ve çocuğun kahramanı sahnenin üstüne konur. Kahraman yuvalarını (genellikle orta-sol ve
  orta-sağ alt) boş bırak; dokunma noktaları yüzdeyle konumlanır.
- **Boyanabilen parçalar** (kostüm, araç gövdesi) PNG olamaz: renk ve doku bölge bölge verildiği için bunlar SVG kalır.
- SVG'de betik, `on...=` olayı ve dış bağlantı kabul edilmez.
- Aynı kimliğe iki dosya koyma (`thinking.png` + `thinking.webp`).

## Önizleme

`npm run studio:onizle` → `studio-onizleme.html`: her yuva gelen / bekleyen / hatalı olarak, gelen görseller dokunma
noktalarıyla gösterilir. Depodaki `studio/` klasörüne dokunmaz. Sıradaki sipariş: `drop-02-bobo-sahneler/SARTNAME.md`.

## Yuva durumu ve yeni paket

`npm run studio:durum`: uygulamanın tanıdığı her görsel yuvası ve durumu (✅ stüdyo · ⏳ bekliyor · 🖍 yedek çizim).
Yeni paket açarken `SOZLESME-SABLONU.md`'yi `INTEGRATION_CONTRACT.md` adıyla paketin klasörüne koyup doldur.
