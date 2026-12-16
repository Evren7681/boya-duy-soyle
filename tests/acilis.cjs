// Açılış bütçesi (sprint 1 · adım 4): CPU 4× yavaşlatılmış orta sınıf tablet benzetiminde
// ilk açılış ekranı ve geri dönen çocuk için harita, bütçe içinde görünür; JS+CSS toplamı ve uzun görevler sınırlı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const BUDGET={first:2500,back:3000,bytes:1000*1024,longTask:1500};
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  const c=await cx.newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
  await p.addInitScript(()=>{window.__lt=0;try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.duration>window.__lt)window.__lt=e.duration})).observe({type:'longtask',buffered:true})}catch(e){}});
  let bytes=0;p.on('response',async r=>{try{if(/\.(js|css)$/.test(new URL(r.url()).pathname))bytes+=(await r.body()).length}catch(e){}});
  // 1) ilk açılış
  let t=Date.now();await p.goto(U);await p.waitForSelector('#wGuest',{state:'visible'});const first=Date.now()-t;const lt1=await p.evaluate(()=>window.__lt);
  await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1500);
  // 2) geri dönen çocuk: yeniden yükle → bir çocuk ekranı (harita ya da Kim oynuyor) görünür
  bytes=0;t=Date.now();await p.reload();await p.waitForFunction(()=>{const s=document.querySelector('.scr.on');return s&&s.id&&s.id!=='welcome'&&s.getBoundingClientRect().height>100},null,{timeout:15000});const back=Date.now()-t;
  const lt2=await p.evaluate(()=>window.__lt),scr=await p.evaluate(()=>document.querySelector('.scr.on').id);
  if(first>BUDGET.first)fail(`ilk açılış ${first} ms > ${BUDGET.first} ms`);
  if(back>BUDGET.back)fail(`geri dönüş (${scr}) ${back} ms > ${BUDGET.back} ms`);
  if(bytes>BUDGET.bytes)fail(`JS+CSS ${Math.round(bytes/1024)} KB > ${BUDGET.bytes/1024} KB`);
  if(Math.max(lt1,lt2)>BUDGET.longTask)fail(`en uzun görev ${Math.round(Math.max(lt1,lt2))} ms > ${BUDGET.longTask} ms`);
  await b.close();srv.stop();
  if(errs.length){console.error('AÇILIŞ BÜTÇESİ AŞILDI:\n- '+errs.join('\n- '));process.exit(1)}
  console.log(`acilis: tamam (ilk ${first} ms, geri dönüş ${back} ms → ${scr}, JS+CSS ${Math.round(bytes/1024)} KB, en uzun görev ${Math.round(Math.max(lt1,lt2))} ms; CPU 4×)`)})().catch(e=>{console.error(e);process.exit(1)});
