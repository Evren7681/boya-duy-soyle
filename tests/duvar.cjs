// Benim Sanat Duvarım: Albümüm iki sekme; Serbest Çiz eseri kendiliğinden duvarda; dokununca büyür, parlar, İngilizce renk adı söylenir; ebeveyn kapısıyla silme.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
const W={sıfır:0,bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9};
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async AGE=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,openDraw,saveDrawing,dw,get P(){return P}}}');r.fulfill({response:res,body:t})});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){const sp=ss.speak.bind(ss);ss.speak=u=>{window.__said.push(u.text);try{sp(u)}catch(e){}}}});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${AGE}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${AGE}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const gl=p=>p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)]||'[]').length);
  {const p=await start('5');
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(200);
    if(await p.$$eval('#albTop [data-at]',x=>x.length)!==2)fail('Albümüm iki sekmeli değil');
    if(!await p.isVisible('#myArt .aw-empty'))fail('çizim yokken Sanat Duvarım boş-duvar yönlendirmesiyle açılmadı');if(!/0 \/ 100/.test(await p.textContent('#aCnt')))fail('Sanat Duvarım sayacı N / 100 değil');
    // serbest çizim (mavi)
    await p.evaluate(()=>__t.openDraw('free'));await p.waitForTimeout(300);await p.evaluate(()=>{__t.dw.color='#1e88e5'});
    const bx=await p.locator('#dwC').boundingBox();for(let r=0;r<6;r++){await p.mouse.move(bx.x+40,bx.y+60+r*30);await p.mouse.down();for(let k=0;k<=20;k++)await p.mouse.move(bx.x+40+k*(bx.width-80)/20,bx.y+60+r*30+Math.sin(k)*6);await p.mouse.up()}
    const g0=await gl(p);await p.evaluate(()=>__t.saveDrawing(true));if(await gl(p)!==g0+1)fail('serbest çizim kaydedilmedi');
    const e=await p.evaluate(()=>JSON.parse(localStorage['bds_g_'+JSON.parse(localStorage.bds_pid)])[0]);if(!e.fd)fail('serbest çizim duvar için işaretlenmedi');if(!(e.col||[]).includes('blue'))fail('baskın renk mavi bulunmadı: '+JSON.stringify(e.col));
    await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(300);
    if(!await p.isVisible('#myArt'))fail('eser varken Sanat Duvarı açılmadı');if(await p.isVisible('#alb'))fail('Sanat Duvarında çıkartmalar da görünüyor');
    if(await p.$$eval('#myArt .aw-grid .awt',x=>x.length)!==1)fail('serbest çizim duvarda yok');
    await p.evaluate(()=>window.__said=[]);await p.click('#myArt .awt');await p.waitForTimeout(400);
    if(!(await p.evaluate(()=>document.getElementById('awPop')&&document.getElementById('awPop').classList.contains('on'))))fail('dokununca resim büyüyüp parlamadı');
    if(!(await p.evaluate(()=>window.__said.some(s=>/Blue!/.test(s)))))fail('İngilizce renk adı söylenmedi: '+await p.evaluate(()=>window.__said));
    await p.click('#awX');
    // sekme geçişi
    await p.click('#albTop [data-at="st"]');await p.waitForTimeout(200);if(!await p.isVisible('#alb')||await p.isVisible('#myArt'))fail('Çıkartmalarım sekmesi açılmadı');
    if(await p.isVisible('#awEdit'))fail('düzenle düğmesi çıkartmalarda görünüyor');
    await p.click('#albTop [data-at="art"]');await p.waitForTimeout(200);
    // ebeveyn düzenler
    await p.click('#awEdit');await p.waitForTimeout(200);if(await p.evaluate(()=>document.querySelector('.scr.on').id)!=='gate')fail('düzenle ebeveyn kapısına gitmedi');
    const q=(await p.textContent('#gQ')).toLowerCase().split(/\s+/);const n=String(W[q[0]]*W[q[2]]);for(const d of n)await p.click(`#gPad button[data-n="${d}"]`);await p.click('#gOk');await p.waitForTimeout(400);
    if(!await p.isVisible('#myArt .aw-del'))fail('düzenleme modunda sil işareti yok');
    await p.click('#myArt .awt');await p.waitForTimeout(200);if(await gl(p)!==g0)fail('çizim silinmedi');if(!await p.isVisible('#myArt .aw-empty'))fail('silince boş duvar yönlendirmesi yok');
    await p.close()}
  {const p=await start('3');await p.evaluate(()=>__t.show('album',{tab:1}));await p.waitForTimeout(200);
    if(await p.evaluate(()=>[...document.querySelectorAll('#albTop span')].some(s=>s.offsetParent)))fail('3 yaşta sekme yazıları görünüyor');
    await p.evaluate(()=>window.__said=[]);await p.click('#albTop [data-at="art"]');if(!(await p.evaluate(()=>window.__said.some(s=>/My drawings|Çizimlerim/i.test(s)))))fail('3 yaşta sekme adı söylenmedi');await p.close()}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: Albümüm iki sekme, Serbest Çiz eseri duvarda, dokununca büyür/parlar ve İngilizce renk söylenir, ebeveyn kapısıyla silinir, 3 yaşta yazısız sekmeler.')})();
