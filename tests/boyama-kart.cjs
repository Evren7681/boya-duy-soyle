// Boyama Bitti → canlandı kartı (Sprint 2 · adım 2): boyama sayfası da Serbest Çiz / Terzi / Garaj gibi
// "Teraryumda canlandı → Masala götür" kartını gösterir (3–4 yaş tek seçenek, ≥96px); kelime ve övgü panelde kalır.
// Ayrıca yatay tablette boyama araç çubuğu yazıları kesilmez.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async(age,vp)=>{const p=await (await b.newContext({viewport:vp||{width:1024,height:900},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={openPic,finish,get scr(){return scr},get PT(){return PT}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const done=async p=>{await p.evaluate(()=>{__t.openPic('apple')});await p.waitForTimeout(300);await p.evaluate(()=>__t.finish());await p.waitForTimeout(3600);
    await p.evaluate(()=>{document.getElementById('cele').classList.remove('on');document.querySelectorAll('#jrDlg.on,.modal.on').forEach(e=>e.classList.remove('on'));document.getElementById('done').classList.add('on')})};
  let p=await start(5);await done(p);
  if(await p.isHidden('#dLive'))fail('5 yaş: boyamada canlandı kartı yok');
  const o5=await p.$$eval('#dLiveGo .lv-b',a=>a.filter(x=>!x.hidden).map(x=>x.id));if(o5.join()!=='dTale,dTerra')fail('5 yaş seçenekler: '+o5);
  if(!/apple/i.test(await p.textContent('#dWord')))fail('kelime paneli kayboldu');
  if(!(await p.$eval('#dLiveImg',e=>e.src.startsWith('data:'))))fail('kartta eser resmi yok');
  await p.click('#dTale',{force:true});await p.waitForTimeout(800);const r=await p.evaluate(()=>({s:__t.scr,h:JSON.stringify(__t.PT.s||{}).includes('pc_apple')}));if(r.s!=='ptale'||!r.h)fail('Masala götür boyanan elmayla masalı açmadı: '+JSON.stringify(r));
  // yeni resimde kart gizli başlar
  await p.evaluate(()=>__t.openPic('cat'));await p.waitForTimeout(300);if(!(await p.isHidden('#dLive')))fail('yeni resimde eski kart görünüyor');
  await p.close();
  p=await start(3);await done(p);
  const o3=await p.$$eval('#dLiveGo .lv-b',a=>a.filter(x=>!x.hidden).map(x=>x.id));if(o3.join()!=='dTale')fail('3 yaş seçenekler: '+o3);
  const bx=await p.locator('#dTale').boundingBox();if(!bx||Math.min(bx.width,bx.height)<96)fail('3 yaşta Masala götür küçük: '+JSON.stringify(bx));
  if(await p.isVisible('#dLive .lv-t'))fail('3 yaşta kartta yazı görünüyor');
  await p.close();
  for(const vp of [{width:1024,height:768},{width:1280,height:800},{width:820,height:1180},{width:390,height:844}]){p=await start(5,vp);await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(400);
    const cut=await p.$$eval('#pTools .pt b',a=>a.filter(e=>e.getBoundingClientRect().width>0||e.scrollWidth>0).filter(e=>e.scrollWidth>e.getBoundingClientRect().width+1||e.getBoundingClientRect().width<8).map(e=>e.textContent));
    if(cut.length)fail(`${vp.width}×${vp.height}: araç yazısı kesik: ${cut}`);await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('BOYAMA KARTI:\n- '+errs.join('\n- '));process.exit(1)}console.log('boyama-kart: tamam (5 yaş iki seçenek, 3 yaş tek ve büyük, masala elmayla gider, araç yazıları 4 ekranda tam)')})().catch(e=>{console.error(e);process.exit(1)});
