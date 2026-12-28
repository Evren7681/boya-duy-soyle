#!/usr/bin/env node
// tools/kesif.mjs — Keşif Merkezi verisi: content/kesif.json (kategoriler → sahne + kart grupları; Studio S3–S13 görselleri) →
//  · kesif.js      açılışta küçük: kategori adları, kart kimlikleri, iki dilli kelimeler (assets-S*.json'dan), kategori ikonları (küçük SVG)
//  · kesif-svg.js  gecikmeli: sahne ve kart SVG'leri (window.BDS_KESIF_SVG)
// Güvenlik: yalnız çizim öğeleri; script / on* / href / url() / image / use / text olan dosya reddedilir. Kimlikler silinir.
// Kullanım: node tools/kesif.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');const sorun=[];
const W={};for(const f of fs.readdirSync(path.join(ROOT,'content')).filter(f=>/^assets-S\d+\.json$/.test(f)))for(const a of JSON.parse(fs.readFileSync(path.join(ROOT,'content',f),'utf8')).items||[])W[a.path.replace(/^assets\/studio\//,'')]=[a.word_en,a.word_tr];
function svg(rel){const f=path.join(ROOT,'assets/studio',rel);if(!fs.existsSync(f)){sorun.push('dosya yok: '+rel);return ''}let t=fs.readFileSync(f,'utf8');
  if(/<script|\son[a-z]+\s*=|<foreignObject|<image|<use\b|href=|url\(|<text|<style/i.test(t)){sorun.push('güvensiz içerik: '+rel);return ''}
  return t.replace(/<!--[\s\S]*?-->/g,'').replace(/<\?xml[^>]*>/,'').replace(/\s+/g,' ').replace(/> </g,'><').replace(/\sid="[^"]*"/g,'').trim().replace(/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,'<svg $1>')}
const K=JSON.parse(fs.readFileSync(path.join(ROOT,'content','kesif.json'),'utf8'));const YOL={};const meta=[],SV={sahne:{},kart:{}};
for(const c of K.kategoriler){const m={id:c.id,ad:c.ad,en:c.en,pencere:c.pencere,ikon:svg(c.ikon),gruplar:[]};SV.sahne[c.id]=svg(c.sahne);
  for(const g of c.gruplar){const G={ad:g.ad,alt:g.alt,harf:!!g.harf,kartlar:[]};
    for(const k of g.kartlar){/* Sprint 37: farklı paketlerde aynı dosya adı (S13 ve S24 stk_sea_turtle) — sonraki pakete önek (eski kimlikler değişmez) */let id=path.basename(k,'.svg');if(YOL[id]&&YOL[id]!==k)id=k.split('/')[0]+'_'+id;YOL[id]=k;const w=(g.sozluk&&g.sozluk[id])||W[k];if(!w||!w[0]||!w[1]){sorun.push('kelime yok: '+k);continue}
      let en=String(w[0]).replace(/_/g,' ').trim(),tr=String(w[1]).trim();if(/^num_/.test(id.replace(/^stk_/,''))){const n=+id.slice(-2);en=['one','two','three','four','five','six','seven','eight','nine','ten'][n-1]||en}
      G.kartlar.push({id,en,tr});SV.kart[id]=svg(k)}
    m.gruplar.push(G)}
  meta.push(m)}
const head='// ÜRETİLDİ: node tools/kesif.mjs — elle değiştirme. Kaynak: content/kesif.json + assets/studio/ (Studio ZIP)\n';
const js1=head+`const KESIF=${JSON.stringify(meta)};\n`,js2=head+`window.BDS_KESIF_SVG=${JSON.stringify(SV)};\n`;
const o1=path.join(ROOT,'kesif.js'),o2=path.join(ROOT,'kesif-svg.js');
if(sorun.length){console.error('kesif:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if([[o1,js1],[o2,js2]].some(([f,s])=>!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==s)){console.error('kesif.js güncel değil: node tools/kesif.mjs');process.exit(1)}console.log('kesif: güncel');process.exit(0)}
fs.writeFileSync(o1,js1);fs.writeFileSync(o2,js2);console.log(`kesif: ${meta.length} kategori, ${meta.reduce((a,c)=>a+c.gruplar.reduce((b,g)=>b+g.kartlar.length,0),0)} kart; açılış ${Math.round(js1.length/1024)} KB, gecikmeli ${Math.round(js2.length/1024)} KB`);
