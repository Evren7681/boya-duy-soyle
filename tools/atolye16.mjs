#!/usr/bin/env node
// tools/atolye16.mjs — Sprint 16 Şenlik Meydanı ve Oyuncak Tamiri görselleri (S20, S22) → atolye16-svg.js (gecikmeli, window.BDS_AT16_SVG).
// Güvenlik: kesif.mjs ile aynı süzgeç.
// Kullanım: node tools/atolye16.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const L={
  s_square:'S20/scenes/scene_grand_carnival_square.svg',s_lantern:'S20/scenes/scene_golden_lantern_park.svg',s_parade:'S20/scenes/scene_parade_boulevard.svg',
  s_toyshop:'S22/scenes/scene_toymaker_workshop.svg',s_plush:'S22/scenes/scene_plush_repair_corner.svg',
  c_umi_host:'S20/characters/char_umi_carnival_host.svg',c_babi_drum:'S20/characters/char_babi_parade_drummer.svg',c_umi_toy:'S22/characters/char_umi_toymaker.svg',c_babi_wood:'S22/characters/char_babi_woodworker.svg',
  f_tent:'S20/stickers/stk_carn_tent.svg',f_wheel:'S20/stickers/stk_carn_ferris_wheel.svg',f_carousel:'S20/stickers/stk_carn_carousel.svg',f_balloon:'S20/stickers/stk_carn_balloon_bunch.svg',
  f_lantern:'S20/stickers/stk_jub_lantern_glow.svg',f_pinwheel:'S20/stickers/stk_fest_star_pinwheel.svg',f_drum:'S20/stickers/stk_fest_magic_drum.svg',f_popcorn:'S20/stickers/stk_fest_popcorn.svg',f_candy:'S20/stickers/stk_fest_cotton_candy.svg',f_cake:'S20/stickers/stk_fest_jubilee_cake.svg',f_horn:'S20/stickers/stk_fest_confetti_horn.svg',
  t_teddy:'S22/stickers/stk_toy_plush_teddy.svg',t_train:'S22/stickers/stk_toy_wooden_train.svg',t_robot:'S22/stickers/stk_toy_friendly_robot.svg',t_horse:'S22/stickers/stk_toy_rocking_horse.svg',t_music:'S22/stickers/stk_toy_music_box.svg',t_rings:'S22/stickers/stk_toy_rainbow_rings.svg',
  p_button:'S22/stickers/stk_craft_heart_button.svg',p_yarn:'S22/stickers/stk_craft_yarn_ball.svg',p_star:'S22/stickers/stk_craft_star_patch.svg',
  i_senlik:'S20/ui/icons/carnival_wheel.svg',i_tamir:'S22/ui/icons/toy_blocks.svg',
  m_senlik:'S20/stickers/stk_jub_rainbow_ribbon.svg',m_tamir:'S22/stickers/stk_award_toymaker_star.svg',m_stitch:'S22/stickers/stk_award_tailor_ribbon.svg'};
const O={};for(const [k,r] of Object.entries(L))O[k]=svg(r);
const js='// ÜRETİLDİ: node tools/atolye16.mjs — elle değiştirme. Kaynak: assets/studio/S18–S23 (Studio ZIP)\nwindow.BDS_AT16_SVG='+JSON.stringify(O)+';\n';
const out=path.join(ROOT,'atolye16-svg.js');
if(sorun.length){console.error('atolye16:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('atolye16-svg.js güncel değil: node tools/atolye16.mjs');process.exit(1)}console.log('atolye16: güncel');process.exit(0)}
fs.writeFileSync(out,js);console.log(`atolye16: ${Object.keys(O).length} görsel, gecikmeli ${Math.round(js.length/1024)} KB`);
