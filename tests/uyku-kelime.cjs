// Uyku öncesi "bugünün 3 kelimesi" (Sprint 3 · adım 2): Umi uyuyunca o gün söylenen/duyulan/öğrenilen 3 kelime
// resimleriyle sakince gösterilir ve söylenir, sonra her zamanki iyi geceler. Dünkü kelime gelmez; hiç kelime yoksa adım yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  async function run(words){const p=await (await b.newContext({viewport:{width:820,height:1180},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},30)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,day,save,dk,get scr(){return scr},get P(){return P}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="4"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="4"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(w=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'));const P=__t.P,d=__t.day();P.heardT={};P.saidT={};d.words=[];
      if(w){const n=Date.now();P.heardT={moon:n-30*36e5,star:n-1000};P.saidT={apple:{n:1,t:n-500,st:0}};d.words=['cat','star']}P.limit=10;d.sec=10*60;P.ritD='';__t.save()},words);
    await p.evaluate(()=>__t.show('journey'));await p.waitForTimeout(1200);if(await p.evaluate(()=>__t.scr)!=='stop'||await p.isHidden('#stopRit')){fail('ritüel açılmadı');await p.close();return}
    for(const id of ['pajamas','blanket','dim_lamp']){await p.click(`#ritSteps [data-rit="${id}"]`,{force:true});await p.waitForTimeout(250)}
    if(words){await p.waitForTimeout(3000);await p.screenshot({path:require('path').join(require('os').tmpdir(),'uyku-k.png')})}
    const ws=await p.$$eval('#ritSteps .rit-wi',x=>x.map(e=>e.dataset.ic));
    if(words){if(ws.join()!=='apple,star,cat')fail('bugünün kelimeleri sırası yanlış: '+ws.join());
      const big=await p.$eval('#ritSteps .rit-wp',e=>e.getBoundingClientRect().width);if(big<96)fail('3–4 yaşta kelime resmi küçük: '+big);
      await p.waitForTimeout(100);const s=await p.evaluate(()=>window.__said.join(' | '));if(!/Today's words: apple, star, cat\./.test(s))fail('kelimeler söylenmedi: '+s.slice(-200));
      if(/moon/.test(s))fail('dünkü kelime geldi');if(await p.isVisible('#msDone'))fail('kelimeler bitmeden iyi geceler ekranı geldi');
      await p.waitForTimeout(9000)}
    else{if(ws.length)fail('kelime yokken kelime adımı çıktı');await p.waitForTimeout(1500)}
    if(!await p.isVisible('#msDone'))fail(`(${words?'kelimeli':'kelimesiz'}) iyi geceler ekranı gelmedi`);
    if(words){const s=await p.evaluate(()=>window.__said.join(' | '));if(s.indexOf("Today's words")>s.lastIndexOf('Good night'))fail('sıra: kelimeler iyi gecelerden sonra')}
    await p.close()}
  await run(true);await run(false);await b.close();srv.stop();
  if(errs.length){console.error('UYKU KELİMELERİ:\n- '+errs.join('\n- '));process.exit(1)}console.log('uyku-kelime: tamam (bugünün 3 kelimesi → iyi geceler; kelimesiz gün sade)')})().catch(e=>{console.error(e);process.exit(1)});
