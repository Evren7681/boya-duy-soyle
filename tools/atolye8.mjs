#!/usr/bin/env node
// tools/atolye8.mjs — Sprint 8 "Sağlık ve doğa" atölyelerinin Studio görselleri (S16–S17) → atolye8-svg.js (gecikmeli, window.BDS_AT8_SVG).
// Geri Dönüşüm Parkı, Trafik, Minik Mühendis, Minik Doktor + Beş Duyu, Sağlıklı Gün + madalyalar / boyama kalkanları. Güvenlik: kesif.mjs ile aynı süzgeç.
// Kullanım: node tools/atolye8.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const L={
  s_park:'S16/scenes/scene_eco_recycling_park.svg',s_cross:'S16/scenes/scene_traffic_town_crosswalk.svg',s_build:'S16/scenes/scene_block_builder_workshop.svg',s_eco:'S16/scenes/scene_eco_citizen_stage.svg',
  s_clinic:'S17/scenes/scene_mini_doctor_clinic.svg',s_senses:'S17/scenes/scene_five_senses_garden.svg',s_routine:'S17/scenes/scene_healthy_routine_corner.svg',s_star:'S17/scenes/scene_healthy_star_stage.svg',
  c_umi_eng:'S16/characters/char_umi_engineer.svg',c_babi_eng:'S16/characters/char_babi_engineer.svg',c_umi_eco:'S16/characters/char_umi_eco_hero.svg',c_babi_traffic:'S16/characters/char_babi_traffic_guide.svg',
  c_umi_doc:'S17/characters/char_umi_doctor.svg',c_babi_doc:'S17/characters/char_babi_doctor.svg',c_umi_teeth:'S17/characters/char_umi_brush_teeth.svg',c_babi_fruit:'S17/characters/char_babi_fruit_bowl.svg',
  light:'S16/stickers/stk_traffic_light_go.svg',crosswalk:'S16/stickers/stk_traffic_crosswalk.svg',bicycle:'S16/stickers/stk_eco_bicycle.svg',ebus:'S16/stickers/stk_electric_bus.svg',
  r_paper:'S16/stickers/stk_recycle_paper.svg',r_plastic:'S16/stickers/stk_recycle_plastic.svg',r_glass:'S16/stickers/stk_recycle_glass.svg',r_compost:'S16/stickers/stk_recycle_compost.svg',r_cardboard:'S16/stickers/stk_recycle_cardboard.svg',r_metal:'S16/stickers/stk_recycle_metal_can.svg',
  b_arch:'S16/stickers/stk_block_arch.svg',b_gear:'S16/stickers/stk_block_gear.svg',b_bridge:'S16/stickers/stk_block_bridge.svg',b_windmill:'S16/stickers/stk_block_windmill.svg',
  d_steth:'S17/stickers/stk_doc_stethoscope.svg',d_thermo:'S17/stickers/stk_doc_thermometer.svg',d_bandage:'S17/stickers/stk_doc_bandage.svg',d_mirror:'S17/stickers/stk_doc_mirror.svg',
  se_eye:'S17/stickers/stk_sense_eye.svg',se_ear:'S17/stickers/stk_sense_ear.svg',se_nose:'S17/stickers/stk_sense_nose.svg',se_mouth:'S17/stickers/stk_sense_mouth.svg',se_hand:'S17/stickers/stk_sense_hand.svg',
  h_hands:'S17/stickers/stk_habit_wash_hands.svg',h_teeth:'S17/stickers/stk_habit_brush_teeth.svg',h_water:'S17/stickers/stk_habit_drink_water.svg',h_fruit:'S17/stickers/stk_habit_fruit_plate.svg',h_sleep:'S17/stickers/stk_habit_sleep_moon.svg',
  i_recycle:'S16/ui/icons/ui_icon_recycle_bin.svg',i_traffic:'S16/ui/icons/ui_icon_traffic_light.svg',i_blocks:'S16/ui/icons/ui_icon_blocks_tower.svg',i_eco:'S16/ui/icons/ui_icon_eco_medal.svg',
  i_doctor:'S17/ui/icons/ui_icon_stethoscope.svg',i_senses:'S17/ui/icons/ui_icon_five_senses.svg',i_routine:'S17/ui/icons/ui_icon_routine_wheel.svg',i_praise:'S17/ui/icons/ui_icon_family_praise.svg',
  m_eco:'S16/stickers/stk_medal_eco_guardian.svg',m_traffic:'S16/stickers/stk_medal_traffic_captain.svg',m_doctor:'S17/stickers/stk_medal_mini_doctor.svg',m_healthy:'S17/stickers/stk_medal_healthy_star.svg',
  k_320:'S16/brand/brand_320_coloring_shield.svg',k_340:'S17/brand/brand_340_coloring_shield.svg'};
const O={};for(const [k,r] of Object.entries(L))O[k]=svg(r);
const js='// ÜRETİLDİ: node tools/atolye8.mjs — elle değiştirme. Kaynak: assets/studio/S16–S17 (Studio ZIP)\nwindow.BDS_AT8_SVG='+JSON.stringify(O)+';\n';
const out=path.join(ROOT,'atolye8-svg.js');
if(sorun.length){console.error('atolye8:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('atolye8-svg.js güncel değil: node tools/atolye8.mjs');process.exit(1)}console.log('atolye8: güncel');process.exit(0)}
fs.writeFileSync(out,js);console.log(`atolye8: ${Object.keys(O).length} görsel, gecikmeli ${Math.round(js.length/1024)} KB`);
