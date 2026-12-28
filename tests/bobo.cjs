// Umi dizisi: ana sayfa bandı, bölümü boyayarak izleme, yarına tahmin, ertesi gün yeni bölüm.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const SHOT=process.argv[2]||'';
(async()=>{const U=await srv.start();const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});require('./anasayfa.cjs')(p);
  const errs=[];p.on('pageerror',e=>errs.push(e.message));const fail=m=>errs.push(m);const snap=async n=>{if(SHOT)await p.screenshot({path:`${SHOT}/${n}.png`})};
  const on=()=>p.$eval('section.scr.on',e=>e.id);
  const edit=f=>p.evaluate(f=>{const k='bds_p_'+JSON.parse(localStorage.bds_pid),P=JSON.parse(localStorage[k]);new Function('P',f)(P);localStorage[k]=JSON.stringify(P)},f);
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="4"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Can');await p.click('#wzNext');for(let k=0;k<5&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(300);
  await edit("P.paintMode='tap'");await p.evaluate(()=>history.replaceState(null,'','#home'));await p.reload();await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.waitForTimeout(250);await p.evaluate(()=>{if(document.querySelector('#journey.on'))document.dispatchEvent(new CustomEvent('bds-go',{detail:'home'}))});
  if(!await p.isVisible('#boboNew.on'))fail('ana sayfada yeni bölüm bandı yok');
  await p.$eval('#boboNew',e=>e.scrollIntoView());await snap('b1-bant');
  await p.click('#boboNew');await p.waitForTimeout(300);if(await on()!=='tale')fail('bölüm açılmadı');
  for(let s=0;s<4;s++){
    const ks=await p.$$eval('#tlMain .r',rs=>[...new Set(rs.map(r=>r.dataset.k))]);
    for(const k of ks){await (await p.$(`#tlMain .r[data-k="${k}"]`)).dispatchEvent('click');await p.waitForTimeout(30)}
    await p.waitForTimeout(200);
    if(await p.isVisible('#tlQ .opt')){const os=await p.$$('#tlQ .opt');for(const o of os){await o.click();await p.waitForTimeout(100);if(await p.isVisible('#tlNext'))break}}
    if(!await p.isVisible('#tlNext')){fail('sahne '+s+' ilerlemedi');break}
    await p.click('#tlNext');await p.waitForTimeout(250);
  }
  if(!await p.isVisible('#tlQ [data-gs]'))fail('yarına tahmin sorusu yok');else{await snap('b2-merak');await p.click('#tlQ [data-gs="0"]');await p.waitForTimeout(200)}
  await p.click('[data-bo-act="home"]');await p.waitForTimeout(400);
  if(await p.isVisible('#boboNew.on'))fail('aynı gün ikinci bölüm açıldı');
  await p.$eval('#boboNew',e=>e.scrollIntoView());await snap('b3-yarin');
  await edit("P.bobo.last-=1");await p.evaluate(()=>history.replaceState(null,'','#home'));await p.reload();await p.waitForTimeout(400);
  /* Sprint 40: yükte açılış 400 ms'yi geçebiliyor; aynı denetim, görünene kadar en çok 5 sn beklenir */await p.waitForSelector('#boboNew.on',{state:'visible',timeout:5000}).catch(()=>{});
  if(!await p.isVisible('#boboNew.on'))fail('ertesi gün yeni bölüm açılmadı');
  if(!/tahminin/.test(await p.textContent('#boboNew')))fail('dünkü tahmin gösterilmedi');
  await p.evaluate(()=>document.dispatchEvent(new CustomEvent('bds-go',{detail:'tales'})));await p.waitForTimeout(300);
  if(await on()!=='tales')fail('masallar açılmadı');else{const n=await p.$$eval('#boboStrip button',x=>x.length);if(n!==21)fail('bölüm şeridi eksik: '+n);await snap('b4-serit')}
  await b.close();srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: Umi dizisi (yeni bölüm, boyayarak izleme, tahmin, ertesi gün açılma) çalışıyor.')})();
