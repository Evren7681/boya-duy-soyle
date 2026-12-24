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
// Sprint 5: kahraman kostümleri (S7–S11, Sprint 7'de S14–S15 Umi/Babi pozları), hareket pozları (S5) ve drama sahneleri → studio-kahraman.js (gecikmeli, window.BDS_KAHRAMAN)
const KOST={explorer:['S7','explorer','explorer'],chef:['S8','chef','chef'],astronaut:['S9','astronaut','astronaut'],crown:['S10','crown','crown'],beach:['S10','beach','beach'],
  gardener:['S11','gardener','gardener'],origami:['S11','origami','origami'],vet:['S8','vet',null],firefighter:['S8',null,'firefighter'],conductor:['S9','conductor',null],winter:['S9',null,'winter'],
  storyteller:['S10','storyteller','storyteller'],umbrella:['S7','umbrella',null],
  // Sprint 7: S14–S15
  baker:['S14','baker','baker'],clockmaker:['S14','clockmaker','clockmaker'],vet2:['S15','vet','vet'],seasons:['S15','seasons',null],quizhost:['S15',null,'quiz_host'],
  // S16–S17
  engineer:['S16','engineer','engineer'],ecohero:['S16','eco_hero',null],trafficguide:['S16',null,'traffic_guide'],doctor:['S17','doctor','doctor'],
  // S18–S23 (itfaiye ve posta, müze ve arkeoloji, şenlik, kütüphane ve kukla, terzi ve oyuncakçı, doğa fotoğrafçısı)
  firefighter2:['S18','firefighter','firefighter'],post:['S18','post_carrier',null],worldexp:['S18',null,'world_explorer'],
  archaeo:['S19','archaeologist_brush','fossil_helper'],curator:['S19','museum_curator',null],timecap:['S19',null,'time_captain'],
  carnival:['S20','carnival_host','parade_drummer'],jubilee:['S20','jubilee_crown',null],balloon:['S20',null,'balloon_captain'],
  librarian:['S21','librarian','book_explorer'],reader:['S21','story_reader',null],puppeteer:['S21',null,'puppeteer'],
  tailor:['S22','quilt_designer','tailor'],toymaker:['S22','toymaker','woodworker'],
  photo:['S23','photographer','birdwatcher'],ranger:['S23','butterfly_guide','park_ranger']};
const K3={kost:{},hareket:{},sahne:{}};
for(const [k,[sp,u,b]] of Object.entries(KOST)){if(u)K3.kost['umi_'+k]=al(`${sp}/characters/char_umi_${u}.svg`);if(b)K3.kost['babi_'+k]=al(`${sp}/characters/char_babi_${b}.svg`)}
for(const [g,p] of [['umi','dance'],['umi','jump'],['umi','sing'],['babi','dance'],['babi','jump'],['babi','stretch']])K3.hareket[g+'_'+p]=al(`S5/characters/char_${g}_${p}.svg`);
K3.sahne.music=al('S5/scenes/scene_music_stage.svg');K3.sahne.story=al('S10/scenes/scene_story_stage.svg');K3.sahne.beach=al('S10/scenes/scene_sunny_beach.svg');K3.sahne.puppet=al('S21/scenes/scene_puppet_theater_stage.svg');
const head='// ÜRETİLDİ: node tools/studio-kasaba.mjs — elle değiştirme. Kaynak: assets/studio/S1, S3 (Studio ZIP, tools/import-assets.mjs)\n';
const js1=head+`window.BDS_KASABA=${JSON.stringify(K1)};\n`,js2=head+`window.BDS_KASABA2=${JSON.stringify(K2)};\n`;
const js3=head+`window.BDS_KAHRAMAN=${JSON.stringify(K3)};\n`;
const o1=path.join(ROOT,'studio-kasaba.js'),o2=path.join(ROOT,'studio-kasaba-2.js'),o3=path.join(ROOT,'studio-kahraman.js');
if(sorun.length){console.error('studio-kasaba:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if([[o1,js1],[o2,js2],[o3,js3]].some(([f,s])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s)){console.error('studio-kasaba güncel değil: node tools/studio-kasaba.mjs');process.exit(1)}console.log('studio-kasaba: güncel');process.exit(0)}
fs.writeFileSync(o1,js1);fs.writeFileSync(o2,js2);fs.writeFileSync(o3,js3);console.log(`studio-kasaba: açılış ${Math.round(js1.length/1024)} KB (harita + 8 rehber pozu), gecikmeli ${Math.round(js2.length/1024)} KB (12 esnaf pozu + 4 atölye + 8 kasaba çıkartması), kahraman ${Math.round(js3.length/1024)} KB (${Object.keys(K3.kost).length} kostüm, ${Object.keys(K3.hareket).length} hareket, 3 sahne)`);
