// Paket 1–4 (src/assets-pack, ES modülleri) → paket.js (klasik <script>, sırayla yüklenir).
// Kaynak dosyalar olduğu gibi kalır; her modül kendi kapsamına sarılır, dışa aktarımlar window.BDS_* üzerinden gelir.
// İki SVG sahnesi (kasaba haritası, teraryum) window.BDS_SCENES içine metin olarak gömülür: çevrimdışı ve eşzamanlı.
// Çalıştırma: node tools/paket-cevir.mjs   (src/assets-pack değişince yeniden çalıştır)
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {umiAd} from './ad-umi.mjs';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),SRC=path.join(ROOT,'src/assets-pack');
const P1='paket-1-sanat-harita/',P2='paket-2-magic-loop/',P3='paket-3-etkilesimli-masallar/',P4='paket-4-duygu-ebeveyn/';
const MODS=[P1+'theme-tokens.js',P1+'bobo-character.js',P1+'town-map-config.js',P2+'brush-textures.js',P2+'coloring-templates.js',P2+'magic-loop-bridge.js',P2+'terrarium-config.js',
  // Paket 3 (etkileşimli masallar) + Paket 4 (duygu, uyku ritüeli, ebeveyn). Seslendirme manifestosu çalışma anında gerekmez, eklenmez.
  P3+'playable-tales-20.js',P3+'story-scenes.js',P3+'story-engine.js',P4+'emotion-regulation-engine.js',P4+'bedtime-ritual.js',P4+'dinner-cards-30.js',P4+'coplay-and-keepsake.js'];
// import { a, b } from './brush-textures.js'  →  const { a, b } = window.BDS_BRUSH_TEXTURES;
const GLOBAL_OF={'./brush-textures.js':'BDS_BRUSH_TEXTURES','./theme-tokens.js':'BDS_THEME_TOKENS','./town-map-config.js':'BDS_TOWN_MAP_CONFIG','./bobo-character.js':'BDS_BOBO_CHARACTER','./magic-loop-bridge.js':'BDS_MAGIC_LOOP','./terrarium-config.js':'BDS_TERRARIUM_CONFIG','./coloring-templates.js':'BDS_COLORING_TEMPLATES','./playable-tales-20.js':'BDS_PLAYABLE_TALES','../paket-2-magic-loop/magic-loop-bridge.js':'BDS_MAGIC_LOOP'};
// Sprint 14: paket.js bütün hâliyle araçlar ve testler için durur; uygulama iki parçayı yükler:
//  paket-acilis.js (açılışta) ve paket-masal.js (masal motoru, oynanabilir masallar, sahneler, sofra kartları, hatıra kartı: Masallar / masal / ebeveyn ekranlarında,
//  app.js pk1b() ile studio-paketler-1b.js birlikte; açılışta yüklenmez).
const ERTELE=new Set([P3+'playable-tales-20.js',P3+'story-scenes.js',P3+'story-engine.js',P4+'dinner-cards-30.js',P4+'coplay-and-keepsake.js']);
let out='// OTOMATİK ÜRETİLDİ: node tools/paket-cevir.mjs. Elle değiştirme; kaynak src/assets-pack/ altında.\n';const parca={};
for(const m of MODS){let s=fs.readFileSync(path.join(SRC,m),'utf8');
  s=s.replace(/^import\s*\{([^}]+)\}\s*from\s*'([^']+)';?$/gm,(_,names,from)=>{const g=GLOBAL_OF[from];if(!g)throw new Error('bilinmeyen import: '+from+' ('+m+')');return `const {${names}}=window.${g};`});
  s=s.replace(/^export\s+(?=(const|function|let|class|async)\b)/gm,'');
  if(/^\s*(import|export)\b/m.test(s))throw new Error('dönüştürülemeyen import/export: '+m);
  parca[m]=`\n// ---- ${m} ----\n(function(){'use strict';\n${s}\n})();\n`;out+=parca[m]}
const svg=f=>fs.readFileSync(path.join(SRC,f),'utf8').trim();
out+=`\nwindow.BDS_SCENES=${JSON.stringify({town:svg(P1+'town-map.svg'),terrarium:svg(P2+'terrarium-scene.svg'),bedtime:svg(P4+'bedtime-ritual-scene.svg')})};\n`;
// Sprint 10: açılışta kasaba ve uyku ritüeli sahneleri (akşam uygulama doğrudan Umi'yi Uyut ile açılabilir); teraryum sahnesi paket-masal.js'te (teraryum ekranları pk1b'yi bekler)
const sahne=`\nwindow.BDS_SCENES=Object.assign(window.BDS_SCENES||{},${JSON.stringify({town:svg(P1+'town-map.svg'),bedtime:svg(P4+'bedtime-ritual-scene.svg')})});\n`;
const sahne2=`\nwindow.BDS_SCENES=Object.assign(window.BDS_SCENES||{},${JSON.stringify({terrarium:svg(P2+'terrarium-scene.svg')})});\n`;
const bas='// OTOMATİK ÜRETİLDİ: node tools/paket-cevir.mjs (paket.js\'in {parca}). Elle değiştirme.\n';
const acilis=bas.replace('{parca}','açılış parçası')+MODS.filter(m=>!ERTELE.has(m)).map(m=>parca[m]).join('')+sahne;
const masal=bas.replace('{parca}','ertelenen parçası: masal motoru, sofra ve hatıra kartları, teraryum sahnesi')+MODS.filter(m=>ERTELE.has(m)).map(m=>parca[m]).join('')+sahne2;
fs.writeFileSync(path.join(ROOT,'paket.js'),umiAd(out));fs.writeFileSync(path.join(ROOT,'paket-acilis.js'),umiAd(acilis));fs.writeFileSync(path.join(ROOT,'paket-masal.js'),umiAd(masal));
console.log('paket.js hazır: '+Math.round(out.length/1024)+' KB (paket-acilis.js '+Math.round(acilis.length/1024)+' KB + paket-masal.js '+Math.round(masal.length/1024)+' KB)');
