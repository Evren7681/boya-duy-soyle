# Paket 08 — Claude Code Entegrasyon Sözleşmesi (`08-bobo-dostlari-karakterler`)

## 1. Paket İçeriği
- **`friends-library.js`**: 3 yan karakter (`pip_hedgehog` Meraklı Kirpi Pipo, `lulu_owl` Ressam Baykuş Lulu, `toto_turtle` Neşeli Kaplumbağa Toto) × 3 poz (`idle`, `happy`, `sleepy`) üreten ES modülü (`renderFriendPose`, `FRIENDS_3`, `FRIEND_ANCHORS`, `window.BDS_FRIENDS_PACK08`).
- **`svg/friend-*.svg` (9 dosya)**: Paket 01 Bobo (`viewBox="0 0 400 400"`, `baselineY = 352`) ile birebir aynı ölçek ve Sanat İncilinde 9 bağımsız SVG.
- **`manifest.json`** + **`preview.html`**: Durak eşlemeleri, 4 uyumlu ankraj slotu (`head|neck|outfit|hand`) ve sunucusuz karakter galerisi.

## 2. Çekirdek Modül & Kasaba Durak Eşlemesi
| Karakter | `homeStop` (Paket 02) | Kullanım Yeri |
| :--- | :--- | :--- |
| **Meraklı Kirpi Pipo** (`pip_hedgehog`) | `story_treehouse` | Masal Ağaç Evi, `sir.js` gizli keşif diyalogları |
| **Ressam Baykuş Lulu** (`lulu_owl`) | `paint_studio` | Boya Atölyesi, Sanat Müzesi, Masal Terzisi |
| **Neşeli Kaplumbağa Toto** (`toto_turtle`) | `kindness_terrarium` | İyilik Bahçesi, Sihirli Garaj, Nefes & Sakinleşme |
