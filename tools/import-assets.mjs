#!/usr/bin/env node
// tools/import-assets.mjs — Studio ZIP içe aktarma (yeni sprint planı, "STUDIO ZIP'İ NASIL KULLANILIR")
// Girdi: ZIP dosyası ya da açılmış klasör; kökte BDS_assets_S<sprint>/ ve içinde manifest.json, style/, characters/, coloring/<tema>/<zorluk>/, scenes/, ui/icons/, stickers/, brand/.
// manifest.json: her dosya için { path, type, theme, difficulty, word_en, word_tr, regions, age_band, meb_skill }.
// Yapar: manifest'i okur; SVG'leri denetler (betik, olay öznitelikleri, dış bağlantı, gömülü görüntü YASAK; boyama sayfasında r01… kapalı alanlar
// ve manifest'teki regions sayısıyla eşleşme); geçenleri assets/studio/S<n>/ altına AYNI YAPIYLA kopyalar; content/coloring-S<n>.json (boyama) ve content/assets-S<n>.json (tüm varlıklar) kataloglarını üretir.
// Manifest'te olmayan ya da kurala uymayan dosyalar kullanılmaz, content/import-S<n>-rapor.md'de listelenir (sessizce atlanmaz).
// Güvenlik: ZIP içeriği güvenilmez veridir; hiçbir .js çalıştırılmaz, yalnız SVG/JSON/CSS metni okunur.
// Kullanım: node tools/import-assets.mjs <zip|klasör> [--kuru]   (--kuru: yalnız rapor, dosya yazmaz)
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const ARG=process.argv.slice(2);const KURU=ARG.includes('--kuru');const GIRDI=ARG.find(a=>!a.startsWith('--'));
const OUT_ROOT=process.env.IMPORT_OUT||ROOT; // testler geçici klasöre yazar
if(!GIRDI){console.error('kullanım: node tools/import-assets.mjs <zip|klasör> [--kuru]');process.exit(2)}
const TYPES=['coloring','character','scene','icon','sticker','brand','style'];const DIFF=['easy','medium','hard'];const BANDS=['3-4','5','6-7'];
const SK=['türkçe','matematik','fen','sosyal','hareket ve sağlık','sanat','müzik'];
// Studio'nun ASCII / eşanlamlı etiketleri için açık eşleme (rapora yazılır; sessiz kabul yok). "genel" = beceri alanı olmayan sahne / ikon / marka.
const SK_ALIAS={muzik:'müzik',turkce:'türkçe',dil:'türkçe',doga:'fen',bilim:'fen',hareket:'hareket ve sağlık',saglik:'hareket ve sağlık',zaman:'matematik',gunluk:'sosyal',fen_doga:'fen',sosyal_duygusal:'sosyal',dil_gelisimi:'türkçe',genel:null,
  /* S28–S33 (Sprint 37): MEB okul öncesi programında ince motor "Hareket ve Sağlık" alanında; dikkat/odaklanma algısal beceri olarak matematik alanında */
  ince_motor:'hareket ve sağlık',dikkat_ve_odaklanma:'matematik',bilissel:'matematik'};const eslenen={};
