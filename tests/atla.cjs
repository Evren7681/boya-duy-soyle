// Masalda "Boyamadan geç": varsayılan ebeveyn onayı, ayarda serbest geçiş.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const gate=async()=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(400)};
  const moved=async()=>await p.isVisible('#tlNext')||await p.isVisible('#tlQ');
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  await p.click('#boboNew');await p.waitForTimeout(400);if(await on()!=='tale')fail('bölüm açılmadı');
  if(!await p.isVisible('#tlSkip'))fail('boyamadan geç düğmesi yok');await snap('a1-dugme');
  await p.click('#tlSkip');await p.waitForTimeout(200);if(await on()!=='gate')fail('varsayılan: ebeveyn kapısı açılmadı');await snap('a2-kapi');
  await gate();if(await on()!=='tale')fail('kapıdan sonra masala dönmedi');
  if(!await moved())fail('onaydan sonra masal devam etmedi');if(await p.isVisible('#tlSkip'))fail('geçtikten sonra düğme hâlâ görünüyor');if(await p.isVisible('#tlPal'))fail('palet hâlâ açık');
  // vazgeçince masal ilerlemez
  if(await p.isVisible('#tlNext')){await p.click('#tlNext');await p.waitForTimeout(300)}
  if(await p.isVisible('#tlSkip')){await p.click('#tlSkip');await p.waitForTimeout(200);await p.click('#gBack');await p.waitForTimeout(400);if(await on()!=='tale')fail('vazgeçince masala dönmedi');if(await moved())fail('vazgeçince yine de geçti')}
  // ayar: serbest
  await p.evaluate(()=>document.querySelector('#tale [data-go="home"]')?.click());await p.waitForTimeout(300);if(await on()!=='home'){await p.goto(U);await p.waitForTimeout(400);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);}
  await p.click('#toSet');await gate();await p.click('#sSkip [data-sk="free"]');await p.waitForTimeout(100);
  if(!/devam edebilir/.test(await p.textContent('#sSkipD')))fail('ayar açıklaması değişmedi');await p.$eval('#sSkip',e=>e.scrollIntoView({block:'center'}));await snap('a3-ayar');
  await p.goto(U);await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>{if(!document.querySelector('#home.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);await p.click('#boboNew');await p.waitForTimeout(400);await p.click('#tlSkip');await p.waitForTimeout(200);
  if(await on()!=='tale')fail('serbest modda kapı açıldı');if(!await moved())fail('serbest modda geçmedi');
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: boyamadan geç (ebeveyn onayı / serbest) çalışıyor.')})();
