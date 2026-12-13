// Masallar 2.0 (vitrin, raflar, kapak, Dinle modu kendiliğinden ilerler, önceki sahne) ve Değerler 2.0 (vitrin, iyilik ağacı, adımlı değer sayfası).
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
(async()=>{const U=await srv.start();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="e"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Can');await p.click('#wzNext');
  for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'tales'})));await p.waitForTimeout(400);
  if(!await p.isVisible('#taleList .thero'))fail('bugünün masalı vitrini yok');
  if((await p.$$('#taleList .tshelf')).length<3)fail('masal rafları eksik');
  // kapak
  await p.click('#taleList .tshelf .tp[data-tale]');await p.waitForTimeout(400);if(await on()!=='tale')fail('masal açılmadı');
  if(!await p.isVisible('#tlCover [data-tm="listen"]'))fail('kapak sayfası yok');if(await p.isVisible('#tlStage'))fail('kapakta sahne görünüyor');
  await p.click('#tlCover [data-tm="listen"]');await p.waitForTimeout(500);
  if(!await p.isVisible('#tlStage .tbg'))fail('sahne arka planı yok');if(await p.isVisible('#tlPal'))fail('Dinle modunda palet açık');
  const col=await p.$$eval('#tlMain .r',rs=>rs.some(r=>{const f=(r.getAttribute('fill')||'').toLowerCase();return f&&f!=='#fff'&&f!=='#ffffff'&&f!=='white'}));if(!col)fail('Dinle modunda resim renkli değil');
  // kendiliğinden ilerleme
  const moved=await p.waitForFunction(()=>document.querySelectorAll('#tlDots i.on').length>=2,null,{timeout:40000}).then(()=>true).catch(()=>false);
  if(!moved)fail('Dinle modunda masal kendiliğinden ilerlemedi');
  else{if(!await p.isVisible('#tlPrev'))fail('önceki sahne düğmesi yok');await p.click('#tlAuto');await p.click('#tlPrev');await p.waitForTimeout(300);if(await p.$$eval('#tlDots i.on',a=>a.length)!==1)fail('önceki sahneye dönmedi')}
  // Bugünün masalı → doğrudan Boyayarak oku
  await p.evaluate(()=>document.querySelector('#tale [data-go="tales"]').click());await p.waitForTimeout(300);
  await p.click('#taleList .thero [data-tm="paint"]');await p.waitForTimeout(400);if(await p.isVisible('#tlCover'))fail('vitrin düğmesi kapağı atlamadı');if(!await p.isVisible('#tlPal'))fail('Boyayarak okuda palet yok');
  // Değerler
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'values'})));await p.waitForTimeout(400);
  if(!await p.isVisible('#vWeekV .vhero'))fail('haftanın değeri vitrini yok');if(!await p.$('#vTree svg.vtree'))fail('iyilik ağacı yok');
  if(await p.evaluate(()=>/[🍃🍎😊🎈📖]/u.test(document.getElementById('values').textContent)))fail('Değerler ekranında emoji kaldı');
  await p.click('#vWeekV .vhero [data-val]');await p.waitForTimeout(400);if(await on()!=='value')fail('değer sayfası açılmadı');
  if((await p.$$('#vlBody .vstep')).length<2)fail('adımlı değer sayfası yok');
  const card=(await p.$$('#vlBody .vsc'))[0];
  for(const o of await card.$$('.opt')){await o.click();await p.waitForTimeout(150);if(await p.$('#vlBody .vsc.solved'))break}
  if(!await p.$('#vlBody .vsc.solved'))fail('doğru cevap işaretlenmedi');if(!await p.$('#vlBody .vsc.solved .fb-av svg'))fail('geri bildirimde oyun arkadaşı yok');
  await p.click('#vlDone');await p.waitForTimeout(300);if(!await p.$('#vlBody .vtask.done'))fail('evde görev tamamlanmadı');
  await p.evaluate(()=>document.querySelector('#value [data-go="values"]').click());await p.waitForTimeout(300);
  const st=await p.textContent('#vTree .vt-s');if(!/1\s*yaprak/.test(st)||!/1\s*meyve/.test(st))fail('iyilik ağacı sayıları yanlış: '+st);
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: masal vitrini, raflar, kapak, Dinle modu (kendiliğinden ilerleme, önceki sahne), Boyayarak oku, Değerler vitrini, iyilik ağacı ve adımlı değer sayfası çalışıyor.');await b.close();process.exit(0)})();
