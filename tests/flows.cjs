// Akış testleri: ebeveyn kapısı (tuş takımı, yanlışta kilit), kapı arkasında yaş değişikliği, konuşma.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>{errs.push(m)};
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  const answer=async()=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);const n=String(W[q[0]]*W[q[2]]);for(const d of n)await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(250)};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  // 1) kilit simgesi → kapı → doğru yanıt → ebeveyn paneli
  await p.click('#toParent');if(await on()!=='gate')fail('kapı açılmadı');
  if(/\d/.test(await p.textContent('#gQ')))fail('soru rakam içeriyor');
  await answer();if(await on()!=='parent')fail('doğru yanıtta panel açılmadı: '+await on());
  // 2) yaş çubuğu → kapı → doğru yanıt → yaş değişir
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))).catch(()=>{});await p.evaluate(()=>history.back());await p.waitForTimeout(300);
  if(await on()!=='home'){await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'})));await p.waitForTimeout(300)}
  await p.click('#toSet');if(await on()!=='gate')fail('yaş ayarı kapıya gitmedi');
  await answer();await p.waitForTimeout(400);await p.click('#pAge button[data-a="7"]');await p.waitForTimeout(200);
  const sel=await p.$eval('#pAge button.sel',e=>e.dataset.a).catch(()=>null);if(sel!=='7')fail('yaş değişmedi: '+sel);
  await p.evaluate(()=>document.querySelector('#settings [data-go="home"]').click());await p.waitForTimeout(300);if(await p.isVisible('#awGo'))await p.click('#awGo');
  // 3) üç yanlış yanıt → kilit
  await p.click('#toParent');for(let i=0;i<3;i++){await p.click('#gPad button[data-n="1"]');await p.click('#gOk')}
  if(!(await p.isDisabled('#gOk')))fail('3 yanlıştan sonra kilitlenmedi');
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: ebeveyn kapısı, kapı arkasında yaş değişikliği ve kilit çalışıyor.')})();
