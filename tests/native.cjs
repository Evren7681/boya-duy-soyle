// isNativeApp(): mağaza paketinde (Capacitor/WebView) PWA'ya özel parçalar gizlenir; tarayıcıda görünür kalır.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const errs=[];const fail=m=>errs.push(m);
  const run=async(mode)=>{const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.on('pageerror',e=>fail(mode+' JS: '+e.message));
    if(mode==='capacitor')await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'ios'}});
    if(mode==='flag')await p.route('**/config.js',r=>r.fulfill({contentType:'text/javascript',body:"window.BDS_API='';window.BDS_NATIVE=true;"}));
    await p.goto(U);await p.click('#wGuest');await p.click('#wzBody [data-age="5"]');/* Sprint 36: aynı yaşa ikinci dokunuş önizlemeyi atlar (test süresi) */await p.click('#wzBody [data-age="5"]');await p.click('#wzSkip');await p.click('#wzBody [data-m]');await p.waitForTimeout(1200);if(await p.isVisible('#awGo'))await p.click('#awGo');
    // tarayıcı kurulum isteği gelse bile bant çıkmamalı (native)
    await p.evaluate(()=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=()=>{};e.userChoice=Promise.resolve({});window.dispatchEvent(e)});await p.waitForTimeout(200);
    const shown=sel=>p.evaluate(s=>{const e=document.querySelector(s);return !!e&&getComputedStyle(e).display!=='none'&&!e.hidden},sel);
    const r={native:await p.evaluate(()=>[window.isNativeApp(),document.documentElement.classList.contains('native')]),inst:await shown('#inst'),appInst:await shown('#appInst'),appHint:await shown('#appHint'),appChk:await shown('#appChk')};
    await p.waitForTimeout(800);r.sw=await p.evaluate(async()=>navigator.serviceWorker?(await navigator.serviceWorker.getRegistrations()).length:0);
    await ctx.close();return r};
  for(const m of ['capacitor','flag']){const r=await run(m);
    if(!r.native[0]||!r.native[1])fail(m+': native ortam tanınmadı '+r.native);
    for(const k of ['inst','appInst','appHint','appChk'])if(r[k])fail(m+': native ortamda #'+k+' görünüyor');
    if(r.sw)fail(m+': native ortamda service worker kuruldu')}
  {const r=await run('web');
    if(r.native[0]||r.native[1])fail('tarayıcı native sanıldı');
    if(!r.inst)fail('tarayıcıda "telefona yükle" bandı çıkmadı');if(!r.appHint)fail('tarayıcıda Ana Ekrana Ekle talimatı yok');if(!r.sw)fail('tarayıcıda service worker kurulmadı')}
  await b.close();await srv.stop();
  if(errs.length){console.error('HATA:\n'+errs.join('\n'));process.exit(1)}
  console.log('Tamam: isNativeApp() Capacitor ve BDS_NATIVE ile tanınıyor; native ortamda yükle bandı, Ana Ekrana Ekle talimatı, güncelleme düğmesi ve service worker yok; tarayıcıda hepsi duruyor.')})();
