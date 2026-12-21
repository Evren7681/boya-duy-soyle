// Kardeş hızlı geçiş, tıklanabilir görevler, okul öncesi yol, haftalık veli raporu, Umi 2. sezon, telaffuz düğmesi.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const gate=async()=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(400)};
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="4"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  // tek profil: kardeş şeridi yok
  if(await p.isVisible('#kidSw'))fail('tek profilde kardeş şeridi görünüyor');
  // görev düğmeleri
  // 4 yaş: görev kartı "Büyükler için" bölümünde
  await p.evaluate(()=>{const d=document.querySelector('#home details.age-fold');if(d)d.open=true});
  if((await p.$$('#quest [data-qg]')).length!==3)fail('görevler tıklanabilir değil');
  await p.click('#quest [data-qg="games"]');await p.waitForTimeout(300);if(await on()!=='games')fail('görev oyun dünyasını açmadı');
  await p.evaluate(()=>document.querySelector('#games .back,[data-back]')?.click());
  // okul öncesi yol (4 yaş)
  await p.goto(U);await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);
  const pc=await p.textContent('#pathCard');if(!/Kelime yolum/.test(pc))fail('4 yaşta kelime yolu yazmıyor: '+pc);
  await p.evaluate(()=>{const d=document.querySelector('#home details.age-fold');if(d)d.open=true});await p.click('#pathCard');await p.waitForTimeout(300);if(await on()!=='path')fail('yol açılmadı');
  const t=await p.textContent('#path');if(!/Colours|Renkler/.test(t))fail('okul öncesi üniteler yok');await snap('y1-yol');
  // haftalık rapor
  await p.goto(U);await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>{if(!document.querySelector('#home.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);
  // .75: 3–4 yaşta Boya ekranında ebeveyn düğmesi yok; ebeveyn köşesi ana ekranda
  if(await p.isVisible('#toParent'))await p.click('#toParent');else{await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'hub'})));await p.waitForTimeout(300);await p.click('#hubPar')}
  await p.waitForTimeout(200);await gate();
  if(await on()!=='parent')fail('ebeveyn paneli açılmadı');if(!await p.isVisible('#pWk'))fail('haftalık rapor kartı yok');
  else{if(SHOT)await p.locator('#pWk').screenshot({path:SHOT+'/y2-hafta.png'})}
  // ikinci profil ekle → kardeş şeridi
  await p.evaluate(()=>{const L=JSON.parse(localStorage.bds_profiles);L.push({id:'pk2',name:'Can',age:7,av:L[0].av,g:'e',m:L[0].m,lv:0});localStorage.bds_profiles=JSON.stringify(L)});
  await p.goto(U);await p.waitForTimeout(400);if(await on()==='who')await p.click('#whoList button');await p.waitForTimeout(300);if(await p.isVisible('#awGo'))await p.click('#awGo');
  if(!await p.isVisible('#kidSw'))fail('kardeş şeridi görünmüyor');else{if(SHOT)await p.locator('#kidSw').screenshot({path:SHOT+'/y3-kardes.png'});await p.click('#kidSw [data-pid="pk2"]');await p.waitForTimeout(300);
    const nm=await p.evaluate(()=>JSON.parse(localStorage.bds_pid||'""'));if(nm!=='pk2')fail('kardeşe geçmedi: '+nm)}
  // Umi 2. sezon
  const n=await p.evaluate(()=>BOBO.length);if(n<21)fail('Umi 2. sezon yok');
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: kardeş geçişi, tıklanabilir görevler, okul öncesi yol, haftalık rapor ve Umi 2. sezon çalışıyor.');await b.close();srv.stop&&srv.stop();process.exit(0)})();
