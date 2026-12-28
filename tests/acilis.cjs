// Açılış bütçesi (sprint 1 · adım 4): CPU 4× yavaşlatılmış orta sınıf tablet benzetiminde
// ilk açılış ekranı ve geri dönen çocuk için harita, bütçe içinde görünür; JS+CSS toplamı ve uzun görevler sınırlı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
// Sprint 10: ölçüm düzeltildi. Eskiden yanıt gövdeleri beklenmeden toplanıyordu (aynı kod 57 KB ile 1127 KB arası gösteriyordu).
// Artık ekran görününceye kadar yüklenen her JS/CSS adresi tarayıcının kaynak listesinden (önbellek kapalı) alınır, boyutlar diskteki
// yayın dosyalarından (dist/, küçültülmüş) ve gzip ile hesaplanır: telefonun okuyup çalıştırdığı ve indirdiği gerçek miktar.
const fs=require('fs'),path=require('path'),zlib=require('zlib');
// Sınır = Sprint 11 sonu ölçümü (1735 KB / 538 KB) + küçük pay (geri gitmeyi yakalar). Asıl hedef: 1000 KB küçültülmüş / 350 KB gzip (ana kod ve stil dosyası bölünmeden ulaşılamıyor; ROADMAP).
// Sprint 11: styles-ilk.css styles.css'ten üretilir; güncel değilse açılış testi düşer (npm run css-ilk)
try{require('child_process').execFileSync(process.execPath,[path.join(__dirname,'..','tools','css-ilk.mjs'),'--denetle'],{stdio:'pipe'})}catch(e){console.error(String(e.stderr||e.message).trim());process.exit(1)}
// Sprint 22: app-ilk.json app.js'in güncel ölçümü olmalı (eskiyse yayın paketi app.js'i bölmez, açılış büyür): npm run js-ilk
{const fs0=require('fs'),src=fs0.readFileSync(path.join(__dirname,'..','app.js'),'utf8'),md5=require('crypto').createHash('md5').update(src).digest('hex');let J=null;try{J=JSON.parse(fs0.readFileSync(path.join(__dirname,'..','app-ilk.json'),'utf8'))}catch(e){}
  if(!J||J.md5!==md5){console.error('app-ilk.json güncel değil: npm run js-ilk');process.exit(1)}}
