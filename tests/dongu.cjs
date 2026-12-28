// Kesintisiz döngü (sprint 1 · adım 3): Terzi / Garaj / Serbest Çiz "Bitti" → eser teraryumda canlanır → tek büyük "Masala götür" kartı.
// 3–4 yaşta tek seçenek (yazısız), 5–7 yaşta iki seçenek; "Masala götür" eseri kahraman yapıp masalı açar; duvardaki eser 🌿 canlı.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async age=>{const cx=await b.newContext({viewport:{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,openTailor,openGarage,mlLoad,gnL,get TK(){return TK},get GA(){return GA},get PT(){return PT},get scr(){return scr}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const card=async(p,what)=>{try{await p.waitForSelector('#jrDlg.on .lv-card',{timeout:9000})}catch(e){fail(what+': canlandı kartı çıkmadı');return []}return p.$$eval('#jrBox [data-lv]',a=>a.map(x=>x.dataset.lv))};
  // 5 yaş · Terzi
  let p=await start(5);
  await p.evaluate(()=>__t.openTailor());await p.waitForTimeout(300);
  await p.evaluate(()=>{const T=__t.TK;T.L=window.Terzi.newLook({seed:3});T.stage='dress'});await p.$eval('#tkDone',e=>{e.hidden=false;e.click()});
  let c=await card(p,'terzi');if(c.join()!=='tale,terra')fail('5 yaş terzi seçenekleri: '+c);
  const rec=await p.evaluate(()=>__t.mlLoad().find(x=>x.src==='tailor'));if(!rec)fail('kostümlü kahraman teraryuma girmedi');
  if(!(await p.evaluate(id=>__t.gnL().some(e=>e.tk&&e.ml===id),rec&&rec.id)))fail('duvardaki kostüm canlı eserle bağlı değil');
  if(!(await p.locator('#jrBox .lv-pic img').count()))fail('kartta eser görünmüyor');
  await p.click('#jrBox [data-lv="tale"]',{force:true});await p.waitForTimeout(800);
  if(await p.evaluate(()=>__t.scr)!=='ptale')fail('Masala götür masalı açmadı');
  if(!(await p.evaluate(()=>!!(__t.PT.s&&JSON.stringify(__t.PT.s).includes('pc_tailor_')))))fail('masalın kahramanı kostüm değil');
  // 5 yaş · Garaj: Bitti'de teraryuma girer, "Teraryuma bak" teraryumu açar
  await p.evaluate(()=>__t.openGarage());await p.waitForTimeout(300);
  await p.evaluate(()=>{const G=__t.GA;G.car=window.Garaj.newCar('firetruck',{seed:1});G.stage='done';});await p.$eval('#gaDone',e=>{e.hidden=false;e.click()});
  c=await card(p,'garaj');if(c.join()!=='tale,terra')fail('5 yaş garaj seçenekleri: '+c);
  if(!(await p.evaluate(()=>__t.mlLoad().some(x=>x.src==='garage'))))fail('araç teraryuma girmedi');
  await p.click('#jrBox [data-lv="terra"]',{force:true});await p.waitForTimeout(600);if(await p.evaluate(()=>__t.scr)!=='terra')fail('Teraryuma bak teraryumu açmadı');
  if(await p.evaluate(()=>__t.mlLoad().filter(x=>x.src==='garage').length)!==1)fail('araç iki kez kaydedildi');
  await p.close();
  // 3 yaş · Terzi: tek büyük seçenek, yazı yok, ≥96px
  p=await start(3);await p.evaluate(()=>__t.openTailor());await p.waitForTimeout(300);
  await p.evaluate(()=>{const T=__t.TK;T.L=window.Terzi.newLook({seed:5});T.stage='dress'});await p.$eval('#tkDone',e=>{e.hidden=false;e.click()});
  c=await card(p,'3 yaş terzi');if(c.join()!=='tale')fail('3 yaşta seçenek sayısı: '+c);
  const bx=await p.locator('#jrBox [data-lv="tale"]').boundingBox();if(!bx||bx.height<96||bx.width<96)fail('3 yaşta Masala götür küçük: '+JSON.stringify(bx));
  if(await p.isVisible('#jrBox .lv-t'))fail('3 yaşta kartta yazı görünüyor');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('DÖNGÜ HATALARI:\n- '+errs.join('\n- '));process.exit(1)}console.log('dongu: tamam')})().catch(e=>{console.error(e);process.exit(1)});
