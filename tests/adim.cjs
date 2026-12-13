// Adım Adım Çiz: seçici, kesik çizgili adımlar, yaşa göre sihirli iz, kendiliğinden ilerleme, canlanma ve günlüğe kayıt.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE)=>{const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail(AGE+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openMtrace,get mz(){return mz},get P(){return P}};}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click(`#wzBody [data-age="${AGE}"]`);if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ada');await p.click('#wzNext');
    for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const on=p=>p.evaluate(()=>document.querySelector('.scr.on').id);
  // yolun üzerinden (isteğe göre kaydırılmış) geçer; alt yollar arasında kalemi kaldırır
  const trace=async(p,off)=>{const segs=await p.evaluate(off=>{const el=document.getElementById('mzPath'),L=el.getTotalLength(),m=el.getScreenCTM(),n=Math.max(40,Math.round(L/2)),out=[[]];let last=null;
      for(let i=0;i<=n;i++){const q=el.getPointAtLength(L*i/n),x=m.a*q.x+m.c*q.y+m.e,y=m.b*q.x+m.d*q.y+m.f;if(last&&Math.hypot(x-last[0],y-last[1])>25)out.push([]);out[out.length-1].push([x+off,y+off]);last=[x,y]}return out},off);
    for(const s of segs){await p.mouse.move(...s[0]);await p.mouse.down();for(const q of s.slice(1))await p.mouse.move(...q);await p.mouse.up()}await p.waitForTimeout(800)};
  {const p=await start('6');
    await p.evaluate(()=>__t.show('home',{tab:1}));await p.click('#home [data-sw="mtrace"]');await p.waitForTimeout(300);
    if(await on(p)!=='mtrace')fail('Renk Tepesi\'nden Adım adım açılmadı');
    const ids=await p.$$eval('#mzBody [data-mz]',x=>x.map(b=>b.dataset.mz));if(ids.join()!=='cat,rocket,car,butterfly,house')fail('5 nesne yok: '+ids);
    await p.click('#mzBody [data-mz="cat"]');await p.waitForTimeout(300);
    if(await p.$$eval('#mzBody .mz-prog i',x=>x.length)!==5)fail('kedi 5 adım değil');
    if(!await p.$('#mzG #mzPath[stroke-dasharray]'))fail('adım kesik çizgiyle gösterilmiyor');
    const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(ov)fail('Adım adım ekranı yatay taşıyor');
    if(!(await p.evaluate(()=>__t.mz.pull<.5&&__t.mz.tol<.1)))fail('6 yaşta sihirli iz fazla güçlü');
    const g0=await p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length);
    for(let i=0;i<5;i++){const before=await p.evaluate(()=>__t.mz.i);await trace(p,0);const after=await p.evaluate(()=>__t.mz.done?99:__t.mz.i);if(after<=before)fail(`adım ${i+1} doğru çizilince ilerlemedi`)}
    if(!(await p.evaluate(()=>__t.mz.done)))fail('çizim bitmedi');
    if(!(await p.evaluate(()=>document.getElementById('mzArt').classList.contains('mz-play')&&document.getElementById('mzArt').classList.contains('mz-blink'))))fail('kedi canlanmadı');
    if(!await p.$('#mzFx .mz-lid'))fail('kedinin göz kırpma katmanı yok');
    if(await p.evaluate(()=>(__t.P.mz||{}).cat)!==1)fail('ilerleme kaydedilmedi');
    if(await p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length)!==g0+1)fail('çizim günlüğe eklenmedi');
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(400);if(await p.$$eval('#myArt .awt',x=>x.length)!==1)fail('kedi galeri duvarında yok');
    await p.click('#myArt .awt');await p.waitForTimeout(300);if(!(await p.evaluate(()=>{const a=document.getElementById('awSt');return a&&a.classList.contains('mz-play')&&a.classList.contains('mz-blink')&&!!a.querySelector('.mz-lid')})))fail('galeride kedi yeniden canlanmadı');
    await p.click('#awX');await p.evaluate(()=>__t.openMtrace('cat'));await p.waitForTimeout(200);for(let i=0;i<5;i++)await trace(p,0);
    await p.waitForTimeout(3600);await p.click('#mzReplay');if(!(await p.evaluate(()=>document.getElementById('mzArt').classList.contains('mz-play'))))fail('tekrar canlandır çalışmadı');
    await p.click('#mzMore');await p.waitForTimeout(200);if(!/✓/.test(await p.textContent('#mzBody [data-mz="cat"]')))fail('bitirilen resimde işaret yok');
    // 6 yaşta şekilden çok uzak çizgi adımı kendiliğinden geçmez
    await p.click('#mzBody [data-mz="car"]');await p.waitForTimeout(200);await trace(p,45);if(await p.evaluate(()=>__t.mz.i)!==0)fail('6 yaşta çok uzak çizgi adımı geçti');await p.click('#mzMore').catch(()=>{});
    await p.evaluate(()=>__t.show('home',{tab:1}));await p.click('#home [data-sw="mtrace"]');await p.waitForTimeout(200);
    // Devam her zaman serbest (zorlama yok)
    await p.click('#mzBody [data-mz="rocket"]');await p.waitForTimeout(200);await p.mouse.move(60,500);await p.mouse.down();await p.mouse.move(70,520);await p.mouse.up();await p.waitForTimeout(150);
    if(await p.isDisabled('#mzNext'))fail('az çizimde Devam açılmadı');await p.click('#mzNext');await p.waitForTimeout(300);if(await p.evaluate(()=>__t.mz.i)!==1)fail('Devam düğmesi ilerletmedi');
    await p.close()}
  {const p=await start('3');
    await p.evaluate(()=>__t.openMtrace('house'));await p.waitForTimeout(300);
    if(!(await p.evaluate(()=>__t.mz.pull>=.6&&__t.mz.tol>=.12)))fail('3 yaşta tolerans geniş değil');
    // titrek/kaymış çizim de kabul edilir
    for(let i=0;i<5;i++)await trace(p,9);
    if(!(await p.evaluate(()=>__t.mz.done)))fail('3 yaşta kaymış çizgilerle ev bitmedi: adım '+await p.evaluate(()=>__t.mz.i));
    if(!(await p.evaluate(()=>document.getElementById('mzArt').classList.contains('mz-light'))))fail('evin ışığı yanmadı');
    await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: Adım Adım Çiz (5 nesne, kesik çizgili adımlar, yaşa göre sihirli iz, kendiliğinden ilerleme, serbest Devam, canlanma, albüme kayıt) çalışıyor.')})();
