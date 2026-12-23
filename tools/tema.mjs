#!/usr/bin/env node
// tools/tema.mjs — Tema motoru verisi: content/temalar/*.json → temalar.js (açılışta, küçük) + temalar-svg.js (sahne/kapak/çıkartma SVG'leri, gecikmeli).
// Bir tema = kelimeler (uygulama resim kimlikleri, PICS) + sahne + kapak + çıkartmalar + boyama sayfaları (Studio, STUDIO_PICS) + selam/mektup cümleleri + ev avı.
// Denetler: zorunlu alanlar, resim kimlikleri PICS'te var mı (data*.js okunur), boyama kimlikleri studio-boyama.js'te var mı, SVG dosyaları güvenli mi.
// Yeni tema eklemek = yeni JSON + `npm run tema` (kod değişmez). Kullanım: node tools/tema.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
// uygulamanın kendi veri dosyaları (depo kodu) — resim kimliklerini öğrenmek için yalıtılmış bağlamda okunur
const ctx={window:{},console};vm.createContext(ctx);
for(const f of ['data.js','data2.js','data3.js','data4.js','studio-boyama.js']){try{vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8').replace(/^const (\w+)=/gm,'var $1=').replace(/^let (\w+)=/gm,'var $1='),ctx,{filename:f})}catch(e){}}
const PIC=new Set((ctx.PICS||[]).map(p=>p.id)),SPIC=new Set((ctx.STUDIO_PICS||[]).map(p=>p.id)),EN={};for(const p of ctx.PICS||[])EN[p.id]=[p.en,p.tr];
if(!PIC.size)sorun.push('PICS okunamadı');
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const dir=path.join(ROOT,'content','temalar');const T=[],S={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort()){let t;try{t=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))}catch(e){sorun.push(f+': JSON bozuk');continue}
  for(const k of ['id','ad','en','ikon','renk','sahne','kapak','kelimeler','cikartmalar','boyama','selam','mektup','evAvi'])if(t[k]==null)sorun.push(f+': '+k+' yok');
  if(t.id+'.json'!==f)sorun.push(f+': id dosya adıyla aynı olmalı');
  const kel=(t.kelimeler||[]).filter(id=>{if(!PIC.has(id)){sorun.push(f+': resim yok (PICS): '+id);return false}return true});if(kel.length<4)sorun.push(f+': en az 4 kelime gerekli');
  for(const id of t.boyama||[])if(!SPIC.has(id))sorun.push(f+': boyama sayfası yok (STUDIO_PICS): '+id);
  S[t.id]={sahne:svg(t.sahne),kapak:svg(t.kapak),stk:(t.cikartmalar||[]).map(svg)};
  T.push({id:t.id,ad:t.ad,en:t.en,ikon:t.ikon,renk:t.renk,kelimeler:kel,words:kel.map(id=>EN[id]),nStk:(t.cikartmalar||[]).length,boyama:t.boyama||[],selam:t.selam,mektup:t.mektup,evAvi:t.evAvi})}
const head='// ÜRETİLDİ: node tools/tema.mjs — elle değiştirme. Kaynak: content/temalar/*.json + assets/studio/ (Studio ZIP)\n';
const js1=head+`const TEMALAR=${JSON.stringify(T)};\n`,js2=head+`window.BDS_TEMA_SVG=${JSON.stringify(S)};\n`;
const o1=path.join(ROOT,'temalar.js'),o2=path.join(ROOT,'temalar-svg.js');
if(sorun.length){console.error('tema:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if([[o1,js1],[o2,js2]].some(([f,s])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s)){console.error('temalar.js güncel değil: node tools/tema.mjs');process.exit(1)}console.log('tema: güncel ('+T.length+' tema)');process.exit(0)}
fs.writeFileSync(o1,js1);fs.writeFileSync(o2,js2);console.log(`tema: ${T.map(t=>t.id+' ('+t.kelimeler.length+' kelime)').join(', ')}; açılış ${Math.round(js1.length/1024)} KB, gecikmeli ${Math.round(js2.length/1024)} KB`);