// Sprint 7: Studio'nun geniş yaş bandı, zorluğa göre açıkça daraltılır (raporda listelenir); başka değerler reddedilir.
const AB_ALIAS={'3-5':{easy:'3-4'},'5-7':{medium:'5',hard:'6-7'}};const yasEsl={};
// Sprint 7: zorluk klasörü olmayan boyama yolu (coloring/<tema>/<dosya>.svg) dosyadaki zorluğa göre coloring/<tema>/<zorluk>/ altına yerleşir (raporda listelenir).
const tasinan=[];const hedefYol={};
const IZINLI_UZANTI=new Set(['.svg','.json','.css','.png','.webp','.md','.txt']);
// --- girdi: ZIP ise geçici klasöre aç (unzip), değilse klasörü kullan ---
let kaynak=path.resolve(GIRDI),tmp=null;
if(fs.statSync(kaynak).isFile()){tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bds-import-'));execFileSync('unzip',['-q','-o',kaynak,'-d',tmp]);kaynak=tmp}
const kok=(()=>{const d=fs.readdirSync(kaynak).find(x=>/^BDS_assets_S\d+$/.test(x)&&fs.statSync(path.join(kaynak,x)).isDirectory());if(d)return path.join(kaynak,d);if(/^BDS_assets_S\d+$/.test(path.basename(kaynak)))return kaynak;return null})();
if(!kok){console.error('BDS_assets_S<n>/ kök klasörü bulunamadı');process.exit(1)}
const SPR=path.basename(kok).replace('BDS_assets_','');
const hatalar=[],uyari=[],ok=[];const rel=p=>path.relative(kok,p).split(path.sep).join('/');
const yuru=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?yuru(path.join(d,e.name)):[path.join(d,e.name)]);
const tumu=yuru(kok).map(rel).filter(p=>p!=='manifest.json');
let M;try{M=JSON.parse(fs.readFileSync(path.join(kok,'manifest.json'),'utf8'))}catch(e){console.error('manifest.json okunamadı: '+e.message);process.exit(1)}
const kayitlar=Array.isArray(M)?M:(M.files||M.assets||[]);if(!Array.isArray(kayitlar)||!kayitlar.length){console.error('manifest.json içinde dosya listesi yok');process.exit(1)}
// --- SVG denetimi (metin olarak; çalıştırılmaz) ---
function svgDenetle(txt,kay){const s=[];
  if(!/^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(txt))s.push('SVG ile başlamıyor');
  if(/<script[\s>]/i.test(txt))s.push('<script> var');if(/\son[a-z]+\s*=/i.test(txt))s.push('olay özniteliği (onclick vb.) var');
  if(/(?:xlink:)?href\s*=\s*["'](?!#)/i.test(txt))s.push('dış bağlantı (href) var');if(/<foreignObject/i.test(txt))s.push('<foreignObject> var');
  if(/<image[\s>]/i.test(txt))s.push('gömülü görüntü (<image>) var');if(/url\(\s*["']?(?!#)/i.test(txt))s.push('dış url() var');
  if(kay.type==='coloring'){const ids=[...txt.matchAll(/\sid\s*=\s*["'](r\d{2,3})["']/g)].map(m=>m[1]);const uniq=new Set(ids);
    if(!ids.length)s.push('boyama sayfasında r01… bölgesi yok');else{if(uniq.size!==ids.length)s.push('aynı bölge kimliği iki kez');
      const beklenen=Array.from({length:uniq.size},(_,i)=>'r'+String(i+1).padStart(2,'0'));if(beklenen.some(x=>!uniq.has(x)))s.push('bölge kimlikleri r01’den sırayla değil');
      const n=Array.isArray(kay.regions)?kay.regions.length:+kay.regions;if(n&&n!==uniq.size)s.push(`manifest ${n} bölge diyor, dosyada ${uniq.size}`)}}
  return s}
// --- manifest kayıtlarını denetle ---
const katalog=[];const tumKatalog=[];const gorulen=new Set();
for(const k of kayitlar){const p=String(k.path||'').replace(/^\.?\//,'');const e=[];
  if(!p)e.push('path yok');if(p.includes('..'))e.push('path klasör dışına çıkıyor');if(gorulen.has(p))e.push('aynı path iki kez');gorulen.add(p);
  if(!TYPES.includes(k.type))e.push(`type "${k.type}" bilinmiyor (${TYPES.join(', ')})`);
  if(k.type==='coloring'){if(!DIFF.includes(k.difficulty))e.push(`difficulty "${k.difficulty}" (easy/medium/hard)`);if(!k.theme)e.push('theme yok');
    if(!k.word_en||!k.word_tr)e.push('word_en / word_tr yok');if(!p.startsWith(`coloring/${k.theme}/${k.difficulty}/`)){const m=p.match(/^coloring\/([^/]+)\/([^/]+\.svg)$/i);if(m&&m[1]===k.theme&&DIFF.includes(k.difficulty)){hedefYol[p]=`coloring/${k.theme}/${k.difficulty}/${m[2]}`}else{/* Sprint 37: tema klasörü de olmayan düz yol (coloring/<dosya>.svg; S28–S32): dosya adında tema geçiyorsa manifest'teki tema ve zorlukla yerleşir */const d=p.match(/^coloring\/([^/]+\.svg)$/i);if(d&&k.theme&&/^[a-z0-9_]+$/.test(k.theme)&&d[1].includes(k.theme)&&DIFF.includes(k.difficulty)){hedefYol[p]=`coloring/${k.theme}/${k.difficulty}/${d[1]}`}else e.push(`yol coloring/${k.theme}/${k.difficulty}/ altında değil`)}}}
  const ab=[].concat(k.age_band||[]).map(a=>{const m=AB_ALIAS[a]&&AB_ALIAS[a][k.difficulty];if(m){const y=`${a} (${k.difficulty}) → ${m}`;yasEsl[y]=(yasEsl[y]||0)+1;return m}return a});if(k.type==='coloring'&&(!ab.length||ab.some(a=>!BANDS.includes(a))))e.push(`age_band "${ab}" (3-4, 5, 6-7)`);
  const ms0=[].concat(k.meb_skill||[]),ms=[];for(const x of ms0){if(SK.includes(x)){ms.push(x);continue}if(Object.prototype.hasOwnProperty.call(SK_ALIAS,x)){eslenen[x]=(eslenen[x]||0)+1;if(SK_ALIAS[x])ms.push(SK_ALIAS[x]);continue}e.push(`meb_skill "${x}" bilinmiyor`)}
  if(k.type==='coloring'&&!ms.length)e.push('boyama sayfasında beceri alanı yok (meb_skill)');
  const tam=path.join(kok,p);if(p&&!fs.existsSync(tam))e.push('dosya ZIP içinde yok');
  if(!e.length&&path.extname(p).toLowerCase()==='.svg'){const t=fs.readFileSync(tam,'utf8');e.push(...svgDenetle(t,k))}
  if(e.length){hatalar.push({path:p||'(boş)',sorun:e});continue}
  const q=hedefYol[p]||p;if(q!==p)tasinan.push(`${p} → ${q}`);
  ok.push(p);tumKatalog.push({path:`assets/studio/${SPR}/${q}`,type:k.type,theme:k.theme||'',word_en:k.word_en||'',word_tr:k.word_tr||'',age_band:ab,meb_skill:ms});if(k.type==='coloring')katalog.push({id:path.basename(q,'.svg'),path:`assets/studio/${SPR}/${q}`,theme:k.theme,difficulty:k.difficulty,word_en:k.word_en,word_tr:k.word_tr,
    regions:Array.isArray(k.regions)?k.regions:+k.regions||null,age_band:ab,meb_skill:ms})}
// manifest'te olmayan dosyalar
for(const f of tumu)if(!gorulen.has(f))uyari.push({path:f,sorun:[IZINLI_UZANTI.has(path.extname(f).toLowerCase())?'manifest\'te yok (kullanılmadı)':'izinli olmayan dosya türü (kullanılmadı)']});
// --- Sprint 38: Studio şartnamesine aykırılar (docs/STUDIO-SARTNAME.md) — dosya alınır ama elle temizlenmesi gerekir; sessiz geçilmez ---
const aykiri=[];{const ESKI=new Set();try{for(const d of fs.readdirSync(path.join(OUT_ROOT,'assets','studio')))if(d!==SPR){const st=path.join(OUT_ROOT,'assets','studio',d,'stickers');if(fs.existsSync(st))for(const f of fs.readdirSync(st))ESKI.add(f)}}catch(e){}
  const ZOR=/\((easy|medium|hard|kolay|orta|zor)\)|\b(detailed|simple)\b|(^|\s)(detaylı|basit)(\s|$)/i;
  for(const p of ok){const k=kayitlar.find(x=>x.path===p)||{};const ad=(k.word_en||'')+' / '+(k.word_tr||''),b=path.basename(p),L=[];
    if(ZOR.test(ad))L.push('adda zorluk etiketi ('+ad+')');if(/\d/.test(ad))L.push('adda rakam / üretim numarası ('+ad+')');
    if(k.type==='sticker'&&/badge|trophy|medal|emblem|crest/i.test(b))L.push('rozet / kilometre taşı çıkartması');
    if(k.type!=='coloring'&&/_\d{2,}/.test(b))L.push('dosya adında üretim numarası');
    if(k.type==='sticker'&&ESKI.has(b))L.push('dosya adı önceki bir pakette de var (kimlik çakışması)');
    if(hedefYol[p]&&/^coloring\/[^/]+\.svg$/i.test(p))L.push('boyama sayfası tema klasöründe değil');
    if(L.length)aykiri.push({path:p,sorun:L})}
  for(const [a,n] of Object.entries(eslenen))if(!['genel'].includes(a))aykiri.push({path:'(beceri etiketi) '+a,sorun:[`listede olmayan beceri etiketi, elle eşlendi (${n} dosya)`]})}
// --- yaz ---
const zorluk={};for(const c of katalog)zorluk[c.difficulty]=(zorluk[c.difficulty]||0)+1;
const rapor=`# Studio ${SPR} içe aktarma raporu\n\nKaynak: \`${path.basename(GIRDI)}\`\n\n- Manifest kaydı: ${kayitlar.length}\n- Alınan: ${ok.length} (boyama sayfası: ${katalog.length}; ${Object.entries(zorluk).map(([k,v])=>k+' '+v).join(', ')||'-'})\n- Kurala uymayan (alınmadı): ${hatalar.length}\n- Manifest'te olmayan (alınmadı): ${uyari.length}\n- Studio şartnamesine aykırı (alındı, elle temizlenmeli): ${aykiri.length}\n\n## Kurala uymayanlar\n\n${hatalar.map(h=>`- \`${h.path}\`: ${h.sorun.join('; ')}`).join('\n')||'- yok'}\n\n## Studio şartnamesine aykırı (docs/STUDIO-SARTNAME.md)\n\n${aykiri.map(h=>`- \`${h.path}\`: ${h.sorun.join('; ')}`).join('\n')||'- yok'}\n\n## Manifest'te olmayan dosyalar\n\n${uyari.map(h=>`- \`${h.path}\`: ${h.sorun.join('; ')}`).join('\n')||'- yok'}\n`+(Object.keys(eslenen).length?`\n\n## Eşlenen beceri etiketleri\n\n${Object.entries(eslenen).map(([a,n])=>`- \`${a}\` → ${SK_ALIAS[a]?'`'+SK_ALIAS[a]+'`':'beceri alanı yok (sahne / ikon / marka)'} (${n} dosya)`).join('\n')}\n`:'')+(Object.keys(yasEsl).length?`\n## Eşlenen yaş bantları\n\n${Object.entries(yasEsl).map(([a,n])=>`- ${a} (${n} dosya)`).join('\n')}\n`:'')+(tasinan.length?`\n## Zorluk klasörüne yerleştirilen boyama sayfaları\n\n${tasinan.map(x=>`- \`${x}\``).join('\n')}\n`:'')+``;
if(!KURU){const hedef=path.join(OUT_ROOT,'assets','studio',SPR);fs.rmSync(hedef,{recursive:true,force:true});
  for(const p of ok){const d=path.join(hedef,hedefYol[p]||p);fs.mkdirSync(path.dirname(d),{recursive:true});fs.copyFileSync(path.join(kok,p),d)}
  fs.mkdirSync(path.join(OUT_ROOT,'content'),{recursive:true});
  fs.writeFileSync(path.join(OUT_ROOT,'content',`coloring-${SPR}.json`),JSON.stringify({version:1,source:path.basename(GIRDI),sprint:SPR,pages:katalog},null,1)+'\n');
  fs.writeFileSync(path.join(OUT_ROOT,'content',`assets-${SPR}.json`),JSON.stringify({version:1,source:path.basename(GIRDI),sprint:SPR,items:tumKatalog},null,1)+'\n');
  fs.writeFileSync(path.join(OUT_ROOT,'content',`import-${SPR}-rapor.md`),rapor)}
if(tmp)fs.rmSync(tmp,{recursive:true,force:true});
console.log(`import ${SPR}: ${ok.length} alındı (${katalog.length} boyama), ${hatalar.length} kurala uymayan, ${uyari.length} manifest dışı, ${aykiri.length} şartnameye aykırı${KURU?' · kuru çalıştırma':''}`);
if(hatalar.length||uyari.length)console.log((KURU?rapor:'ayrıntı: content/import-'+SPR+'-rapor.md'));
process.exit(0);
