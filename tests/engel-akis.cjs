// Öğrenme-kilitli engel (etkileşimli masal + Oyun Meydanı "Yolu aç") ve Bitti ✓ sonrası "Sıradaki Macera".
// 3–4 yaş: aynı araç, farklı renkler (2 seçenek, yalnız renk); 5–7 yaş: renk + nesne birlikte (3 seçenek).
// Yanlış seçim söner ve doğru seçenek yumuşakça işaret edilir; engel çözülmeden "İleri" kapalı kalır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);
  const U=await srv.start();const b=await chromium.launch();
  const T='show,openPtale,ptList,gatePlan,nextCards,openPic,finish,byId,get PT(){return PT},get P(){return P},get scr(){return scr},get run(){return run},startRun';
  const start=async age=>{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>fail(`JS (${age}): `+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource/.test(m.text()))fail(`konsol (${age}): `+m.text())});
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss){ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,`;window.__t={${T}}}`)})});
    await p.goto(U);await p.click('#wGuest');await p.click(`#wzBody [data-age="${age}"]`);/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click(`#wzBody [data-age="${age}"]`);await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    await p.evaluate(()=>document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on')));return p};
  const W=(p,ms)=>p.waitForTimeout(ms);const said=p=>p.evaluate(()=>window.__said.join(' | '));
  const okI=(p,sel)=>p.evaluate(()=>__t.PT.gate.G.opts.findIndex(z=>z.ok));
  // engel sayfasına kadar ilerle (5–7 yaşta karar kartını seçerek)
  const toGate=async p=>{for(let i=0;i<8;i++){if(await p.isVisible('#ptGate .ob-o'))return true;if(await p.isVisible('#ptChoices .pt-cho'))await p.click('#ptChoices .pt-cho');await p.click('#ptNext');await W(p,350)}return false};

  for(const age of [3,6]){const p=await start(age),young=age<5;
    // saf plan: seçenek sayısı ve ayrım türü
    const pl=await p.evaluate(y=>{const G=__t.gatePlan({young:y});return G.opts.map(o=>({p:o.p.id,c:o.c.en,ok:o.ok}))},young);
    if(pl.length!==(young?2:3))fail(`${age}: seçenek sayısı ${pl.length}`);
    if(pl.filter(o=>o.ok).length!==1)fail(`${age}: tek doğru seçenek yok`);
    const a=pl.find(o=>o.ok);
    if(young&&!pl.every(o=>o.p===a.p&&(o===a||o.c!==a.c)))fail('3–4 yaş: yalnız renk farkı olmalı '+JSON.stringify(pl));
    if(!young){if(!pl.some(o=>!o.ok&&o.c===a.c&&o.p!==a.p))fail('5–7: aynı renk başka araç yok '+JSON.stringify(pl));if(!pl.some(o=>!o.ok&&o.p===a.p&&o.c!==a.c))fail('5–7: aynı araç başka renk yok '+JSON.stringify(pl))}
    // masal içinde engel
    const id=await p.evaluate(()=>__t.ptList()[0].id);await p.evaluate(id=>__t.openPtale(id),id);await W(p,500);
    if(await p.isVisible('#ptGate .ob-o')&&young)fail('3 yaş: engel ilk sayfada çıktı');
    if(!await toGate(p)){fail(`${age}: masalda engel görünmedi`);await p.close();continue}
    const pg=await p.evaluate(()=>({i:__t.PT.s.pageIndex,n:__t.PT.s.totalPages}));
    if(young&&pg.i!==1)fail('3 yaş: engel orta sayfada değil: '+pg.i);if(!young&&pg.i!==pg.n-1)fail('6 yaş: engel son sayfada değil: '+pg.i);
    const n=await p.$$eval('#ptGate .ob-o',x=>x.length);if(n!==(young?2:3))fail(`${age}: masal engelinde ${n} seçenek`);
    if(!await p.$eval('#ptNext',x=>x.disabled))fail(`${age}: engel çözülmeden İleri açık`);
    const sz=await p.$$eval('#ptGate .ob-o',x=>x.map(e=>{const r=e.getBoundingClientRect();return Math.min(r.width,r.height)}));if(Math.min(...sz)<48)fail(`${age}: seçenek küçük ${sz}`);
    if(!/Umi wants to .*Find /.test(await p.textContent('#ptGate .ob-q')))fail(`${age}: İngilizce engel sorusu yok`);
    const k=await okI(p),wr=k===0?1:0;
    await p.click(`#ptGate .ob-o[data-ob-i="${wr}"]`);await W(p,250);
    if(!await p.$eval(`#ptGate .ob-o[data-ob-i="${wr}"]`,e=>e.disabled&&e.classList.contains('off')))fail(`${age}: yanlış seçenek sönmedi`);
    if(!await p.$eval(`#ptGate .ob-o[data-ob-i="${k}"]`,e=>e.classList.contains('hint')))fail(`${age}: doğru seçenek işaret edilmedi`);
    if(!/This is /.test(await said(p)))fail(`${age}: yanlışta "This is …" söylenmedi`);
    if(!await p.$eval('#ptNext',x=>x.disabled))fail(`${age}: yanlıştan sonra İleri açıldı`);
    await p.click(`#ptGate .ob-o[data-ob-i="${k}"]`);await W(p,300);
    if(!await p.$eval('#ptGate .ob',e=>e.classList.contains('open')))fail(`${age}: doğru seçimde yol açılmadı`);
    if(!/Here we go!/.test(await said(p)))fail(`${age}: teşekkür cümlesi yok`);
    await W(p,1500);if(await p.$eval('#ptNext',x=>x.disabled))fail(`${age}: engel çözülünce İleri açılmadı`);
    // Oyun Meydanı "Yolu aç"
    const inList=await p.evaluate(()=>{__t.show('games');return !!document.querySelector('#gmList [data-gm="gate"]')});if(!inList)fail(`${age}: "Yolu aç" oyun listesinde yok`);
    await p.evaluate(()=>__t.startRun('gate',{from:'hub'}));await W(p,500);
    const gn=await p.$$eval('#fun .ob-o',x=>x.length);if(gn!==2)fail(`${age}: Yolu aç seviye 1'de ${gn} seçenek`);
    const gi=await p.evaluate(()=>{const o=[...document.querySelectorAll('#fun .ob-o')];return o.findIndex(b=>!/off/.test(b.className))});
    // yanlış seçimi bul: aria-label sorudaki rengi içermeyen
    const q=await p.textContent('#fun .ob-q b');const bad=await p.evaluate(q=>{const o=[...document.querySelectorAll('#fun .ob-o')];const i=o.findIndex(b=>!q.includes(b.getAttribute('aria-label')));return i},q);
    if(bad<0)fail(`${age}: Yolu aç yanlış seçenek bulunamadı (${q})`);else{await p.click(`#fun .ob-o[data-ob-i="${bad}"]`);await W(p,200);
      if(!Object.keys(await p.evaluate(()=>__t.P.miss1||{})).length)fail(`${age}: ilk denemede kaçırılan kelime kaydedilmedi`)}
    const good=await p.evaluate(q=>[...document.querySelectorAll('#fun .ob-o')].findIndex(b=>!b.disabled&&q.includes(b.getAttribute('aria-label'))),q);
    await p.click(`#fun .ob-o[data-ob-i="${good}"]`);await W(p,1900);
    if((await p.evaluate(()=>__t.run&&__t.run.n))!==1)fail(`${age}: Yolu aç turu ilerlemedi`);
    // Sıradaki Macera (Bitti ✓ sonrası kartlar)
    await p.evaluate(()=>{__t.show('mix');__t.nextCards('mix')});await W(p,300);
    if(!await p.isVisible('#jrBox .nx-adv'))fail(`${age}: Sıradaki Macera kartı yok`);
    const ab=await p.$eval('#jrBox .nx-adv',e=>e.getBoundingClientRect().height);if(ab<48)fail(`${age}: Sıradaki Macera küçük ${ab}`);
    if(await p.$$eval('#jrBox .nx-c',x=>x.length)!==2)fail(`${age}: Bir daha / Umi kartları bozuldu`);
    await p.click('#jrBox .nx-adv');await W(p,500);
    const r=await p.evaluate(()=>({s:__t.scr,f:__t.run&&__t.run.from,n:__t.run&&__t.run.pool&&__t.run.pool.length}));
    if(r.s!=='fun'||r.f!=='next'||!(r.n>=3))fail(`${age}: Sıradaki Macera oyuna götürmedi `+JSON.stringify(r));
    // boyama bitti paneli: Sıradaki Macera + Teraryumda Gör
    await p.evaluate(()=>{__t.openPic('apple');__t.finish()});await W(p,300);await p.evaluate(()=>document.getElementById('cele').classList.remove('on'));
    await p.evaluate(()=>document.getElementById('done').classList.add('on'));
    if(!/Teraryumda Gör/.test(await p.textContent('#dTerra')))fail(`${age}: "Teraryumda Gör" düğmesi yok`);
    await p.click('#dAdv',{force:true});await W(p,500);
    const r2=await p.evaluate(()=>({s:__t.scr,p:__t.run&&__t.run.pool}));if(r2.s!=='fun'||!r2.p||r2.p[0]!=='apple')fail(`${age}: boyamadan Sıradaki Macera aynı kelimeyle başlamadı `+JSON.stringify(r2));
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.error('BAŞARISIZ engel-akis:\n - '+errs.join('\n - '));process.exit(1)}console.log('engel-akis: tamam')})().catch(e=>{console.error(e);process.exit(1)});
