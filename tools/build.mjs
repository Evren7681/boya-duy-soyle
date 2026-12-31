// Yayın paketi: dist/ klasörüne küçültülmüş (minified) uygulama dosyaları.
// Web (Cloudflare) ve mağaza (Capacitor) sürümü aynı dist/ klasöründen çıkar.
// Çalıştırma: npm run build
import {transform} from 'esbuild';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');const OUT=path.join(ROOT,'dist');
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const JS=['app.js','masal-ekran.js','ebeveyn-panel.js','oyun-turu.js','dunyalar.js','studio-paketler-1b.js','studio-paketler-3.js','studio-paketler-4.js','kesif-oyun.js','kitler.js','meydan.js','kabuk.js','kayit.js','teraryum.js','config.js','studio-manifest.js','varlik.js','data.js','studio-boyama.js','studio-boyama-svg.js','studio-kasaba.js','studio-kasaba-2.js','temalar.js','temalar-svg.js','tema.js','tanima.js','kahraman.js','studio-kahraman.js','kesif.js','kesif-svg.js','kesif-ekran.js','giris.js','kukla.js','atolye7.js','atolye7-svg.js','atolye-sozluk.js','boya-malzeme.js','kelime-rafi.js','atolye8.js','atolye14.js','atolye15.js','atolye16.js','atolye17.js','atolye18.js','atolye21.js','atolye22.js','atolye23.js','atolye26.js','kahraman-ortak.js','atolye27.js','atolye29.js','atolye31.js','atolye32.js','atolye33.js','atolye34.js','atolye35.js','atolye36.js','atolye37.js','atolye38.js','atolye39.js','flow3d.js','flow3d-2.js','atolye40.js','atolye41.js','atolye42.js','atolye43.js','atolye8-svg.js','atolye14-svg.js','atolye15-svg.js','atolye16-svg.js','kasaba-raf.js','gec.js','verilerim.js','data2.js','data3.js','data4.js','chars.js','haklar.js','tiers.js','bobo-bak.js','bobo-life.js','kelime-dongu.js','yas-uyum.js','ses-efekt.js','boya-arac.js','canlan.js','nazik.js','ozet.js','zaman.js','damga.js','sir.js','sure.js','yol.js','renk-kopru.js','agac.js','gorev.js','sozluk.js','tahmin.js','bakim.js','terzi-kuafor.js','sihirli-garaj.js','paket-acilis.js','paket-masal.js','studio-paketler.js','studio-paketler-2.js','studio-baglar.js','kitap.js','platform.js','sw.js'];
const CSS=['styles.css','styles-ilk.css'];
const COPY=['index.html','privacy.html','audio/index.json','audio/manifest.json','manifest.webmanifest','_headers','icon-192.png','icon-512.png','icon-maskable-512.png','fonts/fredoka-latin.woff2','fonts/fredoka-latin-ext.woff2','fonts/OFL.txt','shots/ss-1.png','shots/ss-2.png','shots/ss-3.png'];
const put=(rel,data)=>{const f=path.join(OUT,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,data)};
let before=0,after=0;
const BUILD=(fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/name="bds-build" content="([^"]+)"/)||[])[1]||'dev';
// Sprint 22 · açılışta çalışmayan app.js işlevleri (app-ilk.json, npm run js-ilk) gövdeleriyle app-2.js'e; app.js'te yönlendirici kalır.
// app-2.js ilk ekrandan sonra gec.js listesinin başında yüklenir; ondan önce çağrılan işlev dosyayı o an (eşzamanlı) yükler, hiçbir çağrı kaybolmaz.
let LZ=null;{const crypto=await import('node:crypto');const src=fs.readFileSync(path.join(ROOT,'app.js'),'utf8'),jf=path.join(ROOT,'app-ilk.json');
  const J=fs.existsSync(jf)?JSON.parse(fs.readFileSync(jf,'utf8')):null,md5=crypto.createHash('md5').update(src).digest('hex');
  if(!J)console.log('uyarı: app-ilk.json yok, app.js bölünmedi (npm run js-ilk)');else if(J.md5!==md5)console.log('uyarı: app-ilk.json eski, app.js bölünmedi (npm run js-ilk)');
  else{const L=J.lazy.slice().sort((a,b)=>b.s-a.s);let out=src,impl=[];
    L.forEach((x,i)=>{const k=L.length-1-i,body=src.slice(x.s,x.e);if(!body.endsWith('}')||!new RegExp('^(async )?function '+x.n.replace(/\$/g,'\\$')+'\\s*\\(').test(body))throw new Error('app-ilk.json aralığı tutmuyor: '+x.n);
      out=out.slice(0,x.s)+`function ${x.n}(){return __lz(${k},this,arguments)}`+out.slice(x.e);impl[k]=`__LZ[${k}]=${body};`});
    const LOAD=`var __LZ=[];function __lzS(){try{var x=new XMLHttpRequest();x.open('GET','app-2.js',false);x.send();if(x.status===200||x.status===0)(0,eval)(x.responseText)}catch(e){}}\nfunction __lz(k,t,a){if(!__LZ[k])__lzS();var f=__LZ[k];return f?f.apply(t,a):void 0}\n`;
    const us="'use strict';\n",ui=out.indexOf(us);if(ui<0)throw new Error("app.js 'use strict' bulunamadı");out=out.slice(0,ui+us.length)+LOAD+out.slice(ui+us.length);
    // Sprint 30: ek dosyalar (masal-ekran.js) aynı yolla: gövdeler app-2.js'e, anahtarlar app.js'inkilerden sonra; md5 eskiyse o dosya bölünmez
    const EKD={};let k0=L.length;for(const [d,X] of Object.entries(J.ek||{})){const es=fs.readFileSync(path.join(ROOT,d),'utf8');
      if(X.md5!==crypto.createHash('md5').update(es).digest('hex')){console.log('uyarı: app-ilk.json '+d+' için eski, bölünmedi (npm run js-ilk)');continue}
      const M=X.lazy.slice().sort((a,b)=>b.s-a.s);let eo=es;M.forEach((x,i)=>{const k=k0+M.length-1-i,body=es.slice(x.s,x.e);
        if(!body.endsWith('}')||!new RegExp('^(async )?function '+x.n.replace(/\$/g,'\\$')+'\\s*\\(').test(body))throw new Error('app-ilk.json aralığı tutmuyor: '+d+' '+x.n);
        eo=eo.slice(0,x.s)+`function ${x.n}(){return __lz(${k},this,arguments)}`+eo.slice(x.e);impl[k]=`__LZ[${k}]=${body};`});k0+=M.length;EKD[d]=eo}
    LZ={app:out,app2:"'use strict';\n"+impl.join('\n')+'\n',n:k0,ek:EKD}}}
