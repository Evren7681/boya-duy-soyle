// İlk 30 saniye: "Hemen Başla" en büyük düğme, hesap bağlantıları ikincil; Hemen Başla + 4 dokunuşla (isim atlanabilir, maskota dokununca başlar) 15 saniyenin altında haritada.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail('JS: '+e.message));
  await p.goto(U);await p.waitForSelector('#welcome.on');
  const big=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#welcome button')].filter(b=>b.offsetParent);bs.sort((a,b)=>{const A=a.getBoundingClientRect(),B=b.getBoundingClientRect();return B.width*B.height-A.width*A.height});return bs[0].id});
  if(big!=='wGuest')fail('en büyük düğme Hemen Başla değil: '+big);
  if(!/Hemen Başla/.test(await p.textContent('#wGuest')))fail('Hemen Başla yazısı yok');
  for(const id of ['wReg','wLogin'])if(await p.$(`#${id}:not(.link)`))fail(id+' ikincil bağlantı değil');
  const gb=await p.locator('#wGuest').boundingBox();if(gb.y+gb.height>844)fail('Hemen Başla ilk ekranda görünmüyor');
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail('karşılama ekranı taşıyor');
  const t0=Date.now();let taps=0;const tap=async s=>{await p.click(s);taps++};
  await tap('#wGuest');await tap('#wzBody [data-g="e"]');await tap('#wzBody [data-age="4"]');await tap('#wzSkip');await tap('#wzBody [data-m]');
  await p.waitForSelector('#journey.on,#awGo',{timeout:15000}).catch(()=>fail('maskota dokununca oyuna geçilmedi'));
  const sec=(Date.now()-t0)/1000;if(sec>15)fail('ilk kurulum 15 saniyeyi aştı: '+sec);if(taps>5)fail('çok dokunuş: '+taps);
  const pr=await p.evaluate(()=>JSON.parse(localStorage.bds_profiles||'[]'));if(pr.length!==1)fail('profil oluşmadı / çift oluştu: '+pr.length);
  await p.waitForTimeout(900);if(await p.evaluate(()=>JSON.parse(localStorage.bds_profiles||'[]').length)!==1)fail('maskot dokunuşu sonrası çift profil');
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log(`Tamam: Hemen Başla birincil, hesap ikincil; Hemen Başla + 4 dokunuşla ${sec.toFixed(1)} sn'de oyunda (isim atlanabilir).`)})();
