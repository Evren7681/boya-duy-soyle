// Sprint 1 · Ekran geçişleri: 4 kat yavaş işlemcide (telefon benzetimi) dokunuştan ekran içeriğine 300 ms altı (3 denemenin en iyisi; makine yükünden etkilenmesin),
// dosya beklenirken 150 ms sonra Umi'li gösterge çıkar ve iş bitince kalkar; uygulamanın "hareketi azalt" ayarı açıkken ekran geçiş animasyonu (260 ms) yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');const open=require('./s5-ortak.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();const P=(p,f,a)=>p.evaluate(f,a);const W=(p,ms)=>p.waitForTimeout(ms);
  {const p=await open({b,U,errs,age:6,noHide:true});await P(p,()=>{pk2();pk4()});await p.waitForFunction(()=>pk2.ok&&window.BDS_PACK109,null,{timeout:20000});await W(p,500);
    const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
    const L=[['Oyunlar',"show('games')","#gmList [data-gm]"],['Masallar',"show('tales')","#tales.on .tshelf button, #tales.on #taleList button"],['Terzi',"openTailor()","#tailor.on #tkBody button"],
      ['Oyun dünyası',"openWorld('farm')","#world.on #wdBody *"],['Boyama',"openPic('cat')","#color.on #page svg"],['Ebeveyn',"show('parent')","#parent.on h3"],['Ana ekran',"show('hub')","#hub.on #hubPortals button"]];
    for(const [ad,kod,sel] of L){let en=1e9;for(let k=0;k<3;k++){await P(p,()=>show('home'));await W(p,250);
        const ms=await P(p,async([kod,sel])=>{const t0=performance.now();(0,eval)(kod);while(performance.now()-t0<5000){await new Promise(r=>requestAnimationFrame(()=>r()));const e=document.querySelector(sel);if(e&&e.getBoundingClientRect().width>4)return performance.now()-t0}return 9999},[kod,sel]);en=Math.min(en,ms)}
      if(en>=300)fail(`${ad}: ${Math.round(en)} ms (300 ms altı olmalı, 4× yavaş işlemci)`)}
    await c.send('Emulation.setCPUThrottlingRate',{rate:1});await p.close()}
  {// bekleme göstergesi: masal dosyaları gecikirse
    const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await cx.close();
    const p=await open({b,U,errs,age:6,noHide:true});
    const g=await P(p,async()=>{PK1B=null;delete window.BDS_TAILOR_PACK04;const eski=window.BDS_STORY_ENGINE;delete window.BDS_STORY_ENGINE;
      const orj=ldScript;window.__ld=0;
      // dosya yüklemeyi 800 ms geciktir
      const t0=performance.now();let gor=0,kalk=0;const pr=new Promise(r=>setTimeout(()=>{window.BDS_TAILOR_PACK04=window.BDS_TAILOR_PACK04||{};window.BDS_STORY_ENGINE=eski||{};r()},800));
      PK1B=pr;show('tales');while(performance.now()-t0<2500){await new Promise(r=>setTimeout(r,30));const w=document.getElementById('bdsWait');if(w&&w.classList.contains('on')&&!gor)gor=performance.now()-t0;if(gor&&!(w&&w.classList.contains('on'))&&!kalk)kalk=performance.now()-t0}
      return {gor:Math.round(gor),kalk:Math.round(kalk),scr:document.querySelector('.scr.on').id}});
    if(!g.gor)fail('dosya beklenirken gösterge çıkmadı');else if(g.gor<140||g.gor>400)fail('gösterge zamanı: '+g.gor+' ms (150 ms civarı olmalı)');
    if(!g.kalk)fail('gösterge iş bitince kalkmadı');if(g.scr!=='tales')fail('beklemeden sonra Masallar açılmadı: '+g.scr);
    // hareketi azalt: animasyon yok
    const an=await P(p,()=>{UI.motion='r';applyUI();show('home');show('games');const a=getComputedStyle(document.getElementById('games')).animationName;UI.motion='auto';applyUI();return a});if(an&&an!=='none')fail('hareketi azalt açıkken geçiş animasyonu var: '+an);
    const an2=await P(p,()=>{show('home');show('games');return getComputedStyle(document.getElementById('games')).animationName});if(an2!=='scrIn')fail('geçiş animasyonu yok: '+an2);
    await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('gecis: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('gecis: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
