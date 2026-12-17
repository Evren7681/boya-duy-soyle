# Paket sözleşmesi şablonu (`INTEGRATION_CONTRACT.md`)

Android Studio Gemini her yeni paket için `src/assets-pack/studio-drops/drop-NN-<ad>/` klasörü açar ve içine
bu şablonu `INTEGRATION_CONTRACT.md` adıyla doldurup koyar. Claude "Studio paket NN hazır, bağla" denince önce bu dosyayı
ve `drop.json`'u okur. Paket yalnız **görsel ve JSON** taşır; `.js` dosyası konmaz (konursa çalıştırılmaz, alınmaz).

---

## 1. Paket

- **Klasör:** `drop-NN-<ad>/`
- **Amaç (bir cümle):** ör. "Bobo'nun 10 pozu ve 6 masal sahnesi"
- **Hangi ekranlar etkilenir:** ör. harita, masal, teraryum

## 2. Dosyalar (`drop.json` ile birebir aynı)

| Dosya | Yuva (`alan.kimlik`) | Oran | Zemin | Dokunma noktaları |
|---|---|---|---|---|
| `bobo_idle_wave.png` | `bobo.idle_wave` | 1:1 | şeffaf | yok |
| `scene_ocean_cove.jpg` | `scene.ocean_cove` | 16:9 | dolu | `shell` (%30, %70) "shell / deniz kabuğu" |

Geçerli alanlar: `bobo`, `scene`, `tailor`, `garage`, `map`, `terrarium`, `ui`, `story`.
Güncel yuva listesi ve hangisinin beklendiği: `npm run studio:durum`.

## 3. Kurallar (değişmez)

- Dosya adı küçük harf, rakam, `-`, `_`; en çok 3 MB; `.png .jpg .webp .svg`.
- SVG'de betik, `on...=` olayı, dış bağlantı yok.
- Boyanabilen parçalar (kostüm, araç gövdesi) SVG kalır, PNG olamaz.
- Cinsiyet etiketi yok (pembe/mavi ayrımı, "kız/erkek" eşyası yok); yazı içeren görsel yok (çocuk okumayabilir).
- Başka uygulamaların karakter ya da tarzını kopyalama.

## 4. Bağlama sonrası beklenen

- `npm run studio` hatasız; `npm run studio:durum` bu paketin yuvalarını "✅ stüdyo" gösterir.
- `npm run studio:onizle` → `studio-onizleme.html` gözle kontrol.
- Görsel yokken ya da bozukken uygulama koddaki çizime düşer (değişmez kural; `tests/varlik.cjs`).
