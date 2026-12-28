# Studio ZIP şartnamesi (Boya · Duy · Söyle)

Bu belge, Studio'dan gelen görsel paketlerinin (`BDS_assets_S<n>.zip`) uygulamaya **elle ayıklama gerekmeden** girebilmesi için kuralları anlatır.
Kurallara uymayan dosyalar içe aktarılırken reddedilmez, ama raporda **"Studio şartnamesine aykırı"** başlığı altında listelenir.
Sonra elle temizlenmeleri gerekir. Sprint 37'de (S24–S33) bu temizlik yaklaşık 200 dosyada yapıldı.

## 1. Klasör yapısı

```
BDS_assets_S<n>/
  manifest.json
  coloring/<tema>/<zorluk>/<dosya>.svg     ← zorluk: easy | medium | hard
  stickers/   scenes/   characters/   ui/icons/   brand/   style/
```

- Boyama sayfası **mutlaka** tema klasöründe olsun: `coloring/mini_aquarium/easy/octopus_easy.svg`.
  ❌ `coloring/col_mini_aquarium_octopus_easy.svg` (tema klasörü yok; S28–S32 böyle geldi).
- Tema adı küçük harf, rakamsız, alt çizgili: `lighthouse_harbor`. ❌ `coloring_feast_500`, `starlight_festival_1500`.

## 2. Adlar (`word_en`, `word_tr`)

Ad, **çocuğun göreceği ve duyacağı** addır. Kısa, somut, iki dilde eşdeğer olsun.

| Yanlış | Doğru |
|---|---|
| `Happy Watering Can (medium)` / `Mutlu Sulama Kabı (orta)` | `Happy Watering Can` / `Mutlu sulama kabı` |
| `Rainbow Viaduct Bridge Detailed` / `Detaylı Gökkuşağı Tren Köprüsü` | `Rainbow Train Bridge` / `Gökkuşağı tren köprüsü` |
| `1,400 Ocean Star Medal` / `1.400 Okyanus Şölen Madalyası` | `Ocean Star Medal` / `Okyanus yıldızı madalyası` |
| `30th Sprint Festival Cake` | `Festival Cake` |

- Zorluk **yalnız** `difficulty` alanında ve klasör adında olur; ada yazılmaz: `(easy)`, `(medium)`, `detailed`, `simple`, `(kolay)`, `(orta)`, `detaylı`, `basit` olmaz.
- Adda **rakam olmaz**. Üretim sayıları ("1.200 SVG", "25. Sprint", "130. UI ikonu", "90. oda", "50. marka arması") çocuk için anlamsızdır.
- Kolay ve orta hâli **aynı adı** taşır; uygulama ikisini tek sayfada birleştirir ve çocuğun yaşına göre seçer.

## 3. Çıkartmalar (`stickers/`)

- Çocuğun dokunup adını dinleyeceği **hayvan, nesne ya da yer** olsun: `stk_sea_dolphin` = "Neşeli Yunus".
- ❌ **Rozet / arma / kilometre taşı** göndermeyin: `stk_badge_*`, "1.200 Saf SVG Kaptan Arması", "25. Sprint Kahramanı", "500. Yıldız Kupası".
  Bunlar uygulamaya alınmaz (S24–S33'te her pakette 4–6 tane vardı).
- Dosya adı **paketler arasında da** benzersiz olsun: S13'te `stk_sea_turtle` varken S24'te yine `stk_sea_turtle` geldi.
  Önerilen biçim: `stk_<tema>_<ad>` (`stk_harbor_turtle`).

## 4. Sahneler, ikonlar, marka

- Sahne adında üretim numarası olmasın: ❌ `scene_1200_captain_gallery`, ✅ `scene_captain_gallery`.
- İkon adında da: ❌ `icon_130_express_bell`, ✅ `express_bell_icon`.

## 5. `meb_skill` (beceri alanı)

Yalnız şu değerler: `türkçe`, `matematik`, `fen`, `sosyal`, `hareket ve sağlık`, `sanat`, `müzik` (ya da sahne / ikon / marka için `genel`).

Daha önce gelen ve elle eşlenen etiketler: `ince_motor` → `hareket ve sağlık`; `dikkat_ve_odaklanma` ve `bilissel` → `matematik`;
`dil_gelisimi` → `türkçe`; `fen_doga` → `fen`; `sosyal_duygusal` → `sosyal`. Yeni bir etiket gelirse dosya reddedilir.

## 6. Yaş bandı (`age_band`)

`3-5` (easy) ve `5-7` (medium / hard) kabul edilir; uygulama bunları 3–4, 5 ve 6–7 yaşa daraltır. Başka değerler reddedilir.

## 7. SVG güvenliği (değişmedi)

Betik, `on…` olayları, dış bağlantı (`href`, `url(`), gömülü resim (`<image>`), `<use>`, `<foreignObject>` olmaz.
Boyama sayfasındaki boyanabilir alanların kimlikleri `r01`, `r02` … ve sayıları manifestteki `regions` ile aynı olur.

---

Denetim: `node tools/import-assets.mjs <zip> --kuru` raporunun sonundaki "Studio şartnamesine aykırı" bölümü boş olmalı.
