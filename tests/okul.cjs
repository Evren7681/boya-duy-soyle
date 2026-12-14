// Okul yolu: sihirbazda seviye, MEB üniteleri, ders (tanış → dinle ve bul → konuş), aralıklı tekrar, masalda sesli okuma.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n')[1]));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const P=()=>p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]));
  const edit=f=>p.evaluate(f=>{const k='bds_p_'+JSON.parse(localStorage.bds_pid),P=JSON.parse(localStorage[k]);new Function('P',f)(P);localStorage[k]=JSON.stringify(P)},f);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="6"]');
  if(await p.isVisible('#wzBody [data-lv]'))fail('önce oyna: seviye sorusu ilk kurulumda sorulmamalı');
  await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  const pr=await p.evaluate(()=>JSON.parse(localStorage.bds_profiles)[0]);if(pr.lv!==0)fail('seviye kaydedilmedi: '+pr.lv);
  await p.click('#ageShelf [data-as="path"]');await p.waitForTimeout(300);if(await on()!=='path')fail('okul yolu açılmadı');
  if(await p.$$eval('#ptList .unit',x=>x.length)!==10)fail('10 ünite yok');
  if(!await p.$('#ptList [data-unit="p2"].lk'))fail('seviye 0 iken 2. ünite açık');
  await snap('o1-yol');
  const lesson=async(tag)=>{await p.click('#ptList [data-unit="p2"]').catch(()=>{});
    // tanış
    let g=0;while(await p.isVisible('#unBody [data-un="next"]')&&g++<12){if(tag&&g===1)await snap('o2-tanis');await p.click('#unBody [data-un="next"]');await p.waitForTimeout(80)}
    // dinle ve bul
    g=0;while(await p.isVisible('#unBody [data-pick]')&&g++<12){if(tag&&g===1)await snap('o3-bul');const os=await p.$$('#unBody [data-pick]:not([disabled])');for(const o of os){await o.click();await p.waitForTimeout(120);if(await p.$('#unBody [data-pick].ok'))break}await p.waitForTimeout(1500)}
    // konuş
    g=0;while(await p.isVisible('#unBody .chat')&&g++<8){if(tag&&g===1)await snap('o4-sohbet');const os=await p.$$('#unBody [data-ch]');for(const o of os){await o.click();await p.waitForTimeout(150);if(await p.isVisible('#unBody [data-un="said"]'))break}
      if(tag&&g===1)await snap('o5-soyle');await p.click('#unBody [data-un="said"]');await p.waitForTimeout(1400)}
    if(!await p.isVisible('.un-done'))fail('ders bitiş ekranı yok');};
  await p.click('#ptList [data-unit="p1"]');await p.waitForTimeout(300);if(await on()!=='unit')fail('ünite açılmadı');
  await lesson(true);await snap('o6-bitti');
  let x=await P();if(Object.keys(x.srs||{}).length<6)fail('kelimeler tekrar listesine girmedi');
  if(await p.isVisible('#unBody [data-un="again"]')){await p.click('#unBody [data-un="again"]');await p.waitForTimeout(300);await lesson(false)}
  x=await P();if(!x.units||!x.units.p1)fail('ünite 1 tamamlanmadı');
  await p.click('#unBody [data-un="path"]');await p.waitForTimeout(300);if(await p.$('#ptList [data-unit="p2"].lk'))fail('ünite 2 açılmadı');
  // tekrar zamanı
  await edit("Object.values(P.srs).forEach(s=>s.d=0)");await p.evaluate(()=>history.replaceState(null,'','#home'));await p.reload();await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  if(!/tekrar/i.test(await p.textContent('#ageShelf [data-as="path"]')))fail('ana sayfada tekrar sayısı yok');
  await p.click('#ageShelf [data-as="path"]');await p.waitForTimeout(300);if(!await p.isVisible('#ptRevB'))fail('tekrar düğmesi yok');else{await p.click('#ptRevB');await p.waitForTimeout(300);if(!await p.isVisible('#unBody [data-pick]'))fail('tekrar dersi açılmadı')}
  // ünite 2 (sohbet: merhaba, adın ne)
  await p.evaluate(()=>document.querySelector('#unit [data-go="path"]').click());await p.waitForTimeout(300);
  await p.click('#ptList [data-unit="p2"]');await p.waitForTimeout(300);
  let g=0;while(await p.isVisible('#unBody [data-un="next"]')&&g++<12){await p.click('#unBody [data-un="next"]');await p.waitForTimeout(60)}
  g=0;while(await p.isVisible('#unBody [data-pick]')&&g++<12){const os=await p.$$('#unBody [data-pick]:not([disabled])');for(const o of os){await o.click();await p.waitForTimeout(120);if(await p.$('#unBody [data-pick].ok'))break}await p.waitForTimeout(1500)}
  if(!/name/.test(await p.textContent('#unBody').catch(()=>''))&&!/Hello/.test(await p.textContent('#unBody')))fail('merhaba sohbeti yok');
  // masalda sesli okuma
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'tales'})));await p.waitForTimeout(300);
  await p.click('#taleList .tp[data-tale]');await p.waitForTimeout(400);if(!await p.isVisible('#tlCover [data-tm]'))fail('masal kapağı yok');await p.click('#tlCover [data-tm="paint"]');await p.waitForTimeout(300);
  if(!(await p.$$('#tlNarr .kw')).length)fail('masalda kelime kelime okuma yok');if(!await p.isVisible('#tlYou'))fail('Sen oku düğmesi yok');
  await snap('o7-masal');
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: seviye sorusu, okul yolu, ders, sohbet, aralıklı tekrar ve masalda sesli okuma çalışıyor.')})();
