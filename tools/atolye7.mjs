#!/usr/bin/env node
// tools/atolye7.mjs — Sprint 7 atölyelerinin Studio görselleri (S14–S15) → atolye7-svg.js (gecikmeli, window.BDS_AT7_SVG).
// Fırın, Veteriner, Mevsimler ve Gün, Bilgi Yarışması + rozetler / kilometre taşları. Güvenlik: kesif.mjs ile aynı süzgeç.
// Kullanım: node tools/atolye7.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const L={
  // sahneler
  s_bakery:'S14/scenes/scene_bakery_oven_kitchen.svg',s_world:'S14/scenes/scene_world_kitchen_table.svg',s_clock:'S14/scenes/scene_sunny_clock_tower.svg',
  s_vet:'S15/scenes/scene_vet_clinic_room.svg',s_garden:'S15/scenes/scene_pet_care_garden.svg',s_seasons:'S15/scenes/scene_four_seasons_wheel.svg',s_quiz:'S15/scenes/scene_bilingual_quiz_stage.svg',
  // karakterler
  c_umi_baker:'S14/characters/char_umi_baker.svg',c_babi_baker:'S14/characters/char_babi_baker.svg',c_umi_clock:'S14/characters/char_umi_clockmaker.svg',c_babi_clock:'S14/characters/char_babi_clockmaker.svg',s_flash:'S14/scenes/scene_flashcard_study_nook.svg',
  c_umi_vet:'S15/characters/char_umi_vet.svg',c_babi_vet:'S15/characters/char_babi_vet.svg',c_umi_seasons:'S15/characters/char_umi_seasons.svg',c_babi_quiz:'S15/characters/char_babi_quiz_host.svg',
  // fırın
  cupcake:'S14/stickers/stk_food_cupcake.svg',pancake:'S14/stickers/stk_food_pancake.svg',pizza:'S14/stickers/stk_food_pizza.svg',croissant:'S14/stickers/stk_food_croissant.svg',
  simit:'S14/stickers/stk_food_simit.svg',taco:'S14/stickers/stk_food_taco.svg',sushi:'S14/stickers/stk_food_sushi.svg',fruitbowl:'S14/stickers/stk_food_fruit_bowl.svg',
  pin:'S14/stickers/stk_bake_rolling_pin.svg',whisk:'S14/stickers/stk_bake_whisk.svg',
  // veteriner
  kitten:'S15/stickers/stk_pet_kitten.svg',puppy:'S15/stickers/stk_pet_puppy.svg',bunny:'S15/stickers/stk_pet_bunny.svg',turtle:'S15/stickers/stk_pet_turtle.svg',
  brush:'S15/stickers/stk_vet_brush.svg',steth:'S15/stickers/stk_vet_stethoscope.svg',bandage:'S15/stickers/stk_vet_bandage.svg',bowl:'S15/stickers/stk_vet_bowl.svg',
  // mevsim + gün
  spring:'S15/stickers/stk_season_spring.svg',summer:'S15/stickers/stk_season_summer.svg',autumn:'S15/stickers/stk_season_autumn.svg',winter:'S15/stickers/stk_season_winter.svg',
  morning:'S14/stickers/stk_time_morning_sun.svg',noon:'S14/stickers/stk_time_noon_lunch.svg',afternoon:'S14/stickers/stk_time_afternoon_cloud.svg',bedtime:'S14/stickers/stk_time_bedtime_moon.svg',hourglass:'S14/stickers/stk_time_hourglass.svg',
  // ikonlar
  i_bakery:'S14/ui/icons/ui_icon_bakery.svg',i_vet:'S15/ui/icons/ui_icon_vet_clinic.svg',i_seasons:'S15/ui/icons/ui_icon_seasons.svg',i_quiz:'S15/ui/icons/ui_icon_quiz_trophy.svg',i_clock:'S14/ui/icons/ui_icon_clock.svg',
  // rozetler / kilometre taşları
  b_chef:'S14/stickers/stk_award_chef_star.svg',b_vet:'S15/stickers/stk_badge_vet_hero.svg',b_season:'S15/stickers/stk_badge_season_sage.svg',b_quiz:'S15/stickers/stk_badge_bilingual_champ.svg',
  b_300:'S15/stickers/stk_badge_300_artist.svg',m_ribbon:'S15/brand/brand_300_coloring_ribbon.svg',m_seal:'S14/brand/brand_bilingual_star_seal.svg'};
const O={};for(const [k,r] of Object.entries(L))O[k]=svg(r);
const js='// ÜRETİLDİ: node tools/atolye7.mjs — elle değiştirme. Kaynak: assets/studio/S14–S15 (Studio ZIP)\nwindow.BDS_AT7_SVG='+JSON.stringify(O)+';\n';
const out=path.join(ROOT,'atolye7-svg.js');
if(sorun.length){console.error('atolye7:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('atolye7-svg.js güncel değil: node tools/atolye7.mjs');process.exit(1)}console.log('atolye7: güncel');process.exit(0)}
fs.writeFileSync(out,js);console.log(`atolye7: ${Object.keys(O).length} görsel, gecikmeli ${Math.round(js.length/1024)} KB`);
