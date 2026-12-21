// Sprint 10 · Kod bölmeye hazırlık: app.js'in dış { … } bloğu kaldırıldığında da uygulama hatasız açılmalı
// (üst düzey adlar diğer betiklerle çakışmamalı; ör. eski "MOVES" çakışması hareketli şarkılarda "undefined" yazdırıyordu).
// Bu test, ileride app.js'i köprü yazmadan dosyalara bölme yolunu açık tutar.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const U=await srv.start();const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
  p.on('pageerror',e=>errs.push('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push('konsol: '+m.text())});
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/^([\s\S]*?'use strict';\s*)\{/,'$1').replace(/\}\s*$/,'\n');r.fulfill({response:res,body:t})});
  await p.goto(U);await p.waitForTimeout(2000);
  if(!(await p.evaluate(()=>!!window.BDS_APP)))errs.push('köprü (BDS_APP) kurulmadı');
  else{if(await p.isVisible('#wGuest')){await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m="umi"]');await p.waitForTimeout(1300)}
    for(const s of ['hub','home','tales','games','terra','album','parent','listen','garage','tailor','values','calm'])try{await p.evaluate(s=>window.BDS_APP.show(s),s);await p.waitForTimeout(350)}catch(e){errs.push(s+': '+e.message)}}
  await b.close();srv.stop();
  if(errs.length){console.error('blok-acik: '+errs.length+' sorun\n - '+errs.slice(0,8).join('\n - '));process.exit(1)}console.log('blok-acik: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
