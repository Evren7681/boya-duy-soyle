// Paketler 40–42 uygulama kabuğu: zaman dilimli sinematik giriş + Umi & Babi ikiz rehber, yaş dünya kartları, rehber seçimi,
// Canlı Masal Ana Ekranı (6 portal, sabit alt çubuk), fener kilitli ebeveyn kapısı; ekranda "Bobo" adı kalmadı; 3–4 yaşta büyük hedefler.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const errs=[];const fail=m=>errs.push(m);const U=await srv.start();const b=await chromium.launch();
  const page=async(o={})=>{const cx=await b.newContext({viewport:o.vp||{width:1024,height:768},serviceWorkers:'block'});const p=await cx.newPage();await p.clock.install({time:new Date(2026,11,20,10,15)});p.on('pageerror',e=>fail('JS'+(o.tag?' ('+o.tag+')':'')+': '+e.message));
    await p.addInitScript(()=>{window.__said=[];const ss=window.speechSynthesis;if(ss)ss.speak=u=>{window.__said.push(u.text);setTimeout(()=>{try{u.onend&&u.onend()}catch(e){}},20)}});
    await p.route('**/app.js',async r=>{const res=await r.fetch();r.fulfill({response:res,body:(await res.text()).replace(/\}\s*$/,';window.__t={show,save,dk,get scr(){return scr},get P(){return P},prof}}')})});
    await p.goto(U);return p};
  const P=(p,f,a)=>p.evaluate(f,a);const said=p=>P(p,()=>window.__said.join(' | '));
  const noBobo=async(p,w)=>{const t=await P(p,()=>document.body.innerText+' '+window.__said.join(' '));if(/\bBobo/.test(t))fail(w+': ekranda / seste "Bobo" geçiyor')};
  // 1) Giriş: pack40 arka planı + ikiz rehber
  let p=await page({tag:'6 yaş'});
  if(!(await p.$('#welcome .w40-bg svg')))fail('giriş arka planı (pack40) yok');
  if(await p.locator('#wBobo [data-wguide]').count()!==2)fail('girişte Umi + Babi yok');
  if(!/Maceraya Başla/.test(await p.textContent('#wGuest')))fail('"Maceraya Başla" düğmesi yok');
  if(!(await p.$('#wBobo [data-wguide="babi"] [data-guide="babi"]')))fail('Babi çiziminde rehber işareti yok');
  if(!(await p.$('#wBobo [data-wguide="umi"] .umi-clip, #wBobo [data-wguide="umi"] svg.bobo3d image[href$="karakterler/umi.webp"]')))fail('Umi çiziminde çiçek tokası yok');/* 2026-12-28: 3D Umi resmi (çiçek tokası resmin içinde) de kabul */
  await noBobo(p,'giriş');
  // 2) Sihirbaz: yaş dünya kartları + rehber seçimi
  await p.click('#wGuest');if(await p.locator('#wzBody .aw41').count()!==2)fail('yaş dünya kartları (pack41) yok');
  await p.click('#wzBody [data-age="6"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="6"]');await p.click('#wzSkip');
  const gs=await P(p,()=>[...document.querySelectorAll('#wzBody [data-m]')].map(e=>e.dataset.m));if(gs.join()!=='umi,babi')fail('rehber adımı: '+gs);
  await p.click('#wzBody [data-m="babi"]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await P(p,()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'))});
  if((await P(p,()=>__t.prof().m))!=='babi')fail('rehber Babi kaydedilmedi');
  // 3) Ana ekran
  if((await P(p,()=>__t.scr))!=='hub')fail('açılış ana ekran değil: '+(await P(p,()=>__t.scr)));
  if(await p.locator('#hubPortals [data-portal]').count()!==6)fail('6 dünya portalı yok');
  if(await p.locator('#hubTop [data-atm]').count()!==4)fail('4 zaman dilimi düğmesi yok');
  if(!(await p.isVisible('#navBar'))||await p.locator('#navBar [data-nav]').count()!==5)fail('sabit alt çubuk yok');
  await noBobo(p,'ana ekran');
  const route={coloring:'home',stories:'tales',town:'journey',workshops:'atelier',music:'listen',bedtime:'calm'};
  for(const [k,v] of Object.entries(route)){await P(p,()=>__t.show('hub'));await p.waitForTimeout(150);
    const id=await P(p,k=>{const H=window.BDS_HOME_HUB_PACK42;return (H.HOME_PORTALS_6.find(x=>x.routeHint===k)||{}).id},k);
    await p.click(`#hubPortals [data-portal="${id}"]`,{force:true});await p.waitForTimeout(450);const s=await P(p,()=>__t.scr);if(s!==v)fail(`portal ${k} → ${s} (beklenen ${v})`)}
  for(const [k,v] of [['tales','tales'],['games','games'],['home','home'],['hub','hub']]){await p.click(`#navBar [data-nav="${k}"]`);await p.waitForTimeout(250);
    if((await P(p,()=>__t.scr))!==v)fail('alt çubuk '+k);if(!(await p.isVisible('#navBar')))fail('alt çubuk kayboldu: '+k)}
  // zaman dilimi
  await p.click('#hubTop [data-atm="night"]',{force:true});await p.waitForTimeout(150);if(!(await p.$('#hubTop [data-atm="night"].on')))fail('gece atmosferi seçilmedi');
  // rehber değiştir: Umi (.73: günün ilk ana ekranında Umi saklambaçta saklanır: önce bulunur, ayrıntısı saklambac.cjs'te)
  if(await p.$('#hubHero .hs-peek')){await P(p,()=>document.querySelector('#hubHero .hs-peek').closest('[data-hs]').click());await p.waitForTimeout(1600)}
  await p.click('#hubHero [data-hguide="umi"]',{force:true});await p.waitForTimeout(200);if((await P(p,()=>__t.prof().m))!=='umi'||!/Umi/.test(await said(p)))fail('ana ekranda Umi seçilmedi');
  // 4) Ebeveyn kapısı: fener + matematik
  await p.click('#hubPar');await p.waitForTimeout(250);if(!(await p.isVisible('#gate'))||!(await p.$('#gate .g41 svg')))fail('fener kilitli ebeveyn kapısı yok');
  await noBobo(p,'kapı');await p.close();
  // 5) 3 yaş telefon: büyük hedefler
  p=await page({tag:'3 yaş',vp:{width:390,height:844}});await p.click('#wGuest');await p.click('#wzBody [data-age="3"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="3"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
  await P(p,()=>{document.querySelectorAll('.modal.on,#jrDlg.on').forEach(e=>e.classList.remove('on'))});
  if((await P(p,()=>__t.scr))!=='hub')fail('3 yaş: ana ekran açılmadı');
  const small=await P(p,()=>[...document.querySelectorAll('#hub button,#navBar button')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden').map(e=>{const r=e.getBoundingClientRect();return [e.id||e.dataset.portal||e.dataset.nav||e.dataset.hguide||e.className,Math.round(Math.min(r.width,r.height))]}).filter(x=>x[1]<(String(x[0]).match(/^(hub|tales|games|home|calm)$/)?64:96)));
  if(small.length)fail('3 yaş küçük hedef: '+JSON.stringify(small.slice(0,4)));
  await p.close();await b.close();srv.stop();
  if(errs.length){console.error('kabuk-40-42: '+errs.length+' sorun\n - '+errs.join('\n - '));process.exit(1)}console.log('kabuk-40-42: tamam');process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
