// Yolculuk: bölüm haritası (adım adım duraklar, sandık), Kim oynuyor?, çizim dersi aşamaları, seçtiklerim, Günlüğüm, birlikte çiz, aile karnesi, tablet sol menü.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,jrHit,openLesson,stPaint,addDiary,famCardMake,UL};}');r.fulfill({response:res,body:t})});
  const on=()=>p.evaluate(()=>document.querySelector('.scr.on').id);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');
  for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');await p.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await p.waitForTimeout(500);
  if(await on()!=='journey')fail('açılış ekranı yolculuk değil: '+await on());
  if(await p.$$eval('#jrMap .jn',x=>x.length)!==6)fail('bölümde 6 durak yok');
  if(!await p.isVisible('#jrSay'))fail('bölüm masalı balonu çıkmadı');
  // kilitli durak açılmaz
  await p.click('#jrMap .jn-paint');await p.waitForTimeout(200);if(await on()!=='journey')fail('kilitli durak açıldı');
  // her durak doğru etkinliği açar, bitince işaretlenir ve geri dönüşte yolculuk gelir
  const want={learn:['unit','win'],paint:['color','col'],play:['fun','win'],draw:['draw','art'],song:['song','art']};
  for(const k in want){await p.click('#jrMap .jn-'+k);await p.waitForTimeout(300);if(await on()!==want[k][0])fail(`${k} durağı ${want[k][0]} açmadı: `+await on());
    await p.evaluate(q=>{__t.jrHit(q);document.querySelectorAll('#cele.on,#win.on').forEach(x=>x.classList.remove('on'));__t.show('home')},want[k][1]);await p.waitForTimeout(250);
    if(await on()!=='journey')fail(`${k} sonrası yolculuğa dönmedi`);
    if(!await p.$(`#jrMap .jn-${k}.done`))fail(`${k} durağı işaretlenmedi`)}
  const st0=await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]).stars);
  if(await p.isVisible('#jrStreak'))fail('çocuk haritasında seri rozeti görünüyor (sakin teknoloji)');
  if(await p.$$eval('#jrMap .jr-crit',x=>x.length)<1)fail('sahnede canlı yok');
  if(!await p.$('#jrMap .jn-chest .jn-flag'))fail('bugün bayrağı sandıkta değil');
  // sandık önce anahtar oyunu ister
  await p.click('#jrMap .jn-chest');await p.waitForTimeout(400);if(!await p.isVisible('#jrBox .jk-opts'))fail('anahtar oyunu açılmadı');
  for(let r=0;r<12&&!(await p.isVisible('#jrOn'));r++){const n=await p.$$eval('#jrBox [data-jk]',x=>x.length);for(let k=0;k<n;k++){const ok=await p.evaluate(k=>{const b=document.querySelectorAll('#jrBox [data-jk]')[k];if(!b)return false;b.click();return b.classList.contains('ok')},k);await p.waitForTimeout(120);if(ok){await p.waitForTimeout(900);break}}}
  if(!await p.isVisible('#jrDlg.on'))fail('sandık açılmadı');
  const st1=await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]).stars);if(st1<st0+3)fail('sandık 3 yıldız vermedi');
  await p.click('#jrOn');await p.waitForTimeout(300);if(!/Bölüm 2/.test(await p.textContent('#jrNo')))fail('sıradaki bölüme geçmedi');
  // ebeveyn paneli yolculuk kartı
  {const q=await p.evaluate(()=>{const s=JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]);return JSON.stringify(s.jr&&s.jr.q||{})});if(q==='{}')fail('anahtar oyunu puanı kaydedilmedi')}
  // sekmeden ana sayfaya bilerek gidilince yönlendirme olmaz
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'})));await p.waitForTimeout(200);if(await on()!=='home')fail('Boya sekmesi açılmadı');
  // çizim dersi: Bak → Birlikte çiz → Kendin boya, kalp
  await p.evaluate(()=>__t.openLesson('fish'));await p.waitForTimeout(300);
  if(!/now/.test(await p.getAttribute('#stStg li:nth-child(1)','class')))fail('ders Bak aşamasıyla başlamadı');
  await p.click('#stNext');await p.waitForTimeout(200);if(!/now/.test(await p.getAttribute('#stStg li:nth-child(2)','class')))fail('Birlikte çiz aşamasına geçmedi');
  await p.evaluate(()=>__t.stPaint());if(!/now/.test(await p.getAttribute('#stStg li:nth-child(3)','class')))fail('Kendin boya aşaması yok');
  await p.click('#stFav');await p.evaluate(()=>__t.show('atelier'));await p.waitForTimeout(200);if(!await p.isVisible('#atFav [data-fl="fish"]'))fail('seçtiklerim rafında çizim yok');
  // günlük
  await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=60;__t.addDiary(c.toDataURL('image/jpeg'),{p:1});__t.show('gallery')});await p.waitForTimeout(200);
  if(!await p.isVisible('.gn-task'))fail('haftanın görevi yok');if(!await p.isVisible('#nbBook .nb-pg'))fail('defter sayfası yok');
  await p.click('#galView [data-gn="lab"]');await p.waitForTimeout(200);await p.click('#gnLabs [data-gw]');await p.waitForTimeout(200);
  if(!await p.isVisible('#nbBook .nb-lab:not(.none)'))fail('etiket konmadı');if(!await p.isVisible('#nbBook .nb-ros'))fail('rozet verilmedi');
  // birlikte çiz
  await p.evaluate(()=>__t.show('atelier'));await p.click('#atMenu [data-at="duo"]');await p.waitForTimeout(300);if(!await p.isVisible('#duoBar .du-p.on'))fail('birlikte çiz sıra çubuğu yok');
  await p.evaluate(()=>__t.show('journey'));if(await p.isVisible('#duoBar'))fail('birlikte çiz kapanmadı');
  // aile karnesi
  await p.evaluate(()=>__t.famCardMake(__t.UL()[0]));await p.waitForTimeout(500);if(!await p.isVisible('#jrBox .fam-img'))fail('aile karnesi oluşmadı');
  await p.click('#fcClose');
  // kim oynuyor: ekle kartı ve ebeveyn düğmesi
  await p.evaluate(()=>__t.show('who'));if(!await p.isVisible('#whoAdd'))fail('kim oynuyor ekranında ekle yok');
  await p.click('#whoList [data-pid]');await p.waitForTimeout(200);if(!['journey','hub'].includes(await on()))fail('profil seçimi ana ekrana gitmedi');
  await ctx.close();
  // tablet yatay: sol menü ve yatay harita
  {const c2=await b.newContext({viewport:{width:1280,height:800},serviceWorkers:'block'});const q=await c2.newPage();q.on('pageerror',e=>fail('JS (tablet): '+e.message));
    await q.goto(U);await q.click('#wGuest');await q.click('#wzBody [data-age="6"]');if(await q.$('#wzBody [data-lv]'))await q.click('#wzBody [data-lv="1"]');await q.fill('#wzName','Can');await q.click('#wzNext');
    for(let k=0;k<6&&!(await q.$('#wzBody [data-m]'));k++)await q.click('#wzBody .wz-go');await q.click('#wzBody [data-m]');await q.click('#wzOk');await q.waitForTimeout(400);if(await q.isVisible('#awGo'))await q.click('#awGo');await q.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await q.waitForTimeout(500);
    if(await q.isVisible('#nav'))fail('tablette menü hâlâ görünüyor (harita ana ekran olmalı)');
    if(!await q.$('#jrMap.hor'))fail('tablette harita yatay değil');await c2.close()}
  // 3 yaş: Çiz yerine İz sür
  {const c3=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const q=await c3.newPage();q.on('pageerror',e=>fail('JS (3 yaş): '+e.message));
    await q.goto(U);await q.click('#wGuest');await q.click('#wzBody [data-age="3"]');if(await q.$('#wzBody [data-lv]'))await q.click('#wzBody [data-lv="1"]');await q.fill('#wzName','Su');await q.click('#wzNext');
    for(let k=0;k<6&&!(await q.$('#wzBody [data-m]'));k++)await q.click('#wzBody .wz-go');await q.click('#wzBody [data-m]');await q.click('#wzOk');await q.waitForTimeout(400);if(await q.isVisible('#awGo'))await q.click('#awGo');await q.evaluate(()=>{if(document.querySelector('#hub.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'journey'}))});await q.waitForTimeout(500);
    if(!await q.$('#jrMap .jn-trace')||await q.$('#jrMap .jn-draw'))fail('3 yaşta İz sür durağı yok');await c3.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: yolculuk haritası, anahtar oyunu, sandık, seri, canlı sahne, 3 yaş İz sür, Kim oynuyor, çizim dersi aşamaları, seçtiklerim, Günlüğüm, birlikte çiz, aile karnesi ve tablet sol menü çalışıyor.')})();