// Sprint 23 · açılış paketlerinde açılışta hiç çalışmayan Studio blokları (kapsam ölçümü: sabah/akşam, 3/6 yaş, dönen kullanıcı) her dosyanın kendi eşine:
// paket-acilis.js → acilis-ek.js, studio-paketler.js → studio-ek.js. Bloğun window adları kendi dosyasında "bekçi" ile durur: biri erken okursa eş dosya o an
// (eşzamanlı) yüklenir; yoksa sayfa açıldıktan 2,5 sn sonra arka planda gelir. Ana dosya hiç yüklenmezse (testlerdeki "paketsiz" durum) adlar da yoktur.
// Uyku ritüeli (BDS_SCENES'e yazar), açılış sahneleri, kitap.js'in açılışta okuduğu boyama şablonları + fırça dokuları, 14 hareket (app.js açılışta CSS ekler) kalır. Yalnız dist.
const EK_BLOK={'paket-acilis.js':{ek:'acilis-ek.js',b:['paket-1-sanat-harita/theme-tokens.js','paket-1-sanat-harita/bobo-character.js','paket-1-sanat-harita/town-map-config.js','paket-2-magic-loop/terrarium-config.js','paket-4-duygu-ebeveyn/emotion-regulation-engine.js']},
  'studio-paketler.js':{ek:'studio-ek.js',b:['02-','07-','08-']}};
const EK={src:{},dosya:{}};
for(const [f,{ek,b:ks}] of Object.entries(EK_BLOK)){let s=fs.readFileSync(path.join(ROOT,f),'utf8');const H=[...s.matchAll(/^\/\/ ---- (.+?) ----$/gm)].map(m=>({n:m[1],i:m.index}));
  const cut=[];H.forEach((h,j)=>{if(ks.some(k=>h.n===k||h.n.startsWith(k)))cut.push({n:h.n,s:h.i,e:j+1<H.length?H[j+1].i:s.length})});
  if(cut.length!==ks.length)throw new Error(f+': ertelenecek blok bulunamadı ('+cut.length+'/'+ks.length+')');
  const parca=[],adlar=[];
  for(const c of cut.reverse()){const b=s.slice(c.s,c.e);const ad=[...new Set([...b.matchAll(/window\.([A-Za-z_0-9]+)\s*=(?!=)/g)].map(m=>m[1]))];
    if(ad.includes('BDS_SCENES'))throw new Error(c.n+': BDS_SCENES yazan blok ertelenemez');if(/^\}\)\(\);?\s*$/m.test(b)===false)throw new Error(c.n+': blok kapanışı tanınmadı');
    parca.unshift(b);adlar.push(...ad);s=s.slice(0,c.s)+s.slice(c.e)}
  const K=JSON.stringify(ek),bayrak='__EK_'+ek.replace(/\W/g,'_');
  const BEKCI=`;(function(){var N=${JSON.stringify(adlar)},st=0;function L(){if(st===2)return;st=2;try{var x=new XMLHttpRequest();x.open('GET',${K},false);x.send();if(x.status===200||x.status===0)(0,eval)(x.responseText)}catch(e){}}
N.forEach(function(n){if(Object.getOwnPropertyDescriptor(window,n))return;Object.defineProperty(window,n,{configurable:true,enumerable:true,get:function(){L();var d=Object.getOwnPropertyDescriptor(window,n);return d&&'value' in d?d.value:void 0},set:function(v){Object.defineProperty(window,n,{value:v,writable:true,configurable:true,enumerable:true})}})});
window.addEventListener('load',function(){setTimeout(function(){if(st)return;st=1;var s=document.createElement('script');s.src=${K};s.onload=function(){st=2};document.head.appendChild(s)},2500)})})();\n`;
  EK.src[f]=BEKCI+s;EK.dosya[ek]={kod:`if(!window.${bayrak}){window.${bayrak}=1;\n`+parca.join('\n')+"\n}\n",adlar}}
