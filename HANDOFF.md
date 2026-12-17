# HANDOFF.md: canlı durum panosu

> Her turun başında oku, sonunda güncelle. Kurallar ve ilkeler: `CLAUDE.md`. Uzun vadeli plan: `ROADMAP.md`.

## Sürüm

| | |
|---|---|
| **Canlıda** | `2026-12-17.60` |
| **Hazır, canlıya alınmayı bekliyor** | `2026-12-17.61` (Büyük parmaklar) + belge turu (bu commit, kod değişikliği yok) |
| **`main` üzerinde** | `.60` + CLAUDE.md notu (`47330c1`); `.61` zip devriyle bekliyor |
| **Devir yolu** | Bu hesap `git push` ve yayın yapamıyor → her tur sonunda zip (`git bundle` + `UYGULA.md`), diğer hesap `main`'e alır ve yayınlar |

## Tamamlanan son 3 iş

1. **Belge turu (2026-12-17):** kalıcı hafıza kuruldu: CLAUDE.md'ye ürün yönü, piyasa kıyası, 6 uzman gözü, klasör sınırları,
   tur protokolü; HANDOFF.md ve ROADMAP.md açıldı; Cloudflare notu düzeltildi (ağ gizli anahtarı yayını bozuyor). Oyun kodu değişmedi.
2. **`.61` Büyük parmaklar:** 3–4 yaşta 14 ekranda dokunma hedefleri 96 px (palet şeridi, sekmeler, harita nesnelerine görünmez alan,
   oyun düğmeleri); gece ebeveyn düğmesi 48 px; yeni test `tests/buyuk-parmak.cjs`. Ölçüm: 214 küçük hedef → 0 (belgelenmiş istisnalar hariç).
3. **`.60` Söyle halkası:** hatıra kelimesini söyle, uyku öncesi bugünün kelimeleri, ebeveyn kelime kartları, paralel test.

## Açık eksikler

- **Yayın / gönderim:** `.61` ve belge turu `main`'de değil; diğer hesap zip'i uygulamalı. Sonra `yama/61-buyuk-parmak` dalı silinmeli.
- **Boyama araç çubuğu (3–4 yaş):** Geri al / Silgi / Damga / Doku / Baştan hâlâ 48–64 px. Öneri: 3–4 yaşta 3 araç (geri al, silgi, baştan) 96 px.
- **Hak katmanı bağlı değil:** `tiers.js` var ama `isLocked()` uygulamada hiç çağrılmıyor; özellik bayrağı yok.
- **Mimari:** `app.js` 655 KB / 4.808 satır / 637 fonksiyon tek blok; 53 ekran tek `index.html`'de.
- **İçerik dengesi:** 276 boyama resmi, 24 masal, 20 değer masalı ama 5 şarkı, 6 dinleme hikâyesi, 11 konuşma kartı.
- **Performans:** sulu fırça çizim karesi bu makinede 17,7 ms (bütçe 16,7); eski telefonlar için düşük güç modu yok.
- **Token:** ikinci hesabın Cloudflare token'ına hesap sunucusu için ileride D1 Edit izni eklenmeli.

## Görsel paketleri (`src/assets-pack/studio-drops/`)

| Paket | Durum |
|---|---|
| `drop-01-bobo-hepsi` | Bağlı (`garage-firetruck-hero.svg`, kayıp gökkuşağı masalı JSON). 6 dosya eksik; gelince kod değişmeden devreye girer. |
| `drop-02-bobo-sahneler` | **Bekliyor:** `SARTNAME.md`: 10 Bobo pozu, 6 masal sahnesi. Yalnız şartname ve `drop.json` var. |
| `bobo/ garage/ map/ scene/ tailor/ ui/` | Boş yuvalar (`.gitkeep`). |

Gelince: klasöre bırak → `npm run studio:onizle` → `studio-onizleme.html` kontrol → test.

## Sıradaki önerilen tur

**Sprint 1 "Sağlam temel"** (ROADMAP Faz 1), onay bekliyor:
1. Hak ve özellik bayrağı katmanı (`haklar.js`), çocuk ekranında ödeme izi olmadığını denetleyen test.
2. Görsel yuva kayıt defteri + `npm run studio:durum` raporu + paket sözleşmesi şablonu.
3. Boyama araç çubuğu 3–4 yaşta 3 araç × 96 px.
4. Garajda bakım zinciri (köpürt → durula → kurula → tamir), İngilizce kelime engeli açan anahtar.
+ Claude önerileri: **Eserin Yolculuğu**, **Gölge Parmak**.
