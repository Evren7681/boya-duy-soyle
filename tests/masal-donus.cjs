// Masaldan dönüş (Sprint 2 · adım 3): boyanan eser masalın kahramanı olur; masal bitince masalda dokunulan
// bir kelimenin resmini teraryuma getirir. Teraryumda esere dokununca "…masaldan … getirdi!" duyulur ve kelime tekrar işlenir.
// Tam döngü: boya → canlan → Masala götür → dokun → bitir → teraryumda hatıra.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const p=await (await b.newContext({viewport:{width:1024,height:900},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>fail('JS: '+e.message));
  await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
  await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={openPic,finish,ptFinish,show,mlLoad,get scr(){return scr},get PT(){return PT},get P(){return P}}}')})});
  await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));
  // 1) boya → canlandı kartı → Masala götür
  await p.evaluate(()=>__t.openPic('apple'));await p.waitForTimeout(300);await p.evaluate(()=>__t.finish());await p.waitForTimeout(3600);
  await p.evaluate(()=>{document.getElementById('cele').classList.remove('on');document.querySelectorAll('#jrDlg.on,.modal.on').forEach(e=>e.classList.remove('on'));document.getElementById('done').classList.add('on')});
  await p.click('#dTale',{force:true});await p.waitForTimeout(800);if(await p.evaluate(()=>__t.scr)!=='ptale')fail('Masala götür masalı açmadı');
  // 2) masalda bir sözlük kelimesine dokun, masalı bitir
  const tapped=await p.evaluate(()=>{const b=[...document.querySelectorAll('#ptHs [data-hs]')];return b.map(x=>x.dataset.hs)});
  let got=null;for(const id of tapped){await p.click(`#ptHs [data-hs="${id}"]`,{force:true});await p.waitForTimeout(150);got=await p.evaluate(()=>(__t.PT.got||[]).slice(-1)[0]||null);if(got)break}
  await p.evaluate(()=>__t.ptFinish());await p.waitForTimeout(400);
  const rec=await p.evaluate(()=>__t.mlLoad().find(c=>c.id==='pc_apple'));
  if(!rec||!rec.gift)fail('eser masaldan hatırasız döndü');else if(got&&rec.gift.id!==got)fail(`hatıra son dokunulan kelime değil: ${rec.gift.id} ≠ ${got}`);
  if(!(await p.isVisible('#ptDone .pt-gift')))fail('masal sonunda hatıra satırı yok');
  // 3) teraryumda hatıra görünür, dokununca söylenir ve kelime yeniden işlenir
  await p.click('#ptDone .pt-gift [data-go="terra"]',{force:true});await p.waitForTimeout(700);if(await p.evaluate(()=>__t.scr)!=='terra')fail('Gör teraryumu açmadı');
  const gi=await p.$$eval('#vTerra .ter-gift',a=>a.map(g=>g.dataset.ic));if(!rec||!gi.includes(rec.gift&&rec.gift.id))fail('teraryumda hatıra resmi yok: '+gi);
  await p.evaluate(()=>{window.__said=[];const P=__t.P;if(P.heardT)Object.keys(P.heardT).forEach(k=>P.heardT[k]=1)});
  await p.$eval('#vTerra .ter-cr',e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));await p.waitForTimeout(300);
  const said=await p.evaluate(()=>window.__said.join(' | '));if(!/found a .+ in the story|masaldan .+ getirdi/i.test(said))fail('teraryumda hatıra cümlesi yok: '+said.slice(0,160));
  if(rec&&rec.gift&&!(await p.evaluate(id=>(__t.P.heardT||{})[id]>1e12,rec.gift.id)))fail('hatıra kelimesi yeniden işlenmedi');
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('MASALDAN DÖNÜŞ:\n- '+errs.join('\n- '));process.exit(1)}console.log('masal-donus: tamam (boya → canlan → masal → dokun → bitir → teraryumda hatıra → tekrar)')})().catch(e=>{console.error(e);process.exit(1)});
