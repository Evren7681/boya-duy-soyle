// Sprint 13 · Açılışı hafiflet: ekran-özel paketler (studio-paketler-1b.js) açılışta yüklenmez; dosya geç gelse bile (yavaş ağ benzetimi)
// Terzi / Garaj / Masallar paketli düzenle açılır (show ve ekranı kuran işlevler dosyayı bekler); açılışta yalnız gereken paketler var.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/studio-paketler-1b.js',async r=>{await new Promise(z=>setTimeout(z,4000));r.continue()});
  const t0=Date.now();await p.goto(U,{waitUntil:'domcontentloaded'});await p.waitForSelector('#wGuest',{state:'visible'});
  if(await p.evaluate(()=>!!window.BDS_TAILOR_PACK04))fail('terzi paketi açılışta yüklendi');
  if(!(await p.evaluate(()=>!!window.BDS_HOME_HUB_PACK42&&!!window.BDS_BOBO_PACK01)))fail('açılış paketleri eksik');
  await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForSelector('#hub.on',{timeout:5000}).catch(()=>{});
  if(await p.evaluate(()=>!!window.BDS_TAILOR_PACK04)){fail('benzetim çalışmadı: paket erken geldi')}
  await p.evaluate(()=>{window.__at={};window.BDS_APP.hooks.show.push(id=>{if(!(id in window.__at))window.__at[id]=!!window.BDS_TAILOR_PACK04})});
  await p.evaluate(()=>window.BDS_APP.openTailor());await p.waitForSelector('#tailor.on',{timeout:9000}).catch(()=>fail('terzi açılmadı'));
  if(!(await p.evaluate(()=>!!window.BDS_TAILOR_PACK04)))fail('terzi paketsiz açıldı');
  if(await p.evaluate(()=>window.__at.tailor)!==true)fail('terzi ekranı paket gelmeden çizildi');
  await p.evaluate(()=>window.BDS_APP.openGarage());await p.waitForTimeout(500);if(await p.evaluate(()=>window.BDS_APP.scr)!=='garage')fail('garaj açılmadı');if(await p.evaluate(()=>window.__at.garage)!==true)fail('garaj ekranı paket gelmeden çizildi');
  await p.evaluate(()=>window.BDS_APP.show('tales'));await p.waitForTimeout(500);if(await p.locator('#pjShelf [data-pj-fam="job"]').count()<8)fail('meslek hikâyeleri rafı eksik');
  await b.close();srv.stop();
  if(errs.length){console.error('gec-paket: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('gec-paket: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
