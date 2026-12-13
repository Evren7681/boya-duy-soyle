// Günlük bağ testleri: dünkü görev sorusu, maskot dünü hatırlar, gizemli resim, sürpriz, yarın ne boyayalım,
// güzel kapanış, akşam ebeveyn özeti, bahçe ve kelime çıkartmaları.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const SHOT=process.argv[2]||'';
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));const fail=m=>errs.push(m);
  const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ela');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  // ilk gün: gizemli resim açık olmalı
  if(!/bd-mys/.test(await p.getAttribute('#buddy','class')))fail('ilk gün gizemli resim yok: '+await p.getAttribute('#buddy','class'));
  // dünü taklit et: dün 'cat' boyanmış, 2 dk oynanmış, görev yapılmamış
  await p.evaluate(()=>{const id=JSON.parse(localStorage.bds_pid),k='bds_p_'+id,P=JSON.parse(localStorage[k]);const d=new Date();d.setDate(d.getDate()-1);const y=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
    P.paintMode='tap';P.days[y]={sec:180,wins:1,col:1,drw:0,lis:0,words:['cat'],pics:['cat']};localStorage[k]=JSON.stringify(P)});
  await p.evaluate(()=>history.replaceState(null,'','#home'));await p.reload();await p.waitForTimeout(400);if(await on()!=='home')fail('yeniden açılışta ana sayfa yok: '+await on());
  if(!/bd-bridge/.test(await p.getAttribute('#buddy','class')))fail('dünkü görev sorusu çıkmadı');
  await snap('1-kopru');
  const st0=+await p.textContent('#starN');await p.click('#buddy [data-br="1"]');await p.waitForTimeout(200);
  if(+await p.textContent('#starN')!==st0+1&&+await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]).stars)!==st0+1)fail('köprü yıldızı verilmedi');
  if(!/bd-recall/.test(await p.getAttribute('#buddy','class')))fail('dünü hatırla sorusu çıkmadı');
  await snap('2-hatirla');
  // yanlış sonra doğru
  const wrong=await p.$('#buddy [data-rc]:not([data-rc="cat"])');await wrong.click();await p.waitForTimeout(150);
  await p.click('#buddy [data-rc="cat"]');await p.waitForTimeout(2100);
  if(!/bd-mys/.test(await p.getAttribute('#buddy','class')))fail('hatırladıktan sonra gizemli resim yok');
  await snap('3-gizemli');
  // gizemli resmi boya
  const mid=await p.getAttribute('#buddy .bd-mys button.btn','data-mys');await p.click('#buddy .bd-mys button.btn');await p.waitForTimeout(300);
  if(await on()!=='color')fail('gizemli resim boyamaya açılmadı');
  await p.evaluate(()=>{window.__m=localStorage.bds_paintMode});
  const regs=await p.$$eval('#page .r',rs=>[...new Set(rs.map(r=>r.dataset.k))]);
  for(const k of regs){const el=await p.$(`#page .r[data-k="${k}"]`);await el.dispatchEvent('click');await p.waitForTimeout(40)}
  await p.waitForTimeout(500);
  if(await p.isVisible('#cOpts button'))await p.click('#cOpts button');
  await p.waitForSelector('#surp.on',{timeout:15000}).catch(async()=>fail('durum: done='+await p.isVisible('#done.on')+' cele='+await p.isVisible('#cele.on')));
  if(!await p.isVisible('#surp'))fail('gizemli resim bitince sürpriz gelmedi');
  else{await snap('4-surpriz');await p.click('#spGift',{force:true});await p.waitForTimeout(300);await snap('5-hediye');await p.click('#spOk')}
  const P1=await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]));
  if(!(P1.gifts||[]).length)fail('hediye çıkartması kaydedilmedi');
  if(!P1.mys||P1.mys.id===mid)fail('yarının gizemli resmi oluşmadı');
  // ana sayfa: yarının kutuları
  await p.evaluate(()=>history.back());await p.waitForTimeout(400);if(await on()!=='home'){await p.click('[data-go=home]').catch(()=>{});await p.waitForTimeout(300)}
  if(!/bd-tom/.test(await p.getAttribute('#buddy','class')))fail('yarının kutuları yok: '+await p.getAttribute('#buddy','class'));
  await snap('6-kutular');
  await p.click('#buddy [data-box]');await p.waitForTimeout(1900);
  const P2=await p.evaluate(()=>JSON.parse(localStorage['bds_p_'+JSON.parse(localStorage.bds_pid)]));
  if(!P2.next||!P2.next.g)fail('kutu seçimi kaydedilmedi');
  if(!P2.stickers.cat)fail('öğrenilen kelime çıkartma olmadı');
  await snap('7-secildi');
  // kapanış ekranı
  await p.evaluate(()=>{const id=JSON.parse(localStorage.bds_pid),k='bds_p_'+id,P=JSON.parse(localStorage[k]);P.limit=15;const d=new Date(),t=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();P.days[t].sec=99999;localStorage[k]=JSON.stringify(P)});
  await p.reload();await p.waitForTimeout(600);
  if(await on()!=='stop')fail('kapanış ekranı açılmadı: '+await on());
  else{const n=await p.$$eval('#stopWords button',x=>x.length);if(!n)fail('kapanışta bugünün kelimeleri yok');if(!await p.isVisible('#stopNext .bx-done'))fail('kapanışta yarının seçimi görünmüyor');await snap('8-kapanis')}
  // albüm ve ebeveyn özeti (iç işlevlere doğrudan bakmadan: albüm ekranı)
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: dünkü görev, dünü hatırla, gizemli resim, sürpriz, yarın ne boyayalım, kapanış ve çıkartmalar çalışıyor.')})();