for(const f of JS){let src=fs.readFileSync(path.join(ROOT,f),'utf8');if(EK.src[f])src=EK.src[f];if(f==='app.js'&&LZ)src=LZ.app;if(LZ&&LZ.ek[f])src=LZ.ek[f];if(f==='gec.js'&&LZ)src=src.replace("const L=['","const L=['app-2.js','");if(f==='sw.js'&&LZ)src=src.replace("'app.js',","'app.js', 'app-2.js',");if(f==='sw.js')src=src.replace("'app.js',","'app.js', "+Object.keys(EK.dosya).map(x=>`'${x}'`).join(', ')+",");if(f==='sw.js')src=src.replace("const CACHE = 'bds';",`const CACHE = 'bds-${BUILD}';`); // her yayında yeni önbellek
 const r=await transform(src,{loader:'js',minifyWhitespace:true,minifySyntax:true,target:'es2020',legalComments:'none'});
  // app.js sonundaki boş test ucu ({}) küçültmede silinir; testler son } işaretine iç işlev erişimi eklediği için geri konur
  if(f==='app.js'&&!/\{\}\s*$/.test(r.code))r.code=r.code.trimEnd()+'\n{}\n';put(f,r.code);before+=src.length;after+=r.code.length}
for(const [ek,{kod,adlar}] of Object.entries(EK.dosya)){const r=await transform(kod,{loader:'js',minifyWhitespace:true,minifySyntax:true,target:'es2020',legalComments:'none'});put(ek,r.code);after+=r.code.length;console.log(`${ek}: ${adlar.length} ad (${Math.round(r.code.length/1024)} KB): ${adlar.join(', ')}`)}
if(LZ){const r=await transform(LZ.app2,{loader:'js',minifyWhitespace:true,minifySyntax:true,target:'es2020',legalComments:'none'});put('app-2.js',r.code);after+=r.code.length;console.log(`app.js bölündü: ${LZ.n} işlev app-2.js'te (${Math.round(r.code.length/1024)} KB)`)}
for(const f of CSS){const src=fs.readFileSync(path.join(ROOT,f),'utf8');const r=await transform(src,{loader:'css',minify:true,target:['safari15','chrome90']});put(f,r.code);before+=src.length;after+=r.code.length}
for(const f of COPY)put(f,fs.readFileSync(path.join(ROOT,f)));
// stüdyo görselleri (tools/studio-tara.mjs çıktısı)
// 3D paket (Google Flow): yalnız resim, video ve liste (paketin kendi .js/.html/.css dosyaları uygulamada kullanılmaz, kopyalanmaz)
const F3D='src/assets-pack/flow-3d-v1';let f3=0;{const kok=path.join(ROOT,F3D);const gez=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())gez(p);else if(/\.(webp|jpg|mp4|json)$/.test(f)){put(path.relative(ROOT,p),fs.readFileSync(p));f3++}}};if(fs.existsSync(kok))gez(kok)}
const SD=path.join(ROOT,'studio');let img=0;if(fs.existsSync(SD))for(const d of fs.readdirSync(SD))for(const f of fs.readdirSync(path.join(SD,d))){put(`studio/${d}/${f}`,fs.readFileSync(path.join(SD,d,f)));img++}
// ses kayıtları (varsa)
const AD=path.join(ROOT,'audio');let mp3=0;for(const f of fs.readdirSync(AD))if(f.endsWith('.mp3')||f.endsWith('.bin')){put('audio/'+f,fs.readFileSync(path.join(AD,f)));mp3++}
console.log(`dist/ hazır: kod ${Math.round(before/1024)} KB → ${Math.round(after/1024)} KB, ${mp3} ses dosyası, ${img} stüdyo görseli.`);
