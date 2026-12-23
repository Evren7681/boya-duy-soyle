#!/usr/bin/env node
// tools/studio-kasaba.mjs — Studio ZIP sahne / karakter SVG'lerini (assets/studio/S<n>/…, tools/import-assets.mjs ile denetlenmiş) uygulamaya metin olarak bağlar.
// Üretir (elle değiştirme):
//  · studio-kasaba.js    açılışta: kasaba haritası (S3 scene_town_map) + Umi/Babi pozları (S1: wave, point, cheer, sleep) → window.BDS_KASABA
//  · studio-kasaba-2.js  gecikmeli: esnaf karakterleri (S3, 12 poz) + atölye sahneleri (S3, 4) → window.BDS_KASABA2
// Güvenlik: yalnız çizim öğeleri; script, on*, href, url(), image, use, foreignObject, text olan dosya reddedilir. Yorumlar silinir.
// Kimlik çakışmasın diye her dosyanın id'leri önekle değiştirilir (harita binaları dışında: bld_* / spot_* korunur).
// Kullanım: node tools/studio-kasaba.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');
const sorun=[];
function al(rel,{keepIds=false,pre=''}={}){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}
  let t=fs.readFileSync(f,'utf8');if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  t=t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').trim();
  if(!keepIds)t=t.replace(/\sid="([^"]+)"/g,(m,i)=>pre?` id="${pre}_${i}"`:'');
  return t.replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const POZ=['wave','point','cheer','sleep'];
const K1={town:al('S3/scenes/scene_town_map.svg',{keepIds:true}),guide:{}};
for(const g of ['umi','babi'])for(const p of POZ)K1.guide[g+'_'+p]=al(`S1/characters/char_${g}_${p}.svg`);
const ESNAF={baker:'Fırıncı Ayı',tailor:'Terzi Tavşan',mechanic:'Garajcı Tilki',librarian:'Kütüphaneci Baykuş'};
const K2={char:{},scene:{},names:ESNAF};
for(const k of Object.keys(ESNAF))for(const p of ['idle','wave','work'])K2.char[k+'_'+p]=al(`S3/characters/char_${k}_${p}.svg`);
for(const k of ['bakery','tailor','garage','library'])K2.scene[k]=al(`S3/scenes/scene_workshop_${k}.svg`);
K2.stk={};for(const k of ['bread','cupcake','spool','crown','wrench','car','book','lantern'])K2.stk[k]=al(`S3/stickers/stk_town_${k}.svg`);
if(K1.town&&!['paint','library','playground','workshop','music','sleep'].every(b=>K1.town.includes(`id="bld_${b}"`)&&K1.town.includes(`id="spot_${b}"`)))sorun.push('haritada bld_* / spot_* eksik');
const head='// ÜRETİLDİ: node tools/studio-kasaba.mjs — elle değiştirme. Kaynak: assets/studio/S1, S3 (Studio ZIP, tools/import-assets.mjs)\n';
const js1=head+`window.BDS_KASABA=${JSON.stringify(K1)};\n`,js2=head+`window.BDS_KASABA2=${JSON.stringify(K2)};\n`;
const o1=path.join(ROOT,'studio-kasaba.js'),o2=path.join(ROOT,'studio-kasaba-2.js');
if(sorun.length){console.error('studio-kasaba:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if([[o1,js1],[o2,js2]].some(([f,s])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s)){console.error('studio-kasaba güncel değil: node tools/studio-kasaba.mjs');process.exit(1)}console.log('studio-kasaba: güncel');process.exit(0)}
fs.writeFileSync(o1,js1);fs.writeFileSync(o2,js2);console.log(`studio-kasaba: açılış ${Math.round(js1.length/1024)} KB (harita + 8 rehber pozu), gecikmeli ${Math.round(js2.length/1024)} KB (12 esnaf pozu + 4 atölye + 8 kasaba çıkartması)`);
