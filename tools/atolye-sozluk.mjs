#!/usr/bin/env node
// tools/atolye-sozluk.mjs — Sprint 13: atölyelerde duyulup resimli sözlükte (PICS) olmayan kelimeler → atolye-sozluk.js (gecikmeli, window.BDS_XW).
// Çizimler atölyelerin kendi Studio görselleri (atolye7-svg.js / atolye8-svg.js, zaten süzgeçten geçmiş); yeni çizim üretilmez.
// Bu kelimeler yalnız oyunlarda ve aralıklı tekrarda kullanılır (boyama listesi ve sayılar değişmez). Kullanım: node tools/atolye-sozluk.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
// resimli sözlük
const ctx={window:{},document:{},console};vm.createContext(ctx);
vm.runInContext(['data.js','data2.js','data3.js','data4.js'].filter(f=>fs.existsSync(path.join(ROOT,f))).map(rd).join('\n;\n')+'\n;globalThis.__P=PICS.map(p=>p.en);',ctx);
const HAVE=new Set(ctx.__P.map(s=>String(s).toLowerCase()));
// atölye dizileri (depodaki kendi kodumuz): [çizim, İngilizce, Türkçe, atölye]
const arr=(src,name)=>{const m=src.match(new RegExp('const '+name+'=(\\[[\\s\\S]*?\\]\\]);'));if(!m)throw new Error(name+' bulunamadı');return Function('return '+m[1])()};
const a7=rd('atolye7.js'),a8=rd('atolye8.js');const W=[];
const add=(a,en,tr,src)=>{if(a&&en)W.push({a,en:String(en).toLowerCase(),tr,src})};
arr(a7,'FOODS').forEach(f=>add(f[0],f[1],f[2],'firin'));arr(a7,'PETS').forEach(p=>add(p[0],p[1],p[2],'vet'));
arr(a7,'SEAS').forEach(s=>add(s[0],s[1],s[2],'mevsim'));arr(a7,'DAY').forEach(d=>add(d[0],d[1],d[2],'gun'));
arr(a8,'TRASH').forEach(t=>add(t[0],t[2],t[3],'geri'));arr(a8,'BLK').forEach(b=>add(b[0],b[1],b[2],'muhendis'));
arr(a8,'SEN').forEach(s=>add(s[0],s[1],s[2],'duyu'));arr(a8,'HAB').forEach(h=>add(h[0],h[1],h[2],'saglik'));
// görseller
const bundle=f=>{const t=rd(f),i=t.indexOf('=');return JSON.parse(t.slice(i+1).trim().replace(/;\s*$/,''))};
const SV=Object.assign({},bundle('atolye7-svg.js'),bundle('atolye8-svg.js'));
const seen=new Set(),out=[],eksik=[];
for(const w of W){if(HAVE.has(w.en)||seen.has(w.en))continue;seen.add(w.en);const s=SV[w.a];if(!s){eksik.push(w.a);continue}
  const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m){eksik.push(w.a);continue}
  // oyun kartı 300×300; dış kalemin (oyun resimlerinin beyaz dolgu + lacivert çizgi) bu çizime geçmemesi için varsayılanlar geri kurulur
  const svg=`<g fill="#000" stroke="none" stroke-width="1"><svg x="0" y="0" width="300" height="300" viewBox="${m[1]}" preserveAspectRatio="xMidYMid meet">${m[2]}</svg></g>`;
  const ph=/\s/.test(w.en);out.push({id:'xw_'+w.en.replace(/\s+/g,'_'),en:w.en,tr:w.tr,src:w.src,th:'atolye',xw:1,...(ph?{ph:1,minAge:5}:{}),svg})}
const body=`// ÜRETİLDİ: node tools/atolye-sozluk.mjs — elle değiştirme. Kaynak: atolye7.js / atolye8.js dizileri + atolye7-svg.js / atolye8-svg.js\nwindow.BDS_XW=${JSON.stringify(out)};\nif(typeof XPICS!=='undefined')window.BDS_XW.forEach(p=>{if(!XPICS.some(x=>x.id===p.id))XPICS.push(p)});\n`;
const F=path.join(ROOT,'atolye-sozluk.js');
if(DENETLE){const cur=fs.existsSync(F)?fs.readFileSync(F,'utf8'):'';if(cur!==body){console.error('atolye-sozluk.js güncel değil: node tools/atolye-sozluk.mjs');process.exit(1)}console.log('atolye-sozluk: güncel');process.exit(0)}
fs.writeFileSync(F,body);console.log(`atolye-sozluk: ${out.length} kelime (${out.filter(x=>x.ph).length} çok sözcüklü, 5+ yaş), ${Math.round(body.length/1024)} KB${eksik.length?'; çizimi bulunamayan: '+eksik.join(', '):''}`);
console.log(out.map(x=>x.en).join(', '));
