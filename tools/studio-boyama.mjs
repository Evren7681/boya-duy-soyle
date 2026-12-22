#!/usr/bin/env node
// tools/studio-boyama.mjs — Studio ZIP boyama sayfalarını (content/coloring-S<n>.json + assets/studio/…) uygulamanın boyama listesine (PICS) bağlar.
// Üretir: studio-boyama.js (açılışta data*.js'ten sonra, app.js'ten önce yüklenir). Dönüşüm metin üzerinde yapılır; SVG içindeki hiçbir şey çalıştırılmaz.
//  · r01… bölge kimlikleri → class="r" data-k="r01" (uygulamanın dokun-doldur bölgesi), fill="none" kalkar (boş bölge beyaz görünür)
//  · 1024'lük çizim uygulamanın 300'lük alanına ölçeklenir; çizgi kalınlığı uygulamanın çizgisine (6 px) denk gelecek biçimde büyütülür
//  · zorluk → yaş: easy 5 yaşa kadar, medium 6 yaştan itibaren, hard 6 yaştan (Sprint 2'de ebeveyn ayarıyla değiştirilebilir olacak)
//  · tema eşlemesi: Studio teması uygulamada varsa aynı ad, yoksa TEMA tablosu
// Kullanım: node tools/studio-boyama.mjs [--denetle]
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');const DENETLE=process.argv.includes('--denetle');
const TEMA={space:'sky',music:'music',animals:'wild',ocean:'sea',sea:'sea',forest:'plants',vehicles:'land',food:'meals',fruits:'fruits',shapes:'shapes',numbers:'numbers'};
const YAS={easy:{maxAge:5},medium:{minAge:6},hard:{minAge:6}};
const kat=fs.readdirSync(path.join(ROOT,'content')).filter(f=>/^coloring-S\d+\.json$/.test(f)).sort();
const L=[],sorun=[];
for(const f of kat){const K=JSON.parse(fs.readFileSync(path.join(ROOT,'content',f),'utf8'));for(const p of K.pages||[]){const file=path.join(ROOT,p.path);if(!fs.existsSync(file)){sorun.push('dosya yok: '+p.path);continue}
  let t=fs.readFileSync(file,'utf8');if(/<script|\son[a-z]+=|<foreignObject|<image/i.test(t)){sorun.push('güvensiz içerik: '+p.path);continue}
  const vb=(t.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/)||[]).slice(1).map(Number);const W=vb[0]||1024;const sc=+(300/W).toFixed(5),sw=Math.round(6/sc*0.95);
  let inner=t.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<!--[\s\S]*?-->/g,'')
    .replace(/<rect x="0" y="0" width="\d+" height="\d+" fill="#FFFFFF"\s*\/>/i,'')
    .replace(/\sid="(r\d{2,3})"/g,' class="r" data-k="$1"').replace(/(<[^>]*class="r"[^>]*?)\sfill="none"/g,'$1')
    .replace(/stroke-width="6"/g,`stroke-width="${sw}"`).replace(/\s+/g,' ').trim();
  const n=(inner.match(/class="r"/g)||[]).length;if(!n){sorun.push('bölge yok: '+p.path);continue}
  const id='st'+K.sprint.replace('S','')+'_'+path.basename(p.path,'.svg').replace(/^col_/,'');
  L.push(Object.assign({id,th:TEMA[p.theme]||p.theme,en:String(p.word_en).toLowerCase(),tr:String(p.word_tr).toLocaleLowerCase('tr'),main:'r01',
    svg:`<g transform="scale(${sc})">${inner}</g>`,tier:'free',studio:K.sprint,dif:p.difficulty},YAS[p.difficulty]||{}))}}
const js=`// ÜRETİLDİ: node tools/studio-boyama.mjs — elle değiştirme. Kaynak: content/coloring-S*.json + assets/studio/ (Studio ZIP'leri, tools/import-assets.mjs)\n`+
`// ${L.length} boyama sayfası; yaş: easy ≤5, medium/hard ≥6\n(function(){if(typeof PICS==='undefined')return;const L=${JSON.stringify(L)};for(const p of L)if(!PICS.some(x=>x.id===p.id))PICS.push(p)})();\n`;
const out=path.join(ROOT,'studio-boyama.js');
if(sorun.length){console.error('studio-boyama:\n - '+sorun.join('\n - '));process.exit(1)}
if(DENETLE){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==js){console.error('studio-boyama.js güncel değil: node tools/studio-boyama.mjs');process.exit(1)}console.log('studio-boyama: güncel ('+L.length+' sayfa)');process.exit(0)}
fs.writeFileSync(out,js);console.log(`studio-boyama.js: ${L.length} sayfa (${[...new Set(L.map(p=>p.th))].join(', ')}), ${Math.round(js.length/1024)} KB`);
