// Eserin Yolculuğu (Sprint 1): Sanat Duvarı'ndaki eser döngüde nereye gittiyse küçük izi kalır:
// 🏁 pist (garaj aracı), 🌿 teraryum (canlandı), 📖 masal (masala kahraman olarak girdi). Okuma gerektirmez; ekran okuyucu için etikette yazar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,gnL,gnS,renderArtWall,artTripAdd,artTrips}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  const r=await p.evaluate(()=>{const now=Date.now();__t.gnS([{t:now,ga:1,ml:'pc_garage_1'},{t:now-1,tk:1,ml:'pc_tailor_1'},{t:now-2,cp:1,w:'apple'}].concat(__t.gnL()));
    __t.artTripAdd('pc_garage_1','tale');__t.artTripAdd('pc_garage_1','tale');__t.artTripAdd('pc_tailor_1','tale');__t.artTripAdd('yok','tale');
    const g=__t.gnL();__t.show('album');__t.renderArtWall();
    const tile=t=>{const e=document.querySelector(`[data-aw="${t}"]`);return e?{lbl:e.getAttribute('aria-label'),trip:[...e.querySelectorAll('.aw-trip b')].map(x=>x.className)}:null};
    return {jy:g.slice(0,3).map(x=>x.jy||[]),car:tile(now),cos:tile(now-1),pic:tile(now-2)}});
  if(JSON.stringify(r.jy)!==JSON.stringify([['tale'],['tale'],[]]))fail('masal izi kaydı yanlış: '+JSON.stringify(r.jy));
  if(!r.car)fail('garaj eseri duvarda yok');else{if(r.car.trip.join()!=='tr-track,tr-tale')fail('garaj eserinin izleri: '+r.car.trip);if(!/pistte yarıştı.*masala girdi/.test(r.car.lbl))fail('etikette yolculuk yok: '+r.car.lbl)}
  if(!r.cos||r.cos.trip.join()!=='tr-tale')fail('kostümün masal izi yok: '+JSON.stringify(r.cos));
  if(!r.pic||r.pic.trip.length)fail('yolculuğu olmayan eserde iz var: '+JSON.stringify(r.pic));
  await b.close();srv.stop();
  if(errs.length){console.error('ESERİN YOLCULUĞU:\n- '+errs.join('\n- '));process.exit(1)}
  console.log('eser-yolculugu: tamam (pist, masal izleri duvarda; tekrar kayıt yok; yolculuğu olmayan eser sade)')})().catch(e=>{console.error(e);process.exit(1)});
