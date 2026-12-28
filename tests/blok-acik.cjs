// Sprint 10–11 · Bölünmüş kod: app.js'in dış { … } bloğu yok (Sprint 11); üst düzey adlar diğer betiklerle paylaşılır ve çakışmamalı
// (ör. eski "MOVES" çakışması hareketli şarkılarda "undefined" yazdırıyordu). app.js + dunyalar.js birlikte hatasız açılmalı, 12 ekran gezilebilmeli.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const U=await srv.start();const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
  p.on('pageerror',e=>errs.push('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push('konsol: '+m.text())});
  {const src=require('fs').readFileSync(require('path').join(__dirname,'..','app.js'),'utf8').replace(/^(\s*\/\/[^\n]*\n)*/,'');if(/^'use strict';\s*\{/.test(src))errs.push('app.js yine dış blok içinde');}
  await p.goto(U);await p.waitForTimeout(2000);
  if(!(await p.evaluate(()=>!!window.BDS_APP)))errs.push('köprü (BDS_APP) kurulmadı');
  // dunyalar.js açılışta yüklenmez; Oyunlar ekranına girilince yüklenir ve dünyalar oyun listesine eklenir
  else if(await p.evaluate(()=>typeof wdRegister==='function'||!!document.querySelector('script[src*="dunyalar"]')))errs.push('dunyalar.js açılışta yüklendi');
  else{if(await p.isVisible('#wGuest')){await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m="umi"]');await p.waitForTimeout(1300)}
    for(const s of ['hub','home','tales','games','terra','album','parent','listen','garage','tailor','values','calm'])try{await p.evaluate(s=>window.BDS_APP.show(s),s);await p.waitForTimeout(350)}catch(e){errs.push(s+': '+e.message)}
    await p.evaluate(()=>window.BDS_APP.show('games'));await p.waitForFunction(()=>typeof wdRegister==='function'&&!!window.BDS_MUSIC_BAND_PACK16,null,{timeout:8000}).catch(()=>errs.push('dunyalar.js / paketler Oyunlar ekranında yüklenmedi'));
    await p.waitForTimeout(400);if(!(await p.evaluate(()=>!!GDEF.band)))errs.push('dünyalar oyun listesine eklenmedi');
    await p.evaluate(()=>window.BDS_APP.openWorld('band'));await p.waitForTimeout(600);if(!(await p.evaluate(()=>window.BDS_APP.scr==='world')))errs.push('köprüden dünya açılmadı')}
  await b.close();srv.stop();
  if(errs.length){console.error('blok-acik: '+errs.length+' sorun\n - '+errs.slice(0,8).join('\n - '));process.exit(1)}console.log('blok-acik: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
