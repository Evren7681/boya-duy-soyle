// Paket 01 (src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar) ES modüllerini düz betiğe çevirir: bobo-pack01.js
// Kodu ÇALIŞTIRMAZ; yalnız metni denetler (ağ, eval, depolama, betik etiketi yok) ve import/export satırlarını söker.
// Çalıştırma: node tools/bobo01-cevir.mjs   (--denetle: yalnız güncel mi diye bak, yazma)
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const DIR=path.join(ROOT,'src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar');
const OUT=path.join(ROOT,'bobo-pack01.js');
const YASAK=/\b(fetch|eval|Function|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|document\.|navigator\.|importScripts|setTimeout|setInterval|postMessage)\b|<script|javascript:|\son[a-z]+\s*=|(href|src)\s*=\s*["'](https?:|\/\/)/;
function cevir(ad){let s=fs.readFileSync(path.join(DIR,ad),'utf8');
  const satirlar=s.split('\n');satirlar.forEach((l,i)=>{const t=l.replace(/https?:\/\/www\.w3\.org\/2000\/svg/g,'');if(YASAK.test(t))throw new Error(`${ad}:${i+1}: izin verilmeyen ifade: ${l.trim().slice(0,90)}`)});
  return satirlar.filter(l=>{const t=l.trim();if(/^import\s/.test(t)){if(!/from\s+['"]\.\/bobo-accessories\.js['"];?$/.test(t))throw new Error(`${ad}: beklenmeyen import: ${t}`);return false}
      return !/^export\s*\{[^}]*\};?$/.test(t)})
    .map(l=>l.replace(/^export\s+(const|function)\s/,'$1 ')).join('\n')}
const kod=`// ÜRETİLDİ: node tools/bobo01-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/01-bobo-duygu-ve-pozlar/
(function(){'use strict';
${cevir('bobo-accessories.js')}
${cevir('bobo-library.js')}
})();
`;
if(!/window\.BDS_BOBO_PACK01\s*=/.test(kod))throw new Error('window.BDS_BOBO_PACK01 bulunamadı');
if(process.argv.includes('--denetle')){const eski=fs.existsSync(OUT)?fs.readFileSync(OUT,'utf8'):'';if(eski!==kod){console.error('bobo-pack01.js güncel değil: node tools/bobo01-cevir.mjs');process.exit(1)}console.log('bobo-pack01.js güncel');}
else{fs.writeFileSync(OUT,kod);console.log(`bobo-pack01.js yazıldı (${Math.round(kod.length/1024)} KB)`)}
