// Sprint 10: ertelenen ekran modülleri ilk ekrandan sonra yüklenir ve ana ekran kartları yine gelir; sokak tabelası modül yüklenmeden de atölyeyi açar;
// "Çevrimdışı hazır" (önbellekteki dosya sayısı, Hepsini şimdi indir → hepsi önbellekte); Hafif mod (açılışta uygulanır, süs animasyonu kapanır);
// yavaş telefon tespiti yalnız öneri yazar, kendiliğinden açmaz.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const E=(p,f,a)=>p.evaluate(f,a);const U=await srv.start();const b=await chromium.launch();
  const p=await open({b,U,errs,age:6,noHide:true});
  // ertelenen modüller
  const g=await E(p,async()=>{await BDS_GEC.ready;return {L:BDS_GEC.L.length,at7:!!window.BDS_AT7,kesif:!!document.getElementById('kesif'),kukla:!!window.BDS_KUKLA,veri:!!window.BDS_VERI}});
  if(!g.at7||!g.kesif||!g.kukla||!g.veri)fail('ertelenen modüller yüklenmedi '+JSON.stringify(g));
  await E(p,()=>__t.show('hub'));await p.waitForTimeout(800);for(const id of ['hubKesif','hubAt7','hubKahraman'])if(!(await p.$('#'+id)))fail('ana ekran kartı yok: '+id);
  const inIdx=await E(p,()=>BDS_GEC.L.filter(f=>document.querySelector(`script[src="${f}"]`)&&document.querySelectorAll(`script[src="${f}"]`).length>1));if(inIdx.length)fail('modül iki kez yüklendi: '+inIdx);
  // çevrimdışı hazır
  await E(p,()=>{__t.show('settings');BDS_AYAR.ac('sg-data')});await p.waitForTimeout(1500);const t0=await p.textContent('#vrOff');if(!/\d+ \/ \d+|Çevrimdışı hazır/.test(t0))fail('çevrimdışı durumu yok: '+t0);
  if(await p.$('#vrOffGo')){await p.click('#vrOffGo');await p.waitForFunction(()=>/Çevrimdışı hazır/.test(document.getElementById('vrOff').textContent),null,{timeout:60000}).catch(()=>fail('indirme sonrası çevrimdışı hazır değil: '+document))}
  const st=await E(p,()=>BDS_VERI.offState());if(st.ok<st.n||st.n<40)fail('önbellek eksik '+st.ok+'/'+st.n);
  // hafif mod
  await p.check('#vrHafif');if(!(await E(p,()=>document.documentElement.classList.contains('hafif'))))fail('hafif mod uygulanmadı');
  await p.reload();await p.waitForTimeout(800);if(!(await E(p,()=>document.documentElement.classList.contains('hafif'))))fail('hafif mod açılışta uygulanmıyor');
  const an=await E(p,()=>{const e=document.querySelector('.scr.on *');return e?getComputedStyle(e).animationDuration:'0s'});if(an!=='0s')fail('hafif modda animasyon sürüyor: '+an);
  await E(p,()=>{localStorage.setItem('bds_hafif','0');localStorage.setItem('bds_yavas','1')});await p.reload();await p.waitForTimeout(800);if(await E(p,()=>document.documentElement.classList.contains('hafif')))fail('yavaş telefonda hafif mod kendiliğinden açıldı');
  await E(p,async()=>{await BDS_GEC.ready;__t.show('settings');BDS_AYAR.ac('sg-data')});await p.waitForTimeout(500);if(!/yavaş görünüyor/.test(await p.textContent('#vrCard')))fail('yavaş telefon önerisi yok');
  await b.close();srv.stop();if(errs.length){console.log('HATA s10-hiz:\n - '+errs.join('\n - '));process.exit(1)}console.log('s10-hiz: tamam')})().catch(e=>{console.error(e);process.exit(1)});
