// Serüven planı: Bobo'nun Serüven Haritası (tek dünya gezinmesi, 3–4 yaşta menüsüz), dokunma hissi ve sakin teknoloji,
// çizim kalitesi, masalın içine çizim ve "Ebeveyn çizer, çocuk tahmin eder".
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE,vp={width:390,height:844})=>{const ctx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail(AGE+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,get P(){return P}};}');r.fulfill({response:res,body:t})});
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-g="k"]');await p.click(`#wzBody [data-age="${AGE}"]`);await p.fill('#wzName','Ela');await p.click('#wzNext');
    await p.click('#wzBody [data-m]');await p.click('#wzOk');await p.waitForTimeout(400);if(await p.isVisible('#awGo'))await p.click('#awGo');return p};
  const on=p=>p.evaluate(()=>document.querySelector('.scr.on').id);
  // 1) Serüven haritası
  {const p=await start('5');
    const rg=await p.$$eval('#wMap [data-wm]',x=>x.map(b=>b.dataset.wm));if(rg.join()!=='tales,home,values,games,listen')fail('haritada 5 bölge yok: '+rg);
    if(!await p.isVisible('#wmBobo'))fail('haritada Bobo yok');
    const top=await p.evaluate(()=>document.querySelector('#jrMap .jn.now').getBoundingClientRect().bottom);if(top>844-90)fail('telefonda ilk durak ekranın altında kalıyor: '+top);
    for(const [k,s] of [['values','values'],['games','games'],['tales','tales']]){await p.evaluate(()=>__t.show('journey',{tab:1}));await p.click(`#wMap [data-wm="${k}"]`);await p.waitForTimeout(900);if(await on(p)!==s)fail(`haritadan ${k} açılmadı`)}
    if(await p.evaluate(()=>__t.P.wmLast)!=='tales')fail('Bobo son gidilen yeri hatırlamıyor');
    await p.close()}
  {const p=await start('3',{width:1180,height:820});
    if(await p.isVisible('#nav'))fail('3 yaşta alt menü görünüyor');
    if(await p.evaluate(()=>getComputedStyle(document.body).paddingLeft)!=='0px')fail('3 yaşta tablette boş sol boşluk var');
    await p.click('#wMap [data-wm="home"]');await p.waitForTimeout(900);if(await on(p)!=='home')fail('3 yaşta haritadan Boya açılmadı');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: serüven haritası (5 bölge, Bobo, 3–4 yaşta menüsüz gezinme) çalışıyor.')})();