// Sprint 11 · bekçi: açılışta yüklenen betikler bu listedir. Yeni ekran modülü buraya değil gec.js'teki listeye (BDS_GEC.L) eklenir;
// açılışta gerçekten gerekiyorsa (açılışta kayıt yapıyorsa) buraya bilerek eklenir.
const ACILIS_BETIK=["config.js", "studio-manifest.js", "varlik.js", "platform.js", "data.js", "data2.js", "data3.js", "data4.js", "studio-boyama.js", "chars.js", "haklar.js", "tiers.js", "bobo-bak.js", "bobo-life.js", "kelime-dongu.js", "yas-uyum.js", "ses-efekt.js", "boya-arac.js", "canlan.js", "nazik.js", "ozet.js", "zaman.js", "damga.js", "sir.js", "sure.js", "yol.js", "renk-kopru.js", "agac.js", "gorev.js", "sozluk.js", "tahmin.js", "bakim.js", "teraryum.js", "terzi-kuafor.js", "sihirli-garaj.js", "paket-acilis.js", "studio-paketler.js", "studio-baglar.js", "kitap.js", "app.js", "masal-ekran.js", "ebeveyn-panel.js", "oyun-turu.js", "studio-kasaba.js", "kabuk.js", "giris.js", "kasaba-raf.js", "gec.js"];
const BUDGET={first:2500,back:3000,min:1800*1024,gz:560*1024,longTask:1500};
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  const c=await cx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
  await p.addInitScript(()=>{window.__lt=0;try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.duration>window.__lt)window.__lt=e.duration})).observe({type:'longtask',buffered:true})}catch(e){}});
  await c.send('Network.setCacheDisabled',{cacheDisabled:true});
  const loaded=()=>p.evaluate(()=>[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname).filter(x=>/\.(js|css)$/.test(x)))]);
  const ROOT=path.join(__dirname,'..'),DIST=path.join(ROOT,'dist');
  const size=list=>{let src=0,min=0,gz=0;const per=[];for(const u of list){const f=u.replace(/^\//,'');const a=path.join(ROOT,f),d=path.join(DIST,f);if(!fs.existsSync(a))continue;const s0=fs.statSync(a).size;src+=s0;
      const buf=fs.existsSync(d)?fs.readFileSync(d):fs.readFileSync(a);min+=buf.length;const g=zlib.gzipSync(buf).length;gz+=g;per.push([f,buf.length])}return {src,min,gz,per:per.sort((x,y)=>y[1]-x[1])}};
  // 1) ilk açılış
  let t=Date.now();await p.goto(U);await p.waitForSelector('#wGuest',{state:'visible'});const first=Date.now()-t;const lt1=await p.evaluate(()=>window.__lt);
  await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1500);
  // 2) geri dönen çocuk: yeniden yükle → bir çocuk ekranı (harita ya da Kim oynuyor) görünür
  // ilk çocuk ekranının göründüğü kare: sayfanın içinde, en baştan izlenir (reload() 'load' olayını bekler; o arada arka plan yüklemeleri de başlamış olur)
  await p.addInitScript(()=>{const t=()=>{const s=document.querySelector('.scr.on');if(s&&s.id&&s.id!=='welcome'&&s.getBoundingClientRect().height>100){if(!window.__vis)window.__vis=[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname).filter(x=>/\.(js|css)$/.test(x)))];return}requestAnimationFrame(t)};requestAnimationFrame(t)});
  await p.evaluate(()=>performance.clearResourceTimings());t=Date.now();await p.reload();await p.waitForFunction(()=>{const s=document.querySelector('.scr.on');const ok=s&&s.id&&s.id!=='welcome'&&s.getBoundingClientRect().height>100;if(ok&&!window.__vis)window.__vis=[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname).filter(x=>/\.(js|css)$/.test(x)))];return ok},null,{timeout:15000,polling:'raf'});const back=Date.now()-t;
  const lt2=await p.evaluate(()=>window.__lt),scr=await p.evaluate(()=>document.querySelector('.scr.on').id);
  // ekranın göründüğü andaki liste (sonradan arka planda yüklenenler sayılmaz; onlar ilk ekranı geciktirmez)
  const Z=size(await p.evaluate(()=>window.__vis||[])),K=n=>Math.round(n/1024);
  {const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),now=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);const yeni=now.filter(f=>!ACILIS_BETIK.includes(f));
    if(yeni.length)fail('açılışa yeni betik eklendi: '+yeni.join(', ')+' (gec.js listesine ekle ya da gerekiyorsa tests/acilis.cjs ACILIS_BETIK listesine bilerek ekle)')}
  if(process.env.ACILIS_LISTE)console.log(Z.per.slice(0,25).map(([f,n])=>K(n)+' KB '+f).join('\n'));
  if(first>BUDGET.first)fail(`ilk açılış ${first} ms > ${BUDGET.first} ms`);
  if(back>BUDGET.back)fail(`geri dönüş (${scr}) ${back} ms > ${BUDGET.back} ms`);
  if(Z.min>BUDGET.min)fail(`açılış JS+CSS ${K(Z.min)} KB (küçültülmüş) > ${K(BUDGET.min)} KB`);
  if(Z.gz>BUDGET.gz)fail(`açılış JS+CSS ${K(Z.gz)} KB (gzip) > ${K(BUDGET.gz)} KB`);
  if(Math.max(lt1,lt2)>BUDGET.longTask)fail(`en uzun görev ${Math.round(Math.max(lt1,lt2))} ms > ${BUDGET.longTask} ms`);
  await b.close();srv.stop();
  if(errs.length){console.error('AÇILIŞ BÜTÇESİ AŞILDI:\n- '+errs.join('\n- ')+`\n(ölçülen: ${K(Z.min)} KB küçültülmüş, ${K(Z.gz)} KB gzip, ${Z.per.length} dosya; ilk ${first} ms, geri dönüş ${back} ms)`);process.exit(1)}
  console.log(`acilis: tamam (ilk ${first} ms, geri dönüş ${back} ms → ${scr}, JS+CSS ${K(Z.min)} KB küçültülmüş / ${K(Z.gz)} KB gzip (${Z.per.length} dosya), en uzun görev ${Math.round(Math.max(lt1,lt2))} ms; CPU 4×)`)})().catch(e=>{console.error(e);process.exit(1)});
