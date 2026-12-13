// Serüven planı: Bobo'nun Serüven Haritası (tek dünya gezinmesi, 3–4 yaşta menüsüz), dokunma hissi ve sakin teknoloji,
// çizim kalitesi, masalın içine çizim ve "Ebeveyn çizer, çocuk tahmin eder".
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const start=async(AGE,vp={width:390,height:844})=>{const ctx=await b.newContext({viewport:vp,serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>fail(AGE+' JS: '+e.message));
    await p.route('**/app.js',async r=>{const res=await r.fetch();const t=(await res.text()).replace(/\}\s*$/,';window.__t={show,save,renderJourney,maybeGift,boxesHtml,openHunt,get P(){return P}};}');r.fulfill({response:res,body:t})});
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
  // 2) Dokunsal keyif + sakin teknoloji + ücret kancası
  {const p=await start('5');
    const ti=await p.evaluate(()=>({pics:PICS.every(x=>x.tier==='free'||x.tier==='premium'),tales:TALES.every(x=>x.tier),units:UNITS.every(x=>x.tier),prem:PICS.some(x=>x.tier==='premium'),locked:[...PICS,...TALES].some(isLocked)}));
    if(!ti.pics||!ti.tales||!ti.units||!ti.prem)fail('içerikler tier etiketi taşımıyor: '+JSON.stringify(ti));if(ti.locked)fail('ücret kancası kapalıyken içerik kilitlendi');
    const g=await p.evaluate(()=>{__t.P.gift=-1;__t.P.finN=0;const r=[__t.maybeGift(),__t.maybeGift(),__t.maybeGift()];return r});
    if(g.join()!=='false,false,true')fail('hediye her 3 resimde bir değil (şans var): '+g);
    if(!await p.isVisible('#spOk'))fail('hediye kutu açtırıyor (Tamam hemen görünmüyor)');if(await p.$('#spGift rect[x="14"]'))fail('hediye hâlâ kutu çiziyor');await p.click('#spOk');
    if(!/bx-open/.test(await p.evaluate(()=>__t.boxesHtml())))fail('yarının konusu kapalı kutularla seçiliyor');
    await p.evaluate(()=>__t.openHunt());await p.waitForTimeout(1500);const o1=await p.evaluate(()=>document.getElementById('hnRing').style.strokeDashoffset);await p.waitForTimeout(2200);
    if(o1!==await p.evaluate(()=>document.getElementById('hnRing').style.strokeDashoffset))fail('ev avında geri sayım var');
    await p.evaluate(()=>__t.show('journey',{tab:1}));await p.waitForTimeout(300);
    await p.dispatchEvent('#jrFind','pointerup');if(!await p.evaluate(()=>document.getElementById('jrFind').classList.contains('pp')))fail('düğmede yaylanma yok');
    await p.click('#wmBobo');await p.waitForTimeout(80);if(!await p.evaluate(()=>document.getElementById('wmBobo').classList.contains('wig')))fail('Bobo dokununca tepki vermiyor');
    await p.close()}
  await b.close();srv.stop&&srv.stop();
  if(errs.length){console.log('SORUNLAR:\n'+errs.join('\n'));process.exit(1)}console.log('Tamam: serüven haritası (5 bölge, Bobo, 3–4 yaşta menüsüz gezinme), dokunsal keyif, şanssız hediye, açık konu seçimi, geri sayımsız ev avı ve ücret etiketleri çalışıyor.')})();
