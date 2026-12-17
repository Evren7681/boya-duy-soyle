# Paket 15 — 8 Neşeli Bobo & Dostları Meslek Hikâyesi · Entegrasyon Sözleşmesi

## 1. Kapsam
`src/assets-pack/studio-drops/15-neseli-meslek-hikayeleri/` klasörü, Bobo'yu 8 farklı meslekte Kirpi Pipo, Baykuş Lulu ve Kaplumbağa Toto ile buluşturan 8 yeni, komik, 4 sahneli etkileşimli masal ve 8 kapak madalyonu sunar.
- **8 Tam Oynanabilir Meslek Hikâyesi (`profession-tales-8.js`):** Her hikâye 4 sahne, `age34Tr/En` ve `age57Tr/En` yaş metinleri, sahneye özel `boboMotion` & `friendMotion` (Paket 14), her sahnede dokunulabilir eğlenceli mini-eylem (`interactiveActionTr` → `funnyTwistTr`) ve 2 komik çocuk seçimi (`choices`) içerir.
- **8 Kitap Kapağı Madalyonu (`320×240`):** `svg/cover-<taleId>.svg` (metinsiz).

## 2. Claude Code Bağlama Kuralları
1. **Masal Rafı:** `PROFESSION_TALES_8` listesini mevcut masal rafına "Meslek Maceraları" sekmesi olarak ekle ve kapaklarda `svg/cover-<id>.svg` kullan.
2. **Canlı Oynatma:** Hikâye açıldığında `workshopId` sahnesini (Paket 13), `professionId` Bobo kostümünü (Paket 13) ve `coStarFriendId` dostunu (Paket 14) sahneye yerleştir; sayfa değiştikçe `applyMotionPreset` ile `scene.boboMotion` ve `scene.friendMotion` animasyonlarını oynat.
3. **Mini-Eylem Düğmesi:** Her sayfada `scene.interactiveActionTr` butonunu 52dp+ boyutta göster; çocuk dokunduğunda `scene.funnyTwistTr` sürprizini ve `joy_bounce`/`giggle_wiggle` tepkisini patlat.
