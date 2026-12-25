// Yayın paketi: dist/ klasörüne küçültülmüş (minified) uygulama dosyaları.
// Web (Cloudflare) ve mağaza (Capacitor) sürümü aynı dist/ klasöründen çıkar.
// Çalıştırma: npm run build
import {transform} from 'esbuild';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');const OUT=path.join(ROOT,'dist');
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const JS=['app.js','dunyalar.js','studio-paketler-1b.js','studio-paketler-3.js','studio-paketler-4.js','kitler.js','meydan.js','kabuk.js','kayit.js','teraryum.js','config.js','studio-manifest.js','varlik.js','data.js','studio-boyama.js','studio-boyama-svg.js','studio-kasaba.js','studio-kasaba-2.js','temalar.js','temalar-svg.js','tema.js','tanima.js','kahraman.js','studio-kahraman.js','kesif.js','kesif-svg.js','kesif-ekran.js','giris.js','kukla.js','atolye7.js','atolye7-svg.js','atolye-sozluk.js','boya-malzeme.js','kelime-rafi.js','atolye8.js','atolye14.js','atolye15.js','atolye16.js','atolye17.js','atolye18.js','atolye21.js','atolye8-svg.js','atolye14-svg.js','atolye15-svg.js','atolye16-svg.js','kasaba-raf.js','gec.js','verilerim.js','data2.js','data3.js','data4.js','chars.js','haklar.js','tiers.js','bobo-bak.js','bobo-life.js','kelime-dongu.js','yas-uyum.js','ses-efekt.js','boya-arac.js','canlan.js','nazik.js','ozet.js','zaman.js','damga.js','sir.js','sure.js','yol.js','renk-kopru.js','agac.js','gorev.js','sozluk.js','tahmin.js','bakim.js','terzi-kuafor.js','sihirli-garaj.js','paket-acilis.js','paket-masal.js','studio-paketler.js','studio-paketler-2.js','studio-baglar.js','kitap.js','platform.js','sw.js'];
const CSS=['styles.css','styles-ilk.css'];
const COPY=['index.html','privacy.html','audio/index.json','audio/manifest.json','manifest.webmanifest','_headers','icon-192.png','icon-512.png','icon-maskable-512.png','fonts/fredoka-latin.woff2','fonts/fredoka-latin-ext.woff2','fonts/OFL.txt','shots/ss-1.png','shots/ss-2.png','shots/ss-3.png'];
const put=(rel,data)=>{const f=path.join(OUT,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,data)};
let before=0,after=0;
const BUILD=(fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/name="bds-build" content="([^"]+)"/)||[])[1]||'dev';
for(const f of JS){let src=fs.readFileSync(path.join(ROOT,f),'utf8');if(f==='sw.js')src=src.replace("const CACHE = 'bds';",`const CACHE = 'bds-${BUILD}';`); // her yayında yeni önbellek
 const r=await transform(src,{loader:'js',minifyWhitespace:true,minifySyntax:true,target:'es2020',legalComments:'none'});
  // app.js sonundaki boş test ucu ({}) küçültmede silinir; testler son } işaretine iç işlev erişimi eklediği için geri konur
  if(f==='app.js'&&!/\{\}\s*$/.test(r.code))r.code=r.code.trimEnd()+'\n{}\n';put(f,r.code);before+=src.length;after+=r.code.length}
for(const f of CSS){const src=fs.readFileSync(path.join(ROOT,f),'utf8');const r=await transform(src,{loader:'css',minify:true,target:['safari15','chrome90']});put(f,r.code);before+=src.length;after+=r.code.length}
for(const f of COPY)put(f,fs.readFileSync(path.join(ROOT,f)));
// stüdyo görselleri (tools/studio-tara.mjs çıktısı)
const SD=path.join(ROOT,'studio');let img=0;if(fs.existsSync(SD))for(const d of fs.readdirSync(SD))for(const f of fs.readdirSync(path.join(SD,d))){put(`studio/${d}/${f}`,fs.readFileSync(path.join(SD,d,f)));img++}
// ses kayıtları (varsa)
const AD=path.join(ROOT,'audio');let mp3=0;for(const f of fs.readdirSync(AD))if(f.endsWith('.mp3')||f.endsWith('.bin')){put('audio/'+f,fs.readFileSync(path.join(AD,f)));mp3++}
console.log(`dist/ hazır: kod ${Math.round(before/1024)} KB → ${Math.round(after/1024)} KB, ${mp3} ses dosyası, ${img} stüdyo görseli.`);
