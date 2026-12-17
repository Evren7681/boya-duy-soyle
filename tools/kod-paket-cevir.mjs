// Stüdyo kod paketlerini (src/assets-pack/studio-drops/NN-*/ içinde INTEGRATION_CONTRACT.md olan klasörler) düz betiğe çevirir: studio-paketler.js
// Kodu ÇALIŞTIRMAZ; yalnız metni denetler (ağ, eval, depolama, DOM, zamanlayıcı, betik etiketi, dış bağlantı yok), klasör içi import'ları
// sıraya koyar ve import/export sözdizimini söker. Her klasör kendi kapalı işlevinde durur; dışarıya yalnız kendi window.BDS_* adını açar.
// Çalıştırma: node tools/kod-paket-cevir.mjs   (--denetle: dosya güncel mi diye bak, yazma)
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const SRC=path.join(ROOT,'src/assets-pack/studio-drops');
const OUT=path.join(ROOT,'studio-paketler.js');
const YASAK=/\b(fetch|eval|Function|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|document|navigator|importScripts|setTimeout|setInterval|postMessage|require|process|globalThis|location|cookie)\b|<script|javascript:|\son[a-z]+\s*=|(href|src)\s*=\s*["'](https?:|\/\/)|import\s*\(/;
const temizle=s=>s.replace(/https?:\/\/www\.w3\.org\/(2000\/svg|1999\/xlink)/g,'').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/(^|[^:])\/\/.*$/gm,'$1');
// "window.BDS_X = {" atamasından önceki "typeof window" denetimi izinlidir; başka window kullanımı yok
const windowOk=s=>(s.match(/\bwindow\s*[.[]/g)||[]).length===(s.match(/\bwindow\.BDS_[A-Z0-9_]+\s*=/g)||[]).length;
export function paketler(){return fs.readdirSync(SRC,{withFileTypes:true}).filter(d=>d.isDirectory()&&/^\d\d[a-z]?-/.test(d.name)&&fs.existsSync(path.join(SRC,d.name,'INTEGRATION_CONTRACT.md'))).map(d=>d.name).sort()}
function cevirPaket(ad){const dir=path.join(SRC,ad),dosyalar=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort(),parca={},bag={},globaller=[];
  for(const f of dosyalar){let s=fs.readFileSync(path.join(dir,f),'utf8');const t=temizle(s);
    t.split('\n').forEach((l,i)=>{if(YASAK.test(l))throw new Error(`${ad}/${f}:${i+1}: izin verilmeyen ifade: ${l.trim().slice(0,100)}`)});
    if(!windowOk(t))throw new Error(`${ad}/${f}: window yalnız window.BDS_* ataması için kullanılabilir`);
    bag[f]=[];
    s=s.replace(/^\s*import\s*\{[\s\S]*?\}\s*from\s*['"]([^'"]+)['"];?[ \t]*$/gm,(m,yol)=>{const h=path.basename(yol);if(!/^\.\/[a-z0-9_-]+\.js$/.test(yol)||!dosyalar.includes(h))throw new Error(`${ad}/${f}: beklenmeyen import: ${yol}`);bag[f].push(h);return ''});
    if(/^\s*import\b/m.test(s))throw new Error(`${ad}/${f}: çözülemeyen import`);
    s=s.replace(/^\s*export\s*\{[\s\S]*?\};?[ \t]*$/gm,'').replace(/^export\s+(const|function|let|class)\s/gm,'$1 ');
    if(/^\s*export\b/m.test(s))throw new Error(`${ad}/${f}: çözülemeyen export`);
    (s.match(/window\.(BDS_[A-Z0-9_]+)\s*=/g)||[]).forEach(g=>globaller.push(g.replace(/^window\.|\s*=$/g,'')));parca[f]=s}
  const sira=[],ziyaret=new Set(),git=(f,yol=[])=>{if(yol.includes(f))throw new Error(`${ad}: döngüsel import ${yol.concat(f).join(' → ')}`);if(ziyaret.has(f))return;bag[f].forEach(d=>git(d,yol.concat(f)));ziyaret.add(f);sira.push(f)};
  dosyalar.forEach(f=>git(f));if(!globaller.length)throw new Error(`${ad}: window.BDS_* bulunamadı`);
  return {ad,globaller,kod:`// ---- ${ad} (${sira.join(', ')}) ----\n(function(){'use strict';\n${sira.map(f=>parca[f]).join('\n')}\n})();\n`}}
export function uret(){const P=paketler().filter(ad=>fs.readdirSync(path.join(SRC,ad)).some(f=>f.endsWith('.js'))).map(cevirPaket),tum=P.flatMap(p=>p.globaller);
  if(new Set(tum).size!==tum.length)throw new Error('iki paket aynı window.BDS_* adını kullanıyor');
  return {P,kod:`// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (${P.map(p=>p.ad.slice(0,3).replace(/-$/,'')).join(', ')})\n${P.map(p=>p.kod).join('')}`}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const {P,kod}=uret();
  if(process.argv.includes('--denetle')){const eski=fs.existsSync(OUT)?fs.readFileSync(OUT,'utf8'):'';if(eski!==kod){console.error('studio-paketler.js güncel değil: node tools/kod-paket-cevir.mjs');process.exit(1)}console.log('studio-paketler.js güncel');}
  else{fs.writeFileSync(OUT,kod);console.log(`studio-paketler.js yazıldı (${Math.round(kod.length/1024)} KB): ${P.map(p=>`${p.ad} → ${p.globaller.join(',')}`).join(' · ')}`)}}
