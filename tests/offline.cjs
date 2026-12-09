// Çevrimdışı testi: uygulama bir kez açılır, sonra internet kesilip yeniden yüklenir.
// Yazı tipi dahil her şey önbellekten gelmeli ve dışarıya hiçbir istek gitmemeli.
const {chromium}=require('playwright');const srv=require('./serve.cjs');
(async()=>{const U=await srv.start();const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();
  const outside=[];p.on('request',r=>{if(!r.url().startsWith(U)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))outside.push(r.url())});
  await p.goto(U);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(800);
  await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
  const ok=await p.evaluate(()=>({welcome:!!document.querySelector('#welcome.on'),font:document.fonts.check('700 20px Fredoka'),fontLoaded:[...document.fonts].some(f=>f.family.includes('Fredoka')&&f.status==='loaded')}));
  await b.close();srv.stop();
  const fail=!ok.welcome||!ok.fontLoaded||outside.length;
  console.log(fail?'SORUN':'Tamam: çevrimdışı açılıyor, yazı tipi yerel, dış istek yok.',JSON.stringify(ok),outside.join('\n'));process.exit(fail?1:0)})();
