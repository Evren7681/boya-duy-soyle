// Açılış bütçesi (sprint 1 · adım 4): CPU 4× yavaşlatılmış orta sınıf tablet benzetiminde
// ilk açılış ekranı ve geri dönen çocuk için harita, bütçe içinde görünür; JS+CSS toplamı ve uzun görevler sınırlı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
// Sprint 10: ölçüm düzeltildi. Eskiden yanıt gövdeleri beklenmeden toplanıyordu (aynı kod 57 KB ile 1127 KB arası gösteriyordu).
// Artık ekran görününceye kadar yüklenen her JS/CSS adresi tarayıcının kaynak listesinden (önbellek kapalı) alınır, boyutlar diskteki
// yayın dosyalarından (dist/, küçültülmüş) ve gzip ile hesaplanır: telefonun okuyup çalıştırdığı ve indirdiği gerçek miktar.
const fs=require('fs'),path=require('path'),zlib=require('zlib');
// Sınır = Sprint 10 sonu ölçümü + küçük pay (geri gitmeyi yakalar). Asıl hedef: 1000 KB küçültülmüş / 350 KB gzip (ana kod ve stil dosyası bölünmeden ulaşılamıyor; ROADMAP).
const BUDGET={first:2500,back:3000,min:2050*1024,gz:600*1024,longTask:1500};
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
  await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1500);
  // 2) geri dönen çocuk: yeniden yükle → bir çocuk ekranı (harita ya da Kim oynuyor) görünür
  await p.evaluate(()=>performance.clearResourceTimings());t=Date.now();await p.reload();await p.waitForFunction(()=>{const s=document.querySelector('.scr.on');const ok=s&&s.id&&s.id!=='welcome'&&s.getBoundingClientRect().height>100;if(ok&&!window.__vis)window.__vis=[...new Set(performance.getEntriesByType('resource').map(e=>new URL(e.name).pathname).filter(x=>/\.(js|css)$/.test(x)))];return ok},null,{timeout:15000,polling:'raf'});const back=Date.now()-t;
  const lt2=await p.evaluate(()=>window.__lt),scr=await p.evaluate(()=>document.querySelector('.scr.on').id);
  // ekranın göründüğü andaki liste (sonradan arka planda yüklenenler sayılmaz; onlar ilk ekranı geciktirmez)
  const Z=size(await p.evaluate(()=>window.__vis||[])),K=n=>Math.round(n/1024);
  if(process.env.ACILIS_LISTE)console.log(Z.per.slice(0,25).map(([f,n])=>K(n)+' KB '+f).join('\n'));
  if(first>BUDGET.first)fail(`ilk açılış ${first} ms > ${BUDGET.first} ms`);
  if(back>BUDGET.back)fail(`geri dönüş (${scr}) ${back} ms > ${BUDGET.back} ms`);
  if(Z.min>BUDGET.min)fail(`açılış JS+CSS ${K(Z.min)} KB (küçültülmüş) > ${K(BUDGET.min)} KB`);
  if(Z.gz>BUDGET.gz)fail(`açılış JS+CSS ${K(Z.gz)} KB (gzip) > ${K(BUDGET.gz)} KB`);
  if(Math.max(lt1,lt2)>BUDGET.longTask)fail(`en uzun görev ${Math.round(Math.max(lt1,lt2))} ms > ${BUDGET.longTask} ms`);
  await b.close();srv.stop();
  if(errs.length){console.error('AÇILIŞ BÜTÇESİ AŞILDI:\n- '+errs.join('\n- ')+`\n(ölçülen: ${K(Z.min)} KB küçültülmüş, ${K(Z.gz)} KB gzip, ${Z.per.length} dosya; ilk ${first} ms, geri dönüş ${back} ms)`);process.exit(1)}
  console.log(`acilis: tamam (ilk ${first} ms, geri dönüş ${back} ms → ${scr}, JS+CSS ${K(Z.min)} KB küçültülmüş / ${K(Z.gz)} KB gzip (${Z.per.length} dosya), en uzun görev ${Math.round(Math.max(lt1,lt2))} ms; CPU 4×)`)})().catch(e=>{console.error(e);process.exit(1)});
