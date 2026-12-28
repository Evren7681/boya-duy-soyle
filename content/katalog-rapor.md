# Sprint 0 · Katalog raporu

Üreten: `node tools/katalog-cikar.mjs` · Denetim: `node tools/katalog-cikar.mjs --denetle` (testte `tests/katalog.cjs`)

## Etkinlik sayıları (toplam 1458)

| Tür | Sayı |
|---|---|
| coloring | 1188 |
| step_drawing | 15 |
| tale | 47 |
| picture_book | 10 |
| song | 21 |
| word_unit | 20 |
| value | 20 |
| game | 24 |
| game_world | 25 |
| workshop | 27 |
| discovery_room | 39 |
| mini_game | 22 |

## Oyun sayısı nereden geliyor?

- Uygulamada tanımlı oyun: **49** (24 çekirdek oyun + 25 oyun dünyası). Ayrıca Keşif Odaları'nda 22 mini oyun ve 27 atölye/özel etkinlik var.
- Oyunlar ekranında gösterilen sayı yaşa göre değişiyor (uygulamanın yaş ayarı): 3 yaş: 39 · 4 yaş: 42 · 5 yaş: 45 · 6 yaş: 46 · 7 yaş: 46.
  "45 oyun" 5 yaşın listesi. "21 oyun" sayısının hangi ekranda ve neyi saydığını henüz bulmadım; Sprint 1'deki sayı birliği işinde ekran ekran bakılacak. Tek sayı kaynağı bu katalog olabilir.

## Alan becerisine göre (bir etkinlik birden çok alanda olabilir)

- sanat: 1237
- türkçe: 1019
- sosyal: 193
- fen: 124
- hareket ve sağlık: 118
- müzik: 35
- matematik: 33

## Yaş bandına göre

- 3-4: 913 etkinlik
- 5: 990 etkinlik
- 6-7: 626 etkinlik

## Kelime listesi (taslak)

- Aday kelime: 727 (katalogdaki tek ya da iki kelimelik İngilizce sözcükler).
- Seçilen: 3–4 yaş 90 · 5 yaş +85 (birikimli 175) · 6–7 yaş +105 (birikimli 280).
  Hedef: 80–100 · 150–200 · 250–300.
- Seçim kuralı: okul öncesi ünite kelimeleri, renkler ve 1–10 sayıları önce; sonra kaç etkinlikte geçtiği; Türkçesi bilinmeyen kelime ve tek bir sayfaya özgü iki kelimelik ad ("long neck") seçilmez.
- Kalıplar: 47 (Birlikte konuşun cümleleri, değer cümleleri, ev görevleri).
- Türkçesi bulunamayan aday kelime: 304 (listeye alınmadı; ilk 40: hello, wildflowers, forest, tower, telescope, lantern, star lamp, night window, storybooks, soft rug, cream curtain, sleepy moon, firefly, sleepy trees, cloud pillow, night flowers, goodnight light, teddy, tshirt, num, skates, soccer, hare, respect, responsibility, fairness, saving, patience, privacy, modesty, healthy living, hard work, love, friendship, freedom, honesty, helping, family, cleanliness, caring).

## Onayınızı bekleyen kararlar

1. **İngilizce kelime öğrenimi MEB alanlarından hangisine yazılsın?** MEB okul öncesi programında yabancı dil alanı yok; şimdilik dil gelişimi olarak "türkçe" alanına yazıldı.
2. **Emin olamadığım etiketler** (kural tahmini, onaylanana kadar böyle kalır):
   - oyun train (Masal Treni): alan becerisi tahmini (sosyal) — onay gerekli
   - oyun toyshop (Oyuncakçı ve Masal Şatosu): alan becerisi tahmini (matematik) — onay gerekli
   - oyun carnival (Pastel Lunapark): alan becerisi tahmini (sanat) — onay gerekli
   - oyun bakery (Sıcak Fırın ve Pastane): alan becerisi tahmini (hareket ve sağlık) — onay gerekli
3. Oda ve oyun dünyası kelimeleri paketlerin uzun adlarından otomatik çıkarıldı ("Cotton the Kitten" → kitten). Yanlış çıkanlar `catalog-overrides.json` ile düzeltilebilir.

## Kural sorunları

- yok (etiketsiz etkinlik yok)
