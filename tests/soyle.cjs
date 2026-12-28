// Söyle halkası (Sprint 3 · adım 1): teraryumda hatıralı esere dokununca "Sen de söyle" şeridi açılır.
// Mikrofon kapalı: "birlikte söyleyelim" yankısı, yine övülür ve P.saidT'ye işlenir. Mikrofon açık: sesletim denetimi yıldız verir.
// 3–4 yaşta düğme ≥96 px ve yazısız; telefonda taşma yok.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  async function run(ageV,vp,mic){const p=await (await b.newContext({viewport:vp,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail(`JS (${ageV}): `+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)};
      window.SpeechRecognition=class{start(){setTimeout(()=>{const r=[{transcript:window.__heard||'apple'}];this.onresult&&this.onresult({results:[r]});this.onend&&this.onend()},60)}stop(){}abort(){}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={openPic,finish,show,mlLoad,setMic(v){micOn=v},get pid(){return pid},get scr(){return scr},get P(){return P}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${ageV}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${ageV}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
    await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(300);await p.evaluate(()=>__t.finish());await p.waitForTimeout(3600);
    await p.evaluate(m=>{document.getElementById('cele').classList.remove('on');document.querySelectorAll('#jrDlg.on,.modal.on,#done.on').forEach(e=>e.classList.remove('on'));
      const r=__t.mlLoad().find(c=>c.id==='pc_apple');r.gift={id:'star',en:'star',tr:'yıldız',tale:'x',t:Date.now()};window.BDS_MAGIC_LOOP.savePaintedCreation(__t.pid,r);__t.setMic(m)},mic);
    await p.evaluate(()=>__t.show('terra'));await p.waitForTimeout(600);
    if(!(await p.isHidden('#terSay')))fail(`(${ageV}) söyle şeridi kendiliğinden açık`);
    await p.$eval('#vTerra .ter-cr',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(300);
    if(!(await p.isVisible('#terSay')))fail(`(${ageV}) hatıralı esere dokununca söyle şeridi açılmadı`);
    const bb=await p.$eval('#tsGo',e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height,tx:getComputedStyle(e.querySelector('.qtx')).display}});
    if(ageV<=4&&(bb.w<96||bb.h<96))fail(`(${ageV}) söyle düğmesi küçük: ${Math.round(bb.w)}×${Math.round(bb.h)}`);if(ageV<=4&&bb.tx!=='none')fail(`(${ageV}) söyle düğmesinde yazı var`);
    const ov=await p.$eval('#terSay',e=>e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().right>innerWidth+1);if(ov)fail(`(${ageV}, ${vp.width}px) söyle şeridi taşıyor`);
    await p.waitForTimeout(2700);const s1=await p.evaluate(()=>window.__said.join(' | '));if(!/Now you! Say: star/.test(s1))fail(`(${ageV}) "Sen de söyle" daveti yok: `+s1.slice(-120));
    await p.evaluate(()=>window.__heard='star');await p.click('#tsGo');await p.waitForTimeout(mic?600:2600);
    const S=await p.evaluate(()=>(__t.P.saidT||{}).star);if(!S||S.n!==1)fail(`(${ageV}, mic=${mic}) söylenen kelime işlenmedi: ${JSON.stringify(S)}`);
    if(mic&&S&&S.st!==3)fail(`(${ageV}) doğru söyleyiş 3 yıldız almadı: ${S.st}`);if(!mic&&S&&S.st!==0)fail('yankıda yıldız puanı olmamalı');
    const out=await p.$eval('#tsOut',e=>e.textContent);if(!/★/.test(out))fail(`(${ageV}) övgü yıldızı görünmedi: ${out}`);
    if(ageV===3)await p.screenshot({path:require('path').join(require('os').tmpdir(),'soyle-3.png')});
    await p.click('#tsX');if(!(await p.isHidden('#terSay')))fail('kapat çalışmadı');await p.close()}
  await run(5,{width:1024,height:900},false);await run(6,{width:1024,height:900},true);await run(3,{width:390,height:844},false);await run(4,{width:820,height:1180},true);
  await b.close();srv.stop();
  if(errs.length){console.error('SÖYLE HALKASI:\n- '+errs.join('\n- '));process.exit(1)}console.log('soyle: tamam (hatıra → sen de söyle → yankı / mikrofon yıldızı → deftere)')})().catch(e=>{console.error(e);process.exit(1)});
