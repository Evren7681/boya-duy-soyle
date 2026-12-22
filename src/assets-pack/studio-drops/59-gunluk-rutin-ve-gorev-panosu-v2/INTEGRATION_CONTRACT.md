# Paket 59 — Bobo'nun Sabah–Akşam Rutin Panosu & Yıldız Ödülleri (INTEGRATION_CONTRACT)

## Kapsam (10 Bağımsız SVG)
- **2 adet 16:9 Sahne:** `scene_morning_routine_board`, `scene_star_reward_celebration`
- **6 adet Dokunsal Günlük Rutin Madalyonu:** `routine_brush_teeth`, `routine_wash_hands`, `routine_tidy_toys`, `routine_drink_water`, `routine_read_book`, `routine_say_thanks`
- **2 adet Yıldız Ödül Rozeti:** `badge_daily_star_crown`, `badge_habit_helper_ribbon`

## API & Etkileşim Sözleşmesi
- Tamamlanan rutinler `localStorage` (`bds_child_progress_v1.doneDailyRoutines`) içinde saklanır.
- 6/6 tamamlandığında kutlama sahnesi (`scene_star_reward_celebration`) ve `badge_daily_star_crown` açılır.
- `playRoutineStarCue(freq)` her işaretlenen alışkanlıkta neşeli iki notalı yıldız tınısı çalar.
