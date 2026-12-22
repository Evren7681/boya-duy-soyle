// Stüdyo kod paketlerini (src/assets-pack/studio-drops/NN-*/ içinde INTEGRATION_CONTRACT.md olan klasörler) düz betiğe çevirir: studio-paketler.js
// Kodu ÇALIŞTIRMAZ; yalnız metni denetler (ağ, eval, depolama, DOM, zamanlayıcı, betik etiketi, dış bağlantı yok), klasör içi import'ları
// sıraya koyar ve import/export sözdizimini söker. Her klasör kendi kapalı işlevinde durur; dışarıya yalnız kendi window.BDS_* adını açar.
// Çalıştırma: node tools/kod-paket-cevir.mjs   (--denetle: dosya güncel mi diye bak, yazma)
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {umiAd} from './ad-umi.mjs';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const SRC=path.join(ROOT,'src/assets-pack/studio-drops');
const OUT=path.join(ROOT,'studio-paketler.js');
const YASAK=/\b(fetch|eval|Function|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB|document|navigator|importScripts|setTimeout|setInterval|postMessage|require|process|globalThis|location)\b|\.cookie\b|<script|javascript:|\son[a-z]+\s*=|(href|src)\s*=\s*["'](https?:|\/\/)|import\s*\(/;
const temizle=s=>s.replace(/https?:\/\/www\.w3\.org\/(2000\/svg|1999\/xlink)/g,'').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' ')).replace(/(^|[^:])\/\/.*$/gm,'$1');
// "window.BDS_X = {" atamasından önceki "typeof window" denetimi izinlidir; başka window kullanımı yok
// Web Audio: paketin yazdığı tek ifade "window.AudioContext || window.webkitAudioContext" uygulamanın kendi ses bağlamına yönlendirilir
// (__bdsSes: ses kapalıysa null döner, açıksa app.js'in tek AudioContext'ini veren kurucu). Paket tarayıcının ses API'sine doğrudan dokunmaz.
const SES_RE=/\bwindow\.AudioContext\s*\|\|\s*window\.webkitAudioContext\b/g;
const SES_KAPAT=/setTimeout\(\s*\(\)\s*=>\s*ctx\.close\(\)\.catch\(\(\)\s*=>\s*\{\s*\}\)\s*,\s*\d+\s*\);?/g;
const SES_YARDIM="const __bdsSes=()=>{const S=typeof window!=='undefined'&&window.BDS_SES;if(!S||!S.on())return null;const c=S.ctx();return c?function(){return c}:null};\n";
const windowOk=s=>(s.match(/\bwindow\s*[.[]/g)||[]).length===(s.match(/\bwindow\.BDS_[A-Z0-9_]+\s*=/g)||[]).length;
// 43 ve sonrası (v2 kitleri) INTEGRATION_CONTRACT.md yerine manifest.json'da "module" alanıyla gelir; aynı metin denetiminden geçer
const v2Kit=ad=>{try{const m=JSON.parse(fs.readFileSync(path.join(SRC,ad,'manifest.json'),'utf8'));return parseInt(ad,10)>=43&&typeof m.module==='string'&&fs.existsSync(path.join(SRC,ad,m.module))}catch(e){return false}};
export function paketler(){return fs.readdirSync(SRC,{withFileTypes:true}).filter(d=>d.isDirectory()&&/^\d\d[a-z]?-/.test(d.name)&&(fs.existsSync(path.join(SRC,d.name,'INTEGRATION_CONTRACT.md'))||v2Kit(d.name))).map(d=>d.name).sort()}
// Denetimden geçmeyen ve uygulamanın zaten kendisi yaptığı işlevler okunmadan önce metinden çıkarılır (paket kodu çalıştırılmaz):
// 46 playMelodySequence (zamanlayıcıyla nota dizisi; uygulama tone() ile çalar), 56 speakBilingualText / stopStorySpeech (tarayıcı konuşmasına
// doğrudan erişir; uygulama say() / sayTr() ve aile kayıtlarını kullanır). İşlev gövdesi süslü ayraç sayılarak silinir, nesnedeki adı da kaldırılır.
const CIKAR={'46':['playMelodySequence'],'56':['speakBilingualText','stopStorySpeech']};
function cikarIslev(s,ad,n){const i=s.indexOf(`export function ${n}(`);if(i<0)throw new Error(`${ad}: çıkarılacak işlev yok: ${n}`);
  let j=s.indexOf('{',s.indexOf(')',i)),d=0;for(;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'){d--;if(!d)break}}
  s=s.slice(0,i)+`/* ${n}: dönüştürmede çıkarıldı (tools/kod-paket-cevir.mjs CIKAR) */`+s.slice(j+1);
  return s.replace(new RegExp(`^\\s*${n},?[ \\t]*\\n`,'m'),'')}
function cevirPaket(ad){const dir=path.join(SRC,ad),dosyalar=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort(),parca={},bag={},globaller=[];
  for(const f of dosyalar){let s=fs.readFileSync(path.join(dir,f),'utf8');for(const n of CIKAR[ad.slice(0,2)]||[])if(s.includes(`export function ${n}(`))s=cikarIslev(s,ad,n);s=s.replace(SES_RE,'__bdsSes()');
    // ortak ses bağlamı kapatılmaz: paketin "her seste yeni bağlam aç, sonra kapat" kalıbı yalnız bu biçimiyle kaldırılır
    if(s.includes('__bdsSes()'))s=s.replace(SES_KAPAT,'/* ortak ses bağlamı kapatılmaz */');const t=temizle(s);
    if(t.includes('__bdsSes()')&&/\.close\s*\(/.test(t))throw new Error(`${ad}/${f}: ortak ses bağlamını kapatan kod var`);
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
  return {ad,globaller,kod:`// ---- ${ad} (${sira.join(', ')}) ----\n(function(){'use strict';\n${sira.some(f=>parca[f].includes('__bdsSes()'))?SES_YARDIM:''}${sira.map(f=>parca[f]).join('\n')}\n})();\n`}}
// Açılış bütçesi: 01–15 açılışta yüklenir (studio-paketler.js); 16 ve sonrası (dünya ekranları, şenlik/keşif hikâyeleri) ayrı dosyada,
// yalnız Oyunlar / Masallar ekranına girilince yüklenir (studio-paketler-2.js, app.js pk2()).
const OUT2=path.join(ROOT,'studio-paketler-2.js');export const GEC=ad=>{const n=parseInt(ad,10);return n>=16&&n<43&&!(n>=40&&n<=42)};
// 43 ve sonrası (v2 ekran kitleri): studio-paketler-3.js, açılışı bekletmez; uygulama ilk çizimden sonra boşta yükler (app.js pk3()).
const OUT3=path.join(ROOT,'studio-paketler-3.js');export const UC=ad=>parseInt(ad,10)>=43;  // 40–42 uygulama kabuğu: açılışta
const baslik=L=>`// ÜRETİLDİ: node tools/kod-paket-cevir.mjs; elle değiştirme. Kaynak: src/assets-pack/studio-drops/NN-*/ (${L.map(p=>p.ad.slice(0,3).replace(/-$/,'')).join(', ')})\n${L.map(p=>p.kod).join('')}`;
export function uret(){const P=paketler().filter(ad=>fs.readdirSync(path.join(SRC,ad)).some(f=>f.endsWith('.js'))).map(cevirPaket),tum=P.flatMap(p=>p.globaller);
  if(new Set(tum).size!==tum.length)throw new Error('iki paket aynı window.BDS_* adını kullanıyor');
  return {P,kod:umiAd(baslik(P.filter(p=>!GEC(p.ad)&&!UC(p.ad)))),kod2:umiAd(baslik(P.filter(p=>GEC(p.ad)))),kod3:umiAd(baslik(P.filter(p=>UC(p.ad))))}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const {P,kod,kod2,kod3}=uret();
  if(process.argv.includes('--denetle')){for(const [f,k] of [[OUT,kod],[OUT2,kod2],[OUT3,kod3]]){const eski=fs.existsSync(f)?fs.readFileSync(f,'utf8'):'';if(eski!==k){console.error(`${path.basename(f)} güncel değil: node tools/kod-paket-cevir.mjs`);process.exit(1)}}console.log('studio-paketler.js + -2 + -3 güncel');}
  else{fs.writeFileSync(OUT,kod);fs.writeFileSync(OUT2,kod2);fs.writeFileSync(OUT3,kod3);console.log(`studio-paketler.js (${Math.round(kod.length/1024)} KB) + studio-paketler-2.js (${Math.round(kod2.length/1024)} KB) + studio-paketler-3.js (${Math.round(kod3.length/1024)} KB): ${P.map(p=>`${p.ad} → ${p.globaller.join(',')}`).join(' · ')}`)}}
