// Fırçalar her çizim ekranında (Serbest Çiz, masallar, Adım Adım) + mobil: taşma yok, dokunma hedefi ≥44px, çizim akıcı (mobil CPU benzetimiyle olay başına süre).
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);const rep=[];
  const ctx=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:2,hasTouch:true,serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDraw,openMtrace,openDstory};}');r.fulfill({response:res,body:t})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click('#wzBody [data-age="5"]');if(await p.$('#wzBody [data-lv]'))await p.click('#wzBody [data-lv="1"]');await p.fill('#wzName','Ece');await p.click('#wzNext');
  for(let k=0;k<6&&!(await p.$('#wzBody [data-m]'));k++)await p.click('#wzBody .wz-go');await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');
  const cdp=await ctx.newCDPSession(p);
  const SCR=[['Serbest Çiz','#dwBr','#dwC',()=>p.evaluate(()=>__t.openDraw('free'))],
    ['Masal','#dsBr','#dsC',async()=>{await p.evaluate(()=>__t.openDstory('river'));await p.waitForTimeout(200);await p.click('[data-dc="0"]')}],
    ['Adım Adım','#mzBr','#mzC',()=>p.evaluate(()=>__t.openMtrace('cat'))]];
  for(const [nm,row,cv,open] of SCR){await open();await p.waitForTimeout(400);
    const ids=await p.$$eval(row+' [data-bru], '+row+' [data-br]',x=>x.map(b=>b.dataset.bru||b.dataset.br));if(ids.join()!=='pen,crayon,water,glitter')fail(nm+': 4 fırça yok: '+ids);
    const small=await p.$$eval(row+' button',x=>x.filter(b=>{const r=b.getBoundingClientRect();return r.width<44||r.height<44}).length);if(small)fail(nm+': 44px altında fırça düğmesi: '+small);
    if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail(nm+': 360px ekranda yatay taşma');
    // her fırça farklı iz bırakır + akıcılık ölçümü (4x yavaş mobil CPU)
    const sig={};
    for(const br of ids){if(nm==='Adım Adım'){await open();await p.waitForTimeout(300)}await p.click(`${row} [data-bru="${br}"], ${row} [data-br="${br}"]`);await p.waitForTimeout(80);
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
      const r=await p.evaluate(async({cv})=>{const c=document.querySelector(cv),R=c.getBoundingClientRect();const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);
        const ev=(t,i)=>new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:7,pointerType:'touch',isPrimary:true,clientX:R.left+R.width*(.15+.7*((i%60)/60)),clientY:R.top+R.height*(.5+.3*Math.sin(i/9))});
        const raf=()=>new Promise(r=>requestAnimationFrame(r));c.dispatchEvent(ev('pointerdown',0));await raf();await raf();
        // parmak hızında: her karede 4 hareket olayı; kareler arası süre ölçülür (tuval her karede çizilir)
        const fr=[];let last=performance.now(),i=1;for(let f=0;f<60;f++){for(let k=0;k<4;k++)c.dispatchEvent(ev('pointermove',i++));x.getImageData(0,0,1,1);await raf();const n=performance.now();fr.push(n-last);last=n}
        c.dispatchEvent(ev('pointerup',i));fr.sort((a,b)=>a-b);
        const d=x.getImageData(0,0,c.width,c.height).data;let n=0,semi=0,light=0;for(let k=3;k<d.length;k+=16){if(d[k]){n++;if(d[k]<200)semi++;if(d[k-3]>230&&d[k-2]>200)light++}}return {ms:fr[Math.floor(fr.length*.95)],med:fr[30],n,semi,light}},{cv});
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
      sig[br]=r;rep.push(`${nm}/${br}: kare ortanca ${r.med.toFixed(1)} ms, %95 ${r.ms.toFixed(1)} ms (4x yavaş CPU)`);
      if(!r.n)fail(`${nm}/${br}: çizim iz bırakmadı`);if(r.med>17.5)fail(`${nm}/${br}: çizim 60 FPS altında (ortanca kare ${r.med.toFixed(1)} ms, mobil CPU)`)}
    if(sig.water&&sig.pen&&!(sig.water.semi>sig.pen.semi*1.5))fail(nm+': sulu boya yumuşak kenar vermiyor');
    if(sig.glitter&&sig.pen&&!(sig.glitter.light>sig.pen.light))fail(nm+': parıltı serpintisi yok');
    if(nm==='Masal'||nm==='Adım Adım'){const sel=await p.$eval(row+' .sel',x=>x.dataset.bru);if(sel!=='glitter')fail(nm+': seçili fırça işaretlenmiyor')}}
  // mobil: yeni ekranlarda taşma ve güvenli alan
  for(const sc of ['mtrace','album','tales','journey']){await p.evaluate(s=>__t.show(s,{tab:1}),sc);await p.waitForTimeout(300);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail(sc+': 360px ekranda yatay taşma')}
  const css=require('fs').readFileSync(__dirname+'/../styles.css','utf8');if(!/safe-area-inset-bottom/.test(css)||!/safe-area-inset-top/.test(css))fail('güvenli alan (çentik) boşlukları yok');
  await b.close();await srv.stop();console.log(rep.join('\n'));
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: 4 fırça (Kalem, Pastel, Sulu boya, Sihirli parıltı) Serbest Çiz, masal ve Adım Adım ekranlarında; 360px taşma yok, dokunma hedefleri ≥44px, mobil CPU benzetiminde çizim akıcı.')})();
