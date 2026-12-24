#!/usr/bin/env node
// tools/atolye14.mjs — Sprint 14 "Keşif ve hikâye" atölyelerinin Studio görselleri (S18–S23) → atolye14-svg.js (gecikmeli, window.BDS_AT14_SVG).
// Müze Atölyesi (fırçayla süpür), Gökkuşağı Postanesi (renkli kapı), Kütüphane Köşesi (kapak ızgarası). Güvenlik: kesif.mjs ile aynı süzgeç.
// Kullanım: node tools/atolye14.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const L={
  s_dig:'S19/scenes/scene_fossil_dig_camp.svg',s_museum:'S19/scenes/scene_magic_museum_hall.svg',s_post:'S18/scenes/scene_rainbow_post_office.svg',s_lib:'S21/scenes/scene_cozy_library_hall.svg',s_nook:'S21/scenes/scene_treehouse_reading_nook.svg',
  c_umi_arch:'S19/characters/char_umi_archaeologist_brush.svg',c_babi_fossil:'S19/characters/char_babi_fossil_helper.svg',c_umi_post:'S18/characters/char_umi_post_carrier.svg',c_umi_lib:'S21/characters/char_umi_librarian.svg',c_umi_read:'S21/characters/char_umi_story_reader.svg',
  f_trex:'S19/stickers/stk_fossil_trex.svg',f_tri:'S19/stickers/stk_fossil_triceratops.svg',f_steg:'S19/stickers/stk_fossil_stegosaurus.svg',f_amm:'S19/stickers/stk_fossil_ammonite.svg',f_brach:'S19/stickers/stk_fossil_brachio.svg',a_vase:'S19/stickers/stk_artifact_vase.svg',
  t_brush:'S19/stickers/stk_arch_brush.svg',t_lamp:'S19/stickers/stk_arch_lantern.svg',
  st_flower:'S18/stickers/stk_post_flower_stamp.svg',st_bread:'S18/stickers/stk_post_bread_stamp.svg',st_anchor:'S18/stickers/stk_post_anchor_stamp.svg',st_music:'S18/stickers/stk_post_music_stamp.svg',
  fr_owl:'S21/stickers/stk_lib_owl_friend.svg',fr_hedgehog:'S23/stickers/stk_nature_hedgehog.svg',fr_squirrel:'S23/stickers/stk_nature_squirrel.svg',fr_duck:'S23/stickers/stk_nature_duckling.svg',fr_robin:'S23/stickers/stk_bird_robin.svg',
  b_book:'S21/stickers/stk_lib_open_book.svg',b_mark:'S21/stickers/stk_lib_bookmark.svg',
  i_muze:'S19/ui/icons/fossil_brush.svg',i_posta:'S18/ui/icons/ui_icon_post_letter.svg',i_kitap:'S21/ui/icons/library_book.svg',
  m_post:'S18/stickers/stk_medal_world_postman.svg',m_book:'S21/stickers/stk_book_golden_ribbon.svg',m_museum:'S19/ui/icons/ticket_star.svg'};
const O={};for(const [k,r] of Object.entries(L))O[k]=svg(r);
const js='// ÜRETİLDİ: node tools/atolye14.mjs — elle değiştirme. Kaynak: assets/studio/S18–S23 (Studio ZIP)\nwindow.BDS_AT14_SVG='+JSON.stringify(O)+';\n';
const out=path.join(ROOT,'atolye14-svg.js');
if(sorun.length){console.error('atolye14:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('atolye14-svg.js güncel değil: node tools/atolye14.mjs');process.exit(1)}console.log('atolye14: güncel');process.exit(0)}
fs.writeFileSync(out,js);console.log(`atolye14: ${Object.keys(O).length} görsel, gecikmeli ${Math.round(js.length/1024)} KB`);
