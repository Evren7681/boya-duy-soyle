#!/usr/bin/env node
// tools/atolye15.mjs — Sprint 15 Doğa Fotoğrafçısı, Mektup ve 400 boyama tacı görselleri (S20, S23) → atolye15-svg.js (gecikmeli, window.BDS_AT15_SVG).
// Güvenlik: kesif.mjs ile aynı süzgeç.
// Kullanım: node tools/atolye15.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const L={
  s_meadow:'S23/scenes/scene_butterfly_camera_meadow.svg',s_pond:'S23/scenes/scene_pond_nature_bridge.svg',s_tower:'S23/scenes/scene_birdwatch_tower.svg',
  c_umi_photo:'S23/characters/char_umi_photographer.svg',c_babi_bird:'S23/characters/char_babi_birdwatcher.svg',
  a_robin:'S23/stickers/stk_bird_robin.svg',a_jay:'S23/stickers/stk_bird_bluejay.svg',a_owl:'S23/stickers/stk_bird_owl_chick.svg',a_hedgehog:'S23/stickers/stk_nature_hedgehog.svg',a_duck:'S23/stickers/stk_nature_duckling.svg',a_squirrel:'S23/stickers/stk_nature_squirrel.svg',
  g_camera:'S23/stickers/stk_gear_toy_camera.svg',g_frame:'S23/stickers/stk_gear_sunflower_frame.svg',
  i_foto:'S23/ui/icons/toy_camera.svg',i_album:'S23/ui/icons/photo_album.svg',i_mektup:'S18/ui/icons/ui_icon_stamp_book.svg',
  m_foto:'S23/stickers/stk_badge_photo_master.svg',m_bird:'S23/stickers/stk_badge_bird_friend.svg',k_400:'S20/brand/brand_400_coloring_crown.svg'};
const O={};for(const [k,r] of Object.entries(L))O[k]=svg(r);
const js='// ÜRETİLDİ: node tools/atolye15.mjs — elle değiştirme. Kaynak: assets/studio/S18–S23 (Studio ZIP)\nwindow.BDS_AT15_SVG='+JSON.stringify(O)+';\n';
const out=path.join(ROOT,'atolye15-svg.js');
if(sorun.length){console.error('atolye15:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('atolye15-svg.js güncel değil: node tools/atolye15.mjs');process.exit(1)}console.log('atolye15: güncel');process.exit(0)}
fs.writeFileSync(out,js);console.log(`atolye15: ${Object.keys(O).length} görsel, gecikmeli ${Math.round(js.length/1024)} KB`);
