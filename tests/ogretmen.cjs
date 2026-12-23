// Öğretmen ödevi bağlantısı, hareketli şarkı ve ebeveyn hatırlatması.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},acceptDownloads:true});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n')[1]));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const gate=async()=>{const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);for(const d of String(W[q[0]]*W[q[2]]))await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(300)};
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="7"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="2"]');await p.fill('#wzName','Can');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  if(await p.isVisible('#hwCard'))fail('ödev yokken ödev kartı görünüyor');
  // öğretmen: bağlantı oluştur
  await p.click('#toParent');await gate();if(await on()!=='parent')fail('panel açılmadı');
  await p.click('#pTabs [data-pt="plan"]');await p.selectOption('#hwUnit','u3');await p.fill('#hwFrom','Ayşe Öğretmen · 2-A');await p.click('#hwMake');await p.waitForTimeout(300);
  const url=await p.getAttribute('#hwOut a','href');if(!url||!/#odev=/.test(url))fail('ödev bağlantısı oluşmadı');
  // veli bağlantıyı açar
  await p.goto(url);await p.reload();await p.waitForTimeout(600);if(await p.isVisible('#awGo'))await p.click('#awGo');
  if(!await p.isVisible('#jrHw'))fail('yolculukta ödev daveti görünmüyor');await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);
  if(/#odev/.test(p.url()))fail('adres temizlenmedi');
  if(!await p.isVisible('#hwCard'))fail('ödev kartı görünmüyor');else{if(!/Ünite 3/.test(await p.textContent('#hwCard')))fail('yanlış ünite');await p.evaluate(()=>scrollTo(0,0));await snap('t1-odev')}
  await p.click('#hwCard');await p.waitForTimeout(300);if(await on()!=='unit')fail('ödev üniteyi açmadı');
  let g=0;while(await p.isVisible('#unBody [data-un="next"]')&&g++<12){await p.click('#unBody [data-un="next"]');await p.waitForTimeout(60)}
  g=0;while(await p.isVisible('#unBody [data-pick]')&&g++<12){const os=await p.$$('#unBody [data-pick]:not([disabled])');for(const o of os){await o.click();await p.waitForTimeout(120);if(await p.$('#unBody [data-pick].ok'))break}await p.waitForTimeout(1500)}
  g=0;while(await p.isVisible('#unBody .chat')&&g++<8){const os=await p.$$('#unBody [data-ch]');for(const o of os){await o.click();await p.waitForTimeout(150);if(await p.isVisible('#unBody [data-un="said"]'))break}await p.click('#unBody [data-un="said"]');await p.waitForTimeout(1400)}
  if(!await p.isVisible('.un-done'))fail('ders bitmedi');
  await p.evaluate(()=>document.querySelector('#unit [data-go="path"]').click());await p.waitForTimeout(200);await p.evaluate(()=>document.querySelector('#path [data-go="home"]').click());await p.waitForTimeout(400);
  if(!/Ödev tamam/.test(await p.textContent('#hwCard')))fail('ödev tamam görünmüyor');await p.evaluate(()=>scrollTo(0,0));await snap('t2-tamam');
  await p.evaluate(()=>{if(!document.querySelector('#home.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});await p.waitForTimeout(200);await p.click('#hwCard');await p.waitForTimeout(200);if(await on()!=='gate')fail('bildir kapıya gitmedi');await gate();
  // ebeveyn onayından sonra haritada özet kartı açılır; "Resim olarak indir" ile öğretmene gönderilmiş sayılır
  try{await p.waitForSelector('#jrDlg.on #hwDl',{timeout:4000})}catch(e){fail('onaydan sonra ödev özet kartı açılmadı')}
  if(await p.$('#jrDlg.on #hwDl')){const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),p.click('#hwDl')]);if(!dl)fail('ödev özet kartı indirilmedi');await p.waitForTimeout(400)}
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'})));await p.waitForTimeout(300);
  if(await p.isVisible('#hwCard'))fail('bildirdikten sonra kart hâlâ görünüyor');
  // hareketli şarkı
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'listen'})));await p.waitForTimeout(300);
  if((await p.$$('#actMenu button')).length!==12)fail('hareketli şarkılar eksik');
  await p.click('#actMenu button');await p.waitForTimeout(200);await p.click('#sgPlay');await p.waitForTimeout(1200);
  if(!await p.$('#actM[class*="mv-"] svg.kid'))fail('çocuk figürü hareket etmiyor');await snap('t3-sarki');
  await p.click('#sgPlay');
  // hatırlatma
  await p.goto(U);await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.click('#toSet');await gate();await p.click('#sRem [data-rm="18:30"]');await p.waitForTimeout(100);
  if(!await p.isVisible('#sIcs'))fail('takvime ekle yok');else{const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#sIcs')]);const t=require('fs').readFileSync(await dl.path(),'utf8');if(!/RRULE:FREQ=DAILY/.test(t)||!/T183000/.test(t))fail('takvim dosyası hatalı')}
  await p.$eval('#sRem',e=>e.scrollIntoView());await snap('t4-hatirlatma');
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: öğretmen ödevi bağlantısı, hareketli şarkılar ve ebeveyn hatırlatması çalışıyor.')})();
