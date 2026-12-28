// Gölge Parmak (Sprint 1): 3–4 yaşta 8 sn boşta kalınca Umi'nin işareti + yarı saydam el sıradaki adımı gösterir (yazı yok).
// Garajda aletin cevabını değil "bir daha dinle" düğmesini gösterir. 5 yaş ve üstünde el yok, işaret 12 sn'de gelir. Dokununca kaybolur.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const start=async age=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(age+' JS: '+e.message));
    await p.addInitScript(()=>{const ss=window.speechSynthesis;if(ss)ss.speak=u=>setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={openGarage,get GA(){return GA}}}')})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const pt=p=>p.evaluate(()=>{const e=document.querySelector('.idle-pt');return e?(e.id||Object.keys(e.dataset).map(k=>k+'='+e.dataset[k]).join()):null});
  // 3 yaş
  {const p=await start(3);await p.evaluate(()=>__t.openGarage());await p.mouse.click(5,5);await p.waitForTimeout(8600);
   if(!/^gav=/.test(await pt(p)||''))fail('3 yaş: araç seçiminde işaret yok: '+await pt(p));if(!(await p.$('.gp-hand')))fail('3 yaş: gölge el yok');
   const txt=await p.evaluate(()=>document.querySelector('.gp-hand').textContent.replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim());if(txt)fail('elde yazı var: '+txt);
   await p.click('[data-gav="digger"]',{force:true});await p.waitForTimeout(150);if(await p.$('.gp-hand,.idle-pt'))fail('dokununca el kaybolmadı');
   await p.waitForTimeout(8800);const t=await pt(p);if(t!=='gaAsk')fail('3 yaş: aleti seçmeden beklerken "bir daha dinle" gösterilmedi: '+t);
   const st=await p.evaluate(()=>__t.GA.st);if(await p.$(`.idle-pt[data-gak="${st}"]`))fail('işaret cevabı (doğru aleti) gösterdi');
   await p.close()}
  // 6 yaş: el yok, 8 sn'de işaret yok, 12 sn'de var
  {const p=await start(6);await p.evaluate(()=>__t.openGarage());await p.mouse.click(5,5);await p.waitForTimeout(8600);
   if(await pt(p))fail('6 yaşta 8 sn\'de işaret geldi');await p.waitForTimeout(4000);
   if(!/^gav=/.test(await pt(p)||''))fail('6 yaşta 12 sn\'de işaret yok');if(await p.$('.gp-hand'))fail('6 yaşta gölge el çıktı');await p.close()}
  await b.close();srv.stop();
  if(errs.length){console.error('GÖLGE PARMAK:\n- '+errs.join('\n- '));process.exit(1)}
  console.log('golge-parmak: tamam (3 yaş 8 sn + el, cevabı değil dinle düğmesini gösterir; 6 yaş 12 sn, el yok; dokununca kaybolur)')})().catch(e=>{console.error(e);process.exit(1)});
